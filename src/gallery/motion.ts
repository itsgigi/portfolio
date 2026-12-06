import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));

/** Wraps every word of an element in <span class="w">, keeping nested spans (gray/accent words) intact. */
const splitWords = (el: HTMLElement) => {
  if (el.dataset.split) return $(".w", el);
  el.dataset.split = "1";
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = (child.textContent ?? "").split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part));
          else {
            const span = document.createElement("span");
            span.className = "w";
            span.textContent = part;
            frag.appendChild(span);
          }
        });
        child.replaceWith(frag);
      } else if (child instanceof HTMLElement && !child.matches("img, .g-thumb, .g-handle, .g-emoji")) {
        walk(child);
      }
    });
  };
  walk(el);
  return $(".w", el);
};

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const initMotion = () => {
  const root = document.documentElement;
  if (prefersReducedMotion()) {
    root.classList.remove("motion");
    return () => {};
  }

  const ctx = gsap.context(() => {
    /* ---------------------------------------------------------- headlines: word by word, blur to sharp */
    $(".g-display, .g-h1, .g-h2, .g-h3").forEach((el) => {
      if (el.closest(".g-hero")) return; // the hero has its own timeline
      const words = splitWords(el);
      gsap.from(words, {
        opacity: 0.08,
        filter: "blur(10px)",
        yPercent: 35,
        duration: 1,
        ease: "power3.out",
        stagger: 0.07,
        scrollTrigger: { trigger: el, start: "top 88%" },
      });
    });

    /* ---------------------------------------------------------- hero intro */
    const fan = $(".g-fan-card");
    const heroWords = splitWords(document.querySelector(".g-hero .g-display") as HTMLElement);
    const tags = $(".g-fan .g-handle");
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    gsap.set(fan, { x: 0, y: 220, rotation: 0, scale: 0.86, opacity: 0 });
    gsap.set(tags, { scale: 0, opacity: 0 });
    tl.from(heroWords, { opacity: 0.08, filter: "blur(12px)", yPercent: 40, duration: 1.1, stagger: 0.08 })
      .to(fan[fan.length - 1], { y: 0, scale: 1, opacity: 1, rotation: 6, duration: 1 }, 0.35)
      .to(fan, { y: 0, scale: 1, opacity: 1, rotation: 0, duration: 0.6, stagger: { each: 0.03, from: "end" } }, 0.9)
      .to(
        fan,
        {
          x: (_, el: HTMLElement) => Number(el.dataset.x) * (window.innerWidth < 700 ? 0.42 : 1),
          y: (_, el: HTMLElement) => Number(el.dataset.y),
          rotation: (_, el: HTMLElement) => Number(el.dataset.r),
          duration: 1.4,
        },
        1.35,
      )
      .to(tags, { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(2.4)", stagger: 0.15 }, 1.9)
      .from(".g-hero-sub, .g-hero .g-actions", { opacity: 0, y: 24, duration: 0.9, stagger: 0.1 }, 1.8);

    /* on scroll the fan folds back into a deck that sinks toward the next section */
    tl.add(() => {
      gsap
        .timeline({
          scrollTrigger: { trigger: ".g-hero", start: "top top", end: "bottom top", scrub: 0.8 },
        })
        .to(fan, { x: 0, rotation: (i) => (i - fan.length / 2) * 1.5, y: 260, scale: 0.72, ease: "none" }, 0)
        .to(tags, { opacity: 0, scale: 0.6, ease: "none" }, 0)
        .to(".g-hero .g-display", { y: -80, opacity: 0.2, ease: "none" }, 0);
    });

    /* ---------------------------------------------------------- intro: deck lands and spreads into a staircase */
    const stairs = $(".g-stair");
    if (stairs.length) {
      const first = stairs[0];
      gsap.fromTo(
        stairs,
        {
          x: (_, el: HTMLElement) => first.offsetLeft - el.offsetLeft,
          y: (_, el: HTMLElement) => first.offsetTop - el.offsetTop - 120,
          rotation: (i) => (i % 2 ? -6 : 6),
          opacity: 0,
        },
        {
          x: 0,
          y: 0,
          rotation: 0,
          opacity: 1,
          ease: "power3.out",
          stagger: 0.06,
          scrollTrigger: { trigger: ".g-stairs", start: "top 90%", end: "top 35%", scrub: 1 },
        },
      );
    }

    /* ---------------------------------------------------------- about: card rises and grows */
    gsap.fromTo(
      ".g-about-card",
      { y: 160, scale: 0.86, borderRadius: 56 },
      {
        y: 0,
        scale: 1,
        borderRadius: 28,
        ease: "none",
        scrollTrigger: { trigger: ".g-about-card", start: "top 100%", end: "top 35%", scrub: 1 },
      },
    );
    gsap.from(".g-about-card img", {
      xPercent: 18,
      opacity: 0,
      ease: "none",
      scrollTrigger: { trigger: ".g-about-card", start: "top 85%", end: "top 30%", scrub: 1 },
    });
    gsap.from(".g-about-tag", {
      scale: 0,
      rotation: -30,
      duration: 0.8,
      ease: "back.out(2.5)",
      scrollTrigger: { trigger: ".g-about-head", start: "top 75%" },
    });

    /* ---------------------------------------------------------- statement: words go from light to dark while scrolling */
    const stmt = document.querySelector<HTMLElement>(".g-statement-text");
    if (stmt) {
      const words = splitWords(stmt);
      gsap.fromTo(
        words,
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: stmt, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
        },
      );
      gsap.from(".g-statement .g-thumb, .g-statement .g-handle, .g-statement .g-emoji", {
        scale: 0,
        rotation: -25,
        duration: 0.8,
        ease: "back.out(2.2)",
        stagger: 0.18,
        scrollTrigger: { trigger: stmt, start: "top 65%" },
      });
      gsap.from(".g-mini-icons li", {
        y: 30,
        opacity: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: "back.out(2)",
        scrollTrigger: { trigger: ".g-mini-icons", start: "top 95%" },
      });
    }

    /* ---------------------------------------------------------- folder: icons fly in, thumbnails rise */
    gsap.from(".g-orbit li", {
      x: () => gsap.utils.random(-260, 260),
      y: () => gsap.utils.random(-220, 120),
      rotation: () => gsap.utils.random(-120, 120),
      scale: 0.3,
      opacity: 0,
      duration: 1.3,
      ease: "expo.out",
      stagger: 0.07,
      scrollTrigger: { trigger: ".g-folder-sec", start: "top 70%" },
    });
    gsap.from(".g-folder", {
      y: 120,
      rotation: 3,
      opacity: 0,
      duration: 1.2,
      ease: "expo.out",
      scrollTrigger: { trigger: ".g-folder", start: "top 85%" },
    });
    gsap.from(".g-folder-grid li", {
      y: 60,
      opacity: 0,
      filter: "blur(8px)",
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.07,
      scrollTrigger: { trigger: ".g-folder-grid", start: "top 85%" },
    });

    /* ---------------------------------------------------------- bento: staggered rise + column parallax */
    $(".g-bcard").forEach((card, i) => {
      gsap.from(card, {
        y: 120,
        opacity: 0,
        scale: 0.96,
        duration: 1.1,
        ease: "expo.out",
        delay: (i % 2) * 0.12,
        scrollTrigger: { trigger: card, start: "top 92%" },
      });
    });
    gsap.to(".g-bcard--tall .g-bcard-media img, .g-bcard--blue .g-bcard-media img", {
      yPercent: -8,
      ease: "none",
      scrollTrigger: { trigger: ".g-bento", start: "top bottom", end: "bottom top", scrub: true },
    });

    /* ---------------------------------------------------------- numbers: tiles fly in from the edges, then drift */
    const tiles = $(".g-tile");
    if (tiles.length && window.innerWidth > 700) {
      gsap.from(tiles, {
        x: (_, el: HTMLElement) => (parseFloat(el.style.left) < 50 ? -1 : 1) * gsap.utils.random(300, 600),
        y: () => gsap.utils.random(-200, 200),
        rotation: () => gsap.utils.random(-60, 60),
        scale: 0.4,
        opacity: 0,
        duration: 1.4,
        ease: "expo.out",
        stagger: { each: 0.04, from: "center" },
        scrollTrigger: { trigger: ".g-numbers", start: "top 70%" },
      });
      tiles.forEach((el) => {
        const top = parseFloat(el.style.top) < 50;
        gsap.to(el, {
          x: top ? -90 : 90,
          ease: "none",
          scrollTrigger: { trigger: ".g-numbers", start: "top bottom", end: "bottom top", scrub: 1 },
        });
      });
    }

    /* ---------------------------------------------------------- lab carousel: blur to sharp, one by one */
    gsap.from(".g-slide", {
      x: 80,
      opacity: 0,
      filter: "blur(14px)",
      duration: 1.1,
      ease: "power3.out",
      stagger: 0.1,
      scrollTrigger: { trigger: ".g-carousel", start: "top 85%" },
    });

    /* ---------------------------------------------------------- dock: icons pop with a bounce */
    gsap.from(".g-dock li", {
      y: 50,
      scale: 0,
      duration: 0.9,
      ease: "back.out(2.6)",
      stagger: { each: 0.06, from: "center" },
      scrollTrigger: { trigger: ".g-dock-sec", start: "top 80%" },
    });

    /* ---------------------------------------------------------- engagement: a stacked deck that fans out */
    const plans = $(".g-plan");
    if (plans.length && window.innerWidth > 560) {
      const mid = plans[1];
      gsap.fromTo(
        plans,
        {
          x: (_, el: HTMLElement) => mid.offsetLeft - el.offsetLeft,
          rotation: 0,
          y: 120,
          opacity: 0,
        },
        {
          x: 0,
          y: 0,
          opacity: 1,
          rotation: (_, el: HTMLElement) => parseFloat(el.style.getPropertyValue("--r")) || 0,
          duration: 1.3,
          ease: "expo.out",
          stagger: 0.05,
          scrollTrigger: { trigger: ".g-plans", start: "top 80%" },
        },
      );
    }

    /* ---------------------------------------------------------- lime band: icons drop in and bounce */
    gsap.from(".g-band-icons li", {
      y: -420,
      rotation: () => gsap.utils.random(-180, 180),
      duration: 1.6,
      ease: "bounce.out",
      stagger: { each: 0.08, from: "random" },
      scrollTrigger: { trigger: ".g-band", start: "top 75%" },
    });
    gsap.from(".g-band", {
      scale: 0.9,
      borderRadius: 60,
      ease: "none",
      scrollTrigger: { trigger: ".g-band", start: "top bottom", end: "top 40%", scrub: 1 },
    });

    /* ---------------------------------------------------------- generic reveals for everything else */
    const generic = ".g-reveal:not(.g-display):not(.g-h1):not(.g-h2):not(.g-h3):not(.g-stair):not(.g-folder):not(.g-about-card):not(.g-statement-text):not(.g-plan):not(.g-bcard)";
    gsap.set(generic, { y: 40, opacity: 0 });
    ScrollTrigger.batch(".g-reveal:not(.g-display):not(.g-h1):not(.g-h2):not(.g-h3):not(.g-stair):not(.g-folder):not(.g-about-card):not(.g-statement-text):not(.g-plan):not(.g-bcard)", {
      start: "top 92%",
      onEnter: (batch) =>
        gsap.to(batch, { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.08, overwrite: true }),
    });
  });

  root.classList.add("motion-ready");
  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener("load", refresh);

  return () => {
    window.removeEventListener("load", refresh);
    ctx.revert();
  };
};
