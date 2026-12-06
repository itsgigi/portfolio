import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAfterSwarm } from "../swarm/lifecycle";

gsap.registerPlugin(ScrollTrigger);

/** Magnetic pull towards the pointer, springing back on leave. Fine pointers only. */
function magnetic(selector: string) {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const offs = gsap.utils.toArray<HTMLElement>(selector).map((el) => {
    const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * 0.28);
      y((e.clientY - (r.top + r.height / 2)) * 0.36);
    };
    const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" });
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      gsap.set(el, { clearProps: "transform" });
    };
  });
  return () => offs.forEach((off) => off());
}

/** Scroll-linked life for the finished page. Renders nothing. */
const Motion = () => {
  useAfterSwarm(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // The hero recedes as you leave it.
      gsap.to(".hero-title", {
        yPercent: -22,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });

      // Screenshots drift inside their frames.
      gsap.utils.toArray<HTMLElement>(".card-frame img").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -5, scale: 1.12 },
          {
            yPercent: 5,
            scale: 1.12,
            ease: "none",
            scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      // Event photos: three columns, three speeds.
      gsap.utils.toArray<HTMLElement>(".events-grid img").forEach((img, i) => {
        gsap.fromTo(
          img,
          { y: [30, -40, 10][i % 3] },
          {
            y: [-30, 40, -10][i % 3],
            ease: "none",
            scrollTrigger: { trigger: ".events-grid", start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      // Phones slide past each other.
      gsap.utils.toArray<HTMLElement>(".phone").forEach((phone, i) => {
        gsap.fromTo(
          phone,
          { y: i ? 70 : 20 },
          {
            y: i ? -50 : -20,
            ease: "none",
            scrollTrigger: { trigger: ".mobile", start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    });

    const offMagnetic = magnetic(".pill, .dock-links a, .dock-replay");
    ScrollTrigger.refresh();

    return () => {
      offMagnetic();
      ctx.revert();
    };
  });

  return null;
};

export default Motion;
