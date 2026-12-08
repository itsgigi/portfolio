import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const $ = <T extends Element = HTMLElement>(
  sel: string,
  root: ParentNode = document,
) => Array.from(root.querySelectorAll<T>(sel));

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
          if (/^\s+$/.test(part))
            frag.appendChild(document.createTextNode(part));
          else {
            const span = document.createElement("span");
            span.className = "w";
            span.textContent = part;
            frag.appendChild(span);
          }
        });
        child.replaceWith(frag);
      } else if (
        child instanceof HTMLElement &&
        !child.matches("img, .g-thumb, .g-handle, .g-emoji")
      ) {
        walk(child);
      }
    });
  };
  walk(el);
  return $(".w", el);
};

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const deckMotion = () => {
  const zone = document.querySelector<HTMLElement>(".g-deck-zone");
  const fanBox = document.querySelector<HTMLElement>(".g-fan");
  const deck = document.querySelector<HTMLElement>(".g-deck");
  const probe = document.querySelector<HTMLElement>(".g-deck-probe");
  const cards = $(".g-deck-card");
  const slots = $(".g-stair-slot");
  const dashSlots = $(".g-dash-slot");
  if (
    !zone ||
    !fanBox ||
    !deck ||
    !probe ||
    !cards.length ||
    slots.length < cards.length ||
    dashSlots.length < cards.length
  )
    return;
  const n = cards.length;

  const rel = (el: HTMLElement) => {
    const z = zone.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return { x: r.left - z.left, y: r.top - z.top, w: r.width, h: r.height };
  };
  // the size a widget takes once it leaves the dashboard
  const W = () => probe.offsetWidth;
  const H = () => probe.offsetHeight;

  // layout position inside the zone, ignoring transforms (the dashboard frame animates in and out)
  const relLayout = (el: HTMLElement) => {
    let x = 0;
    let y = 0;
    let node: HTMLElement | null = el;
    while (node && node !== zone) {
      x += node.offsetLeft;
      y += node.offsetTop;
      node = node.offsetParent as HTMLElement | null;
    }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  };
  // in the dashboard: each widget fills its slot
  const dash = (i: number) => {
    const s = relLayout(dashSlots[i]);
    return { x: s.x, y: s.y, width: s.w, height: s.h, rotation: 0, scale: 1 };
  };
  // the pile the widgets gather into on their way down: centred on the staircase, so while the page
  // glides the cards travel with it instead of leaving the screen
  const stairsBox = document.querySelector<HTMLElement>(".g-stairs");
  const pile = (i: number) => {
    const b = stairsBox ? rel(stairsBox) : rel(fanBox);
    return {
      x: b.x + b.w / 2 - W() / 2 + (i - n / 2) * 5,
      y: b.y + b.h / 2 - H() / 2 - 30,
      rotation: (i - n / 2) * 2.5,
      scale: 0.86,
    };
  };
  const stair = (i: number) => {
    const s = rel(slots[i]);
    return {
      x: s.x + s.w / 2 - W() / 2,
      y: s.y + s.h / 2 - H() / 2,
      rotation: 0,
      scale: s.w / W(),
    };
  };

  const stairTags = $(".g-stair-tag");
  const heroWords = splitWords(
    document.querySelector(".g-hero .g-display") as HTMLElement,
  );

  // start: the widgets wait just below their slots, hidden
  gsap.set(cards, {
    x: (i) => dash(i).x,
    y: (i) => dash(i).y + 40,
    width: (i) => dash(i).width,
    height: (i) => dash(i).height,
    rotation: 0,
    scale: 0.96,
    opacity: 0,
  });
  gsap.set(stairTags, { scale: 0, opacity: 0 });

  const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
  intro
    .from(heroWords, {
      opacity: 0.08,
      filter: "blur(12px)",
      yPercent: 40,
      duration: 1.1,
      stagger: 0.08,
    })
    .from(fanBox, { opacity: 0, y: 60, scale: 0.96, duration: 1.2 }, 0.3)
    .to(
      cards,
      {
        y: (i) => dash(i).y,
        scale: 1,
        opacity: 1,
        duration: 0.9,
        stagger: 0.07,
      },
      0.7,
    )
    // charts draw, bars grow, counters fill
    .add(() => deck.classList.add("is-live"), 1.1)
    .from(
      ".g-hero-sub, .g-hero-actions",
      { opacity: 0, y: 24, duration: 0.9, stagger: 0.1 },
      1.4,
    );

  let refreshTravel = () => {};
  intro.add(() => {
    // scrubbed travel: fan folds into a deck, sinks, then deals itself onto the staircase
    // played (not scrubbed) as the intro page arrives: the same calm pace however fast you scroll
    const travel = gsap.timeline({ paused: true });
    travel
      .fromTo(
        cards,
        {
          x: (i) => dash(i).x,
          y: (i) => dash(i).y,
          width: (i) => dash(i).width,
          height: (i) => dash(i).height,
          rotation: 0,
          scale: 1,
        },
        {
          x: (i) => pile(i).x,
          y: (i) => pile(i).y,
          width: () => W(),
          height: () => H(),
          rotation: (i) => pile(i).rotation,
          scale: (i) => pile(i).scale,
          duration: 0.35,
          ease: "power2.inOut",
          immediateRender: false,
        },
      )
      // the empty dashboard frame lifts away with the headline
      .to(
        fanBox,
        { opacity: 0, y: -40, scale: 0.97, duration: 0.3, ease: "power2.in" },
        0,
      )
      .to(
        ".g-hero .g-display",
        { y: -60, opacity: 0.25, duration: 0.35, ease: "none" },
        0,
      )
      .to(
        cards,
        {
          x: (i) => stair(i).x,
          y: (i) => stair(i).y,
          rotation: (i) => (i % 2 ? -2 : 2),
          scale: (i) => stair(i).scale,
          duration: 0.55,
          ease: "power3.inOut",
          stagger: 0.04,
        },
        0.3,
      )
      .to(cards, { rotation: 0, duration: 0.07 }, ">")
      .to(
        stairTags,
        {
          scale: 1,
          opacity: 1,
          duration: 0.08,
          ease: "back.out(2.4)",
          stagger: 0.02,
        },
        ">-0.04",
      );
    travel.duration(1.7);
    const st = ScrollTrigger.create({
      trigger: ".g-intro",
      start: "top 70%",
      onEnter: () => travel.timeScale(1).play(),
      onLeaveBack: () => travel.timeScale(1.6).reverse(),
      // (the folder leg sits on top of this one and is undone by its own trigger first)
    });
    if (st.progress > 0 || window.scrollY > st.start) travel.progress(1);
    /* second leg: the first six cards file themselves into the folder, which then closes around them */
    const papers = $(".g-sheet--client .g-paper");
    const sheets = $(".g-sheet");
    const toFolder = gsap.timeline({ paused: true });
    if (papers.length >= 6) {
      const paper = (i: number) => {
        const r = rel(papers[i]);
        return {
          x: r.x + r.w / 2 - W() / 2,
          y: r.y + r.h / 2 - H() / 2,
          scale: r.w / W(),
        };
      };
      gsap.set(papers, { opacity: 0 });
      gsap.set(sheets, {
        opacity: 0,
        clipPath: "inset(-80px 0% 100% 0% round 24px)",
      });
      toFolder
        .to(
          stairTags,
          { scale: 0.4, opacity: 0, duration: 0.2, ease: "power2.in" },
          0,
        )
        .to(
          cards.slice(0, 6),
          {
            x: (i) => paper(i).x,
            y: (i) => paper(i).y,
            scale: (i) => paper(i).scale,
            rotation: 0,
            borderRadius: 14 / paper(0).scale,
            duration: 1.05,
            ease: "power3.out",
            stagger: 0.04,
          },
          0,
        )
        .to(
          cards.slice(6),
          {
            y: "+=160",
            scale: 0.6,
            opacity: 0,
            duration: 0.6,
            ease: "power2.in",
          },
          0,
        )
        .to(
          sheets,
          {
            opacity: 1,
            clipPath: "inset(-80px 0% 0% 0% round 24px)",
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.08,
          },
          0.85,
        )
        // the widgets dissolve into the project photos
        .to(papers, { opacity: 1, duration: 0.35, ease: "none" }, 1.15)
        .to(cards, { opacity: 0, duration: 0.35, ease: "none" }, 1.15);

      const playFolder = () => {
        if (travel.progress() < 1)
          travel
            .timeScale(2.5)
            .play()
            .then(() => toFolder.timeScale(1).play());
        else toFolder.timeScale(1).play();
      };
      const fst = ScrollTrigger.create({
        trigger: ".g-folder-sec",
        start: "top 98%",
        onEnter: playFolder,
        onLeaveBack: () => {
          // put the client sheet back in front so the cards leave from where they landed
          const clientTab = document.querySelector<HTMLElement>(
            ".g-sheet--client.is-back .g-sheet-tab",
          );
          clientTab?.click();
          toFolder.timeScale(1.5).reverse();
        },
      });
      if (fst.progress > 0 || window.scrollY > fst.start) {
        travel.progress(1);
        toFolder.progress(1);
      }
    }

    refreshTravel = () => {
      const p = travel.progress();
      travel.invalidate();
      travel.progress(p);
      const q = toFolder.progress();
      toFolder.invalidate();
      toFolder.progress(q);
    };
  });

  const onResize = () => {
    if (intro.isActive()) intro.progress(1);
    refreshTravel();
  };
  window.addEventListener("resize", onResize);
};

