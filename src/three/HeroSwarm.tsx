import { useRef, useState } from "react";
import { useAfterSwarm } from "../swarm/lifecycle";

/** Mounts the 3D flock after the build; three.js is loaded only then, in its own chunk. */
const HeroSwarm = () => {
  const host = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useAfterSwarm(() => {
    let dispose: (() => void) | undefined;
    let cancelled = false;
    import("./swarmScene")
      .then(({ createSwarmScene }) => {
        if (cancelled || !host.current) return;
        dispose = createSwarmScene(host.current);
        requestAnimationFrame(() => setOn(true));
      })
      .catch((err) => console.error("[hero-swarm]", err));
    return () => {
      cancelled = true;
      setOn(false);
      dispose?.();
    };
  });

  return <div ref={host} className={on ? "hero-3d is-on" : "hero-3d"} aria-hidden="true" />;
};

export default HeroSwarm;
