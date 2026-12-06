import { useEffect } from "react";

/** Adds `is-in` to `.g-reveal` elements as they scroll into view. */
export const useReveal = () => {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".g-reveal, .g-hero");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
};