/** With reduced motion the deck simply sits in the fan; the staircase shows its own static images. */
const deckStatic = () => {
  const cards = $(".g-deck-card");
  cards.forEach((c) => (c.style.display = "none"));
};

/**
 * One gesture = one page on desktop, like the reference. Pages taller than the screen
 * (the case grid) scroll freely until their edge, then the next gesture moves on.
 */

/** Dock, then a giant portrait that shrinks into the centre of a wall of work (desktop, scrubbed on a sticky stage). */
const spotlightMotion = () => {
  const sec = document.querySelector<HTMLElement>(".g-spot");
  const stage = document.querySelector<HTMLElement>(".g-spot-stage");
  const hero = document.querySelector<HTMLElement>(".g-spot-hero");
  const center = document.querySelector<HTMLElement>(".g-spot-center");
  if (!sec || !stage || !hero || !center) return;
  if (window.innerWidth <= 900 || window.innerHeight <= 620) return;

  const tiles = $(".g-spot-tile");
  const dock = sec.querySelector(".g-dock-sec");
  const extras = $(".g-spot-tag, .g-spot-like, .g-spot-hero figcaption");
  const box = () => {
    const s = stage.getBoundingClientRect();
    const c = center.getBoundingClientRect();
    return {
      sw: s.width,
      sh: s.height,
      cx: c.left - s.left,
      cy: c.top - s.top,
      cw: c.width,
      ch: c.height,
    };
  };
  // start: a wide card under the dock, running off the bottom of the screen
  const start = () => {
    const b = box();
    const w = Math.min(b.sw - 64, 1280);
    return {
      left: (b.sw - w) / 2,
      top: b.sh * 0.6,
      width: w,
      height: b.sh * 0.75,
    };
  };
  // end: the centre cell, a little larger than its neighbours
  const end = () => {
    const b = box();
    const k = 1.32;
    const w = b.cw * k;
    const h = b.ch * k * 1.18;
    return {
      left: b.cx + b.cw / 2 - w / 2,
      top: b.cy + b.ch / 2 - h / 2,
      width: w,
      height: h,
    };
  };

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: sec,
      start: landed,
      end: "bottom bottom",
      scrub: 0.8,
      invalidateOnRefresh: true,
    },
  });
  tl.fromTo(
    hero,
    {
      left: () => start().left,
      top: () => start().top,
      width: () => start().width,
      height: () => start().height,
      borderRadius: 32,
    },
    {
      left: () => end().left,
      top: () => end().top,
      width: () => end().width,
      height: () => end().height,
      borderRadius: 22,
      duration: 1,
      ease: "power2.inOut",
    },
    0,
  )
    .to(dock, { y: -140, opacity: 0, duration: 0.45, ease: "power1.in" }, 0.05)
    .fromTo(
      tiles,
      { scale: 0.55, opacity: 0, y: 60 },
      {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: "power2.out",
        stagger: { each: 0.025, from: "center" },
      },
      0.35,
    )
    .fromTo(
      extras,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.15, stagger: 0.04 },
      0.92,
    );
  // (tiles and labels also start hidden in CSS, so a ScrollTrigger refresh that reverts the timeline
  // can never flash them in before their turn)
};

