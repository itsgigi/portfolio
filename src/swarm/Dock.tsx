import { useCallback, useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { Swarm, type SwarmStats } from "./engine";
import { emitSwarm } from "./lifecycle";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const DOTS = ["#f0452b", "#1f7cff", "#12a150", "#9b4dff", "#e8a200"];
const SLEEP: SwarmStats = { phase: "sleep", agents: 0, done: 0, total: 0 };

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const Dock = () => {
  const root = document.documentElement;
  const [stats, setStats] = useState<SwarmStats>(() =>
    root.classList.contains("sw-on") ? { ...SLEEP, phase: "intro" } : SLEEP,
  );
  const engine = useRef<Swarm | null>(null);

  const run = useCallback(() => {
    const swarm = new Swarm((next) => {
      setStats(next);
      if (next.phase === "sleep") {
        document.querySelectorAll("[data-sw-done]").forEach((el) => el.removeAttribute("data-sw-done"));
        document.documentElement.classList.remove("sw-on");
        emitSwarm("done");
      }
    });
    engine.current = swarm;
    swarm.start();
    return swarm;
  }, []);

  useEffect(() => {
    (window as unknown as { __swarm?: boolean }).__swarm = true;
    if (!root.classList.contains("sw-on")) return;
    let cancelled = false;
    let swarm: Swarm | null = null;
    const fonts = Promise.race([
      document.fonts.ready,
      new Promise((resolve) => setTimeout(resolve, 1500)),
    ]);
    fonts.then(() => {
      if (cancelled) return;
      try {
        swarm = run();
      } catch (err) {
        console.error("[swarm]", err);
        root.classList.remove("sw-on");
        setStats(SLEEP);
        emitSwarm("done");
      }
    });
    return () => {
      cancelled = true;
      swarm?.destroy();
    };
  }, [root, run]);

  const replay = () => {
    engine.current?.destroy();
    emitSwarm("start"); // scroll effects revert their transforms before the engine measures
    window.scrollTo({ top: 0, behavior: "instant" });
    document.querySelectorAll("[data-sw-done]").forEach((el) => el.removeAttribute("data-sw-done"));
    root.classList.add("sw-on");
    setStats({ ...SLEEP, phase: "intro" });
    track("swarm_replay");
    run();
  };

  const skip = () => {
    engine.current?.skip();
    track("swarm_skip");
  };

  const building = stats.phase === "intro" || stats.phase === "building";
  const progress = stats.total ? stats.done / stats.total : 0;

  return (
    <nav className="dock" aria-label="Main">
      {building && (
        <div className="dock-status" role="status" aria-live="off">
          <span className="dock-dots" aria-hidden="true">
            {DOTS.map((color) => (
              <i key={color} style={{ background: color }} />
            ))}
          </span>
          <span className="dock-count">
            {stats.phase === "intro" ? "Waking the swarm" : `${stats.agents} agents · ${stats.done}/${stats.total}`}
          </span>
          <span className="dock-bar" aria-hidden="true">
            <i style={{ transform: `scaleX(${progress})` }} />
          </span>
          <button type="button" onClick={skip}>
            Skip
          </button>
        </div>
      )}
      <ul className={building ? "dock-links dock-links--quiet" : "dock-links"}>
        {LINKS.map((link) => (
          <li key={link.id}>
            <a href={`#${link.id}`} onClick={() => track("nav_click", { section: link.id })}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      {!building && !prefersReducedMotion() && (
        <button type="button" className="dock-replay" onClick={replay}>
          Rebuild
        </button>
      )}
    </nav>
  );
};

export default Dock;
