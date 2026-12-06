import { useEffect } from "react";

/**
 * Anything that moves layout (scroll effects, 3D) waits for the swarm: the engine measures
 * elements once, so transforms applied mid-build would put its overlays in the wrong place.
 */

export const swarmRunning = () => document.documentElement.classList.contains("sw-on");

export const emitSwarm = (type: "start" | "done") => window.dispatchEvent(new Event(`swarm:${type}`));

/** Runs `effect` once the page is fully built, tears it down if a rebuild starts. */
export function useAfterSwarm(effect: () => void | (() => void)) {
  useEffect(() => {
    let cleanup: void | (() => void);
    const stop = () => {
      cleanup?.();
      cleanup = undefined;
    };
    const run = () => {
      stop();
      cleanup = effect();
    };
    if (!swarmRunning()) run();
    window.addEventListener("swarm:done", run);
    window.addEventListener("swarm:start", stop);
    return () => {
      window.removeEventListener("swarm:done", run);
      window.removeEventListener("swarm:start", stop);
      stop();
    };
    // The effect is meant to be defined once per component.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