/** ScrollTrigger end for "this page has landed under the nav": scrubbed entrances finish exactly at rest. */
const landed = () =>
  `top ${(document.querySelector(".g-nav") as HTMLElement | null)?.offsetHeight ?? 0}px`;

/**
 * Phones and small screens: sections are taller than the screen, so a page-per-swipe snap would
 * hide content. Scrolling stays native; when a swipe comes to rest close to the next section's
 * start (in the direction you were going), a short glide lines it up. It never pulls you back,
 * so one swipe always moves you on.
 */
const touchSnap = () => {
  const root = document.documentElement;
  root.classList.add("touch-snap"); // CSS smooth scrolling would fight the glide
  const navH = () =>
    (document.querySelector(".g-nav") as HTMLElement | null)?.offsetHeight ?? 0;
  let touching = false;
  let idle = 0;
  let startY = window.scrollY;
  let moving = false;
  let gliding = false;
  let tween: gsap.core.Tween | null = null;

  const settle = () => {
    if (touching) return; // wait for the finger to lift; momentum then keeps firing scroll events
    moving = false;
    const y = window.scrollY;
    const dir = Math.sign(y - startY);
    if (!dir || document.querySelector("dialog[open]")) return;
    const vh = window.innerHeight;
    const max = document.documentElement.scrollHeight - vh;
    const tops = $(".g-page")
      .map((el) =>
        Math.min(max, Math.round(el.getBoundingClientRect().top + y - navH())),
      )
      .sort((a, b) => a - b);
    let target: number | undefined;
    if (dir > 0) {
      // the next section has come into view: bring it to the top. Inside a long section, keep reading.
      const next = tops.find((t) => t > y + 2);
      if (next !== undefined && next - y < vh * 0.8) target = next;
    } else {
      // going back up: settle on the start of the section you are entering, if it is close
      const prev = [...tops].reverse().find((t) => t < y - 2);
      if (prev !== undefined && y - prev < vh * 0.6) target = prev;
    }
    if (target === undefined) return;
    gliding = true;
    tween = gsap.to(window, {
      scrollTo: { y: target, autoKill: true },
      duration: 0.45,
      ease: "power2.out",
      onComplete: () => (gliding = false),
      onInterrupt: () => (gliding = false),
    });
  };

  const onScroll = () => {
    if (gliding) return;
    if (!moving) {
      moving = true;
      startY = lastY;
    }
    lastY = window.scrollY;
    window.clearTimeout(idle);
    idle = window.setTimeout(settle, 140);
  };
  let lastY = window.scrollY;
  const onStart = () => {
    touching = true;
    tween?.kill();
    gliding = false;
  };
  const onEnd = () => {
    touching = false;
    window.clearTimeout(idle);
    idle = window.setTimeout(settle, 140);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("touchstart", onStart, { passive: true });
  window.addEventListener("touchend", onEnd, { passive: true });
  return () => {
    root.classList.remove("touch-snap");
    tween?.kill();
    window.clearTimeout(idle);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("touchstart", onStart);
    window.removeEventListener("touchend", onEnd);
  };
};

const pageSnap = () => {
  const root = document.documentElement;
  const enabled = () => window.innerWidth > 900 && window.innerHeight > 620;
  if (!enabled()) return touchSnap();
  root.classList.add("js-snap");

  /*
   * One gesture = one page, but without the stiffness:
   * - the glide starts on the very first wheel event and decelerates (no slow start, no dead pause);
   * - trackpad momentum is told apart from a new swipe by its shape (a new swipe starts after a gap
   *   or with a delta that rises again), so a fresh swipe is never swallowed;
   * - a new swipe during a glide chains to the following page right away;
   * - pages taller than the screen scroll freely and hand over to the next page at their edge.
   */
  const navH = () =>
    (document.querySelector(".g-nav") as HTMLElement | null)?.offsetHeight ?? 0;
  type Stop = { top: number; end: number; tall: boolean };
  const stops = (): Stop[] => {
    const max = root.scrollHeight - window.innerHeight;
    const list: Stop[] = [];
    $(".g-page").forEach((el) => {
      const r = el.getBoundingClientRect();
      const top = Math.min(
        max,
        Math.max(0, Math.round(r.top + window.scrollY - navH())),
      );
      const end = Math.min(
        max,
        Math.max(
          top,
          Math.round(r.bottom + window.scrollY - window.innerHeight),
        ),
      );
      if (el.classList.contains("g-steps") && end - top > 80) {
        // a scrubbed scene: one swipe plays it, the next one leaves
        list.push(
          { top, end: top, tall: false },
          { top: end, end, tall: false },
        );
      } else list.push({ top, end, tall: end - top > 80 });
    });
    // short strips (.g-peek) get their own stop: the page lifts just enough to show them
    $(".g-peek").forEach((el) => {
      const y = Math.min(
        max,
        Math.round(
          el.getBoundingClientRect().bottom +
            window.scrollY -
            window.innerHeight,
        ),
      );
      list.push({ top: y, end: y, tall: false });
    });
    list.sort((a, b) => a.top - b.top);
    const last = list[list.length - 1];
    if (!last || last.end < max - 2)
      list.push({ top: max, end: max, tall: false });
    return list;
  };
  const indexAt = (list: Stop[], y: number) => {
    let i = 0;
    list.forEach((s, k) => {
      if (s.top <= y + 4) i = k;
    });
    return i;
  };

  let tween: gsap.core.Tween | null = null;
  let free: gsap.core.Tween | null = null;
  let freeY = window.scrollY;
  let target = window.scrollY;
  let lastT = 0;
  let consumed = false; // the current swipe already moved a page
  const hist: number[] = [];
  let lockUntil = 0;

  const gliding = () => !!tween?.isActive();

  const glide = (y: number) => {
    target = y;
    tween?.kill();
    free?.kill();
    const dist = Math.abs(y - window.scrollY);
    tween = gsap.to(window, {
      scrollTo: { y, autoKill: false },
      duration: Math.min(0.75, 0.42 + (dist / window.innerHeight) * 0.25),
      ease: "power2.out",
      onComplete: () => {
        lockUntil = performance.now() + 80;
      },
    });
  };

  /** Next resting point from `from` in direction `dir`, or null when there is nothing further. */
  const nextFrom = (from: number, dir: 1 | -1) => {
    const list = stops();
    const i = indexAt(list, from);
    const s = list[i];
    if (dir === 1) {
      if (s.tall && from < s.end - 4) return null; // free scrolling inside a tall page
      return list[Math.min(i + 1, list.length - 1)].top;
    }
    if (s.tall && from > s.top + 4) return null;
    if (from > s.top + 4) return s.top;
    const prev = list[Math.max(i - 1, 0)];
    return prev.tall ? prev.end : prev.top;
  };

  const onWheel = (e: WheelEvent) => {
    if (!enabled() || document.querySelector("dialog[open]")) return;
    const t = e.target as HTMLElement;
    if (
      t.closest(".g-chat-log, .g-carousel") ||
      Math.abs(e.deltaX) > Math.abs(e.deltaY)
    )
      return;
    e.preventDefault();

    const now = performance.now();
    const abs = Math.abs(e.deltaY);
    const gap = now - lastT;
    lastT = now;
    // A new swipe is either after a pause, or a stream of deltas that is speeding up again
    // (recent average above the longer average). Trackpad momentum only slows down, so however
    // long its tail lasts, or however its events are spaced, it never counts as a new swipe.
    const prevAbs = hist.length ? hist[hist.length - 1] : 0;
    if (gap > 200) hist.length = 0;
    hist.push(abs);
    if (hist.length > 120) hist.shift();
    // the very start of a swipe is covered by the pause rule; after that only a clear re-acceleration counts
    // a new swipe during the old one's tail: three rising deltas in a row, well above the tail's level
    const n = hist.length;
    const rising =
      n >= 14 &&
      hist[n - 1] > hist[n - 2] &&
      hist[n - 2] > hist[n - 3] &&
      hist[n - 3] > hist[n - 4];
    const accelerating =
      rising &&
      abs > 10 &&
      abs > (hist.slice(n - 14, n - 4).reduce((a, b) => a + b, 0) / 10) * 1.5;
    // a pause starts a new swipe, unless the stream picks up where a still-strong momentum left off
    // (a busy frame can hold events back for a while, but momentum never comes back stronger)
    const resumed = prevAbs > 6 && abs <= prevAbs * 1.25 && gap < 400;
    const fresh = (gap > 200 && !resumed) || accelerating;
    if (accelerating) hist.splice(0, n - 4); // start measuring the new swipe from here
    if (fresh) consumed = false;
    if (abs < 1) return;
    const dir: 1 | -1 = e.deltaY > 0 ? 1 : -1;

    const freeOn = !!free?.isActive();
    const from = gliding() ? target : freeOn ? freeY : window.scrollY;
    const next = nextFrom(from, dir);

    if (next === null) {
      // inside a tall page: plain smooth scrolling, no snapping, stops at the page edge
      if (consumed) return; // leftover momentum of the swipe that brought us here
      if (gliding()) {
        if (!fresh) return;
        tween?.kill();
      }
      const list = stops();
      const s = list[indexAt(list, from)];
      freeY = Math.min(Math.max(from + e.deltaY, s.top), s.end);
      // snap the last few pixels in the direction of travel, so the edge is exact
      if (dir === 1 && freeY > s.end - 4) freeY = s.end;
      if (dir === -1 && freeY < s.top + 4) freeY = s.top;
      target = freeY;
      free?.kill();
      free = gsap.to(window, {
        scrollTo: { y: freeY, autoKill: false },
        duration: 0.5,
        ease: "power3.out",
      });
      if ((dir === 1 && freeY === s.end) || (dir === -1 && freeY === s.top))
        consumed = true; // the edge needs a fresh swipe // the edge needs a fresh swipe
      return;
    }
    if (consumed || gliding() || now < lockUntil) return; // one section per swipe, never mid-glide
    consumed = true;
    if (Math.abs(next - from) > 2) glide(next);
  };

  const onKey = (e: KeyboardEvent) => {
    if (
      !enabled() ||
      (e.target as HTMLElement).closest("input, textarea, dialog")
    )
      return;
    const down = ["PageDown", "ArrowDown", " "].includes(e.key) && !e.shiftKey;
    const up =
      ["PageUp", "ArrowUp"].includes(e.key) || (e.key === " " && e.shiftKey);
    if (!down && !up) return;
    const next = nextFrom(gliding() ? target : window.scrollY, down ? 1 : -1);
    if (next === null) return; // native keyboard scrolling inside a tall page
    e.preventDefault();
    glide(next);
  };

  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("keydown", onKey);
  return () => {
    root.classList.remove("js-snap");
    tween?.kill();
    free?.kill();
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("keydown", onKey);
  };
};

export const initMotion = () => {
  const root = document.documentElement;
  if (prefersReducedMotion()) {
    root.classList.remove("motion");
    deckStatic();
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

    /* ---------------------------------------------------------- shared deck: hero fan -> folded deck -> intro staircase */
    deckMotion();

    /* ---------------------------------------------------------- about: card rises and grows */
    gsap.fromTo(
      ".g-about-card",
      { y: 160, scale: 0.86, borderRadius: 56 },
      {
        y: 0,
        scale: 1,
        borderRadius: 28,
        ease: "none",
        scrollTrigger: {
          trigger: ".g-about",
          start: "top 95%",
          end: landed,
          scrub: 0.6,
        },
      },
    );
    gsap.from(".g-about-card img", {
      xPercent: 18,
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: ".g-about",
        start: "top 75%",
        end: landed,
        scrub: 0.6,
      },
    });
    gsap.from(".g-about-tag", {
      scale: 0,
      rotation: -30,
      duration: 0.8,
      ease: "back.out(2.5)",
      scrollTrigger: { trigger: ".g-about-head", start: "top 75%" },
    });

    /* ---------------------------------------------------------- statement: black text, the inline chips pop in */
    const stmt = document.querySelector<HTMLElement>(".g-statement-text");
    if (stmt) {
      gsap.from(".g-statement .g-handle, .g-statement .g-pill", {
        scale: 0,
        rotation: -18,
        duration: 0.8,
        ease: "back.out(2.2)",
        stagger: 0.15,
        scrollTrigger: { trigger: stmt, start: "top 65%" },
      });
    }

    /* ---------------------------------------------------------- folder: tool icons fly in (the papers arrive with the deck) */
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
    gsap.to(
      ".g-bcard--tall .g-bcard-media img, .g-bcard--blue .g-bcard-media img",
      {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: ".g-bento",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );

    /* ---------------------------------------------------------- numbers: tiles fly in from the edges, then drift */
    const tiles = $(".g-tile");
    if (tiles.length && window.innerWidth > 700) {
      const tilt = (el: HTMLElement) =>
        parseFloat(el.style.getPropertyValue("--r")) || 0;
      const side = (el: HTMLElement) =>
        parseFloat(el.style.left) < 50 ? -1 : 1;
      // values are fixed per tile (no randomness), so a refresh never moves them
      gsap.fromTo(
        tiles,
        {
          x: (i, el: HTMLElement) => side(el) * (320 + ((i * 97) % 260)),
          y: (i) => ((i * 131) % 360) - 180,
          rotation: (i, el: HTMLElement) => tilt(el) + (i % 2 ? 50 : -50),
          scale: 0.4,
          opacity: 0,
        },
        {
          x: 0,
          y: 0,
          rotation: (_, el: HTMLElement) => tilt(el),
          scale: 1,
          opacity: 1,
          duration: 1.3,
          ease: "expo.out",
          stagger: { each: 0.04, from: "center" },
          scrollTrigger: {
            trigger: ".g-numbers",
            start: "top 60%",
            toggleActions: "play none none none",
          },
        },
      );
      tiles.forEach((el) => {
        gsap.fromTo(
          el,
          { xPercent: 0 },
          {
            xPercent: (parseFloat(el.style.top) < 50 ? -1 : 1) * 40,
            ease: "none",
            scrollTrigger: {
              trigger: ".g-numbers",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          },
        );
      });
    }

    /* ---------------------------------------------------------- lab carousel: blur to sharp, one by one */
    gsap.from(".g-slide", {
      x: -90,
      opacity: 0,
      filter: "blur(16px)",
      duration: 1.2,
      ease: "power3.out",
      stagger: 0.12,
      scrollTrigger: { trigger: ".g-lab", start: "top 55%" },
    });

    /* ---------------------------------------------------------- dock: icons pop with a bounce */
    gsap.from(".g-dock li", {
      y: 50,
      scale: 0,
      duration: 0.9,
      ease: "back.out(2.6)",
      stagger: { each: 0.06, from: "center" },
      scrollTrigger: { trigger: ".g-spot", start: "top 55%" },
    });

    spotlightMotion();

    /* ---------------------------------------------------------- process: the board builds itself, node by node */
    const nodes = $(".g-graph .g-node").sort(
      (a, b) => Number(a.dataset.i) - Number(b.dataset.i),
    );
    if (nodes.length && window.innerWidth > 900) {
      const lines = $(
        ".g-graph .g-line, .g-graph .g-dash, .g-graph .g-dash-head",
      );
      const dots = $(".g-graph .g-dot");
      const board = gsap.timeline({
        scrollTrigger: { trigger: ".g-plans-sec", start: "top 55%" },
      });
      board
        .from(nodes, {
          opacity: 0,
          y: 28,
          scale: 0.94,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.12,
          clearProps: "opacity,filter",
        })
        .from(lines, { opacity: 0, duration: 0.5, stagger: 0.08 }, 0.25)
        .from(
          dots,
          {
            scale: 0,
            transformOrigin: "50% 50%",
            duration: 0.35,
            ease: "back.out(3)",
            stagger: 0.05,
          },
          0.35,
        );
      // the dragged card keeps floating a little, like it is being held
      gsap.to(".g-n3, .g-n4", {
        y: -6,
        duration: 2.4,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.3,
      });
    }

    /* ---------------------------------------------------------- lime band: icons drop in and bounce */
    const bandIcons = $(".g-band-icons li");
    gsap.fromTo(
      bandIcons,
      { y: -460, rotation: (i) => (i % 2 ? 1 : -1) * (90 + ((i * 47) % 120)) },
      {
        y: 0,
        // lands on the tilt the CSS gives it (GSAP owns the transform here, so CSS rotate is off)
        rotation: (_, el: HTMLElement) =>
          parseFloat(getComputedStyle(el).getPropertyValue("--r")) || 0,
        duration: 1.5,
        ease: "bounce.out",
        stagger: { each: 0.07, from: "random" },
        scrollTrigger: { trigger: ".g-band", start: "top 75%" },
      },
    );
    gsap.from(".g-band", {
      scale: 0.9,
      borderRadius: 60,
      ease: "none",
      scrollTrigger: {
        trigger: ".g-band",
        start: "top bottom",
        end: "top 40%",
        scrub: 1,
      },
    });

    /* ---------------------------------------------------------- generic reveals for everything else */
    const generic =
      ".g-reveal:not(.g-display):not(.g-h1):not(.g-h2):not(.g-h3):not(.g-about-card):not(.g-statement-text):not(.g-plan):not(.g-bcard)";
    gsap.set(generic, { y: 40, opacity: 0 });
    ScrollTrigger.batch(
      ".g-reveal:not(.g-display):not(.g-h1):not(.g-h2):not(.g-h3):not(.g-about-card):not(.g-statement-text):not(.g-plan):not(.g-bcard)",
      {
        start: "top 92%",
        onEnter: (batch) =>
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            stagger: 0.08,
            overwrite: true,
          }),
      },
    );
  });

  root.classList.add("motion-ready");
  const stopSnap = pageSnap();
  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener("load", refresh);

  /* nav turns light while it sits on the dark top of the hero */
  const nav = document.querySelector<HTMLElement>(".g-nav");
  const heroEl = document.querySelector<HTMLElement>(".g-hero");
  const onNav = () => {
    if (nav && heroEl)
      nav.classList.toggle(
        "is-on-dark",
        window.scrollY < heroEl.offsetHeight * 0.45,
      );
  };
  onNav();
  window.addEventListener("scroll", onNav, { passive: true });

  return () => {
    window.removeEventListener("scroll", onNav);
    nav?.classList.remove("is-on-dark");
    window.removeEventListener("load", refresh);
    stopSnap();
    ctx.revert();
  };
};
