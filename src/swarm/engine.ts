/**
 * Swarm engine: the page's real DOM stays in place and is progressively revealed
 * while a flock of cursors "builds" it on a single fixed canvas.
 *
 * Original implementation. The idea of a page assembled by multiplayer cursors is
 * inspired by Swarm by Joel Califa (https://joelcalifa.com); no code is reused.
 *
 * Markup contract:
 *   data-sw="box"     decoration (background, border, shadow) is dragged out
 *   data-sw="text"    text is typed, revealed with clip-path so the DOM never changes
 *   data-sw="media"   placeholder is dragged out, then the image sweeps in
 *   data-sw="line"    pen tool draws a rule
 *   data-sw="retype"  text is retyped through data-words, ending on the original text
 *   data-sw-dup="key" first element of a key is the master, others are alt-dragged from it
 *   data-sw-guide     a guide is pulled from the ruler to this element's left edge
 */

export type Phase = "intro" | "building" | "finale" | "sleep";

export interface SwarmStats {
  phase: Phase;
  agents: number;
  done: number;
  total: number;
}

type Kind = "box" | "text" | "media" | "line" | "retype" | "guide";
type Tool = "arrow" | "cross" | "ibeam" | "pen";
type Script = Generator<void, void, void>;

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface Guide {
  el: Element;
  section: Element | null;
  x: number;
  y0: number;
  y1: number;
  k: number;
  alpha: number;
}

interface Task {
  el: HTMLElement;
  kind: Kind;
  r: Rect;
  radius: number;
  deps: Task[];
  master?: Task;
  guide?: Guide;
  section: Element | null;
  state: "wait" | "run" | "done";
  final?: string;
}

interface Overlay {
  type: "rect" | "frame" | "dup" | "line";
  x: number;
  y: number;
  w: number;
  h: number;
  radius?: number;
  fill?: boolean;
  badge?: string;
  caret?: { x: number; top: number; bottom: number };
  color?: string;
}

interface Agent {
  name: string;
  color: string;
  tag: HTMLCanvasElement | null;
  arrow: HTMLCanvasElement | null;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  alpha: number;
  spin: number;
  curve: number;
  tool: Tool;
  gen: Script | null;
  task: Task | null;
  ov: Overlay | null;
}

const BLUE = "#1f7cff";
const RED = "#f0452b";
const COLORS = ["#f0452b", "#1f7cff", "#12a150", "#9b4dff", "#e8a200", "#e6287a", "#0aa5b8", "#f2711c"];
const NAMES = [
  "web", "SaaS", "AI", "hospitality", "social media", "3D", "relations", "sales", "events",
  "React", "Next.js", "TypeScript", "React Native", "OpenAI", "GSAP", "Three.js",
  "Hygraph", "Motion", "Zustand", "JavaScript", "Maps API", "EmailJS", "Higgsfield", "Claude Code",
];
const FONT = "500 10px 'Geist Mono', ui-monospace, monospace";

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

interface TextMap {
  width: number;
  lines: { top: number; bottom: number }[];
  chars: { x: number; line: number }[];
}

/** Maps every visible character of an element to its position, relative to the element. */
function mapText(el: HTMLElement): TextMap {
  const base = el.getBoundingClientRect();
  const out: TextMap = { width: base.width, lines: [], chars: [] };
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const length = node.textContent?.length ?? 0;
    for (let i = 0; i < length; i++) {
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      const rects = range.getClientRects();
      const r = rects[rects.length - 1];
      if (!r || r.width === 0) continue;
      const top = r.top - base.top;
      const bottom = r.bottom - base.top;
      let line = out.lines.length - 1;
      if (line < 0 || top > out.lines[line].top + (out.lines[line].bottom - out.lines[line].top) * 0.5) {
        out.lines.push({ top, bottom });
        line++;
      }
      out.chars.push({ x: r.right - base.left, line });
    }
  }
  return out;
}

/** Stepped polygon that shows every character up to and including `index`. */
function clipUpTo(map: TextMap, index: number): string {
  const pad = 24;
  const c = map.chars[index];
  const l = map.lines[c.line];
  const top = c.line === 0 ? -pad : l.top;
  const right = map.width + pad;
  const bottom = l.bottom + 2;
  return `polygon(${-pad}px ${-pad}px, ${right}px ${-pad}px, ${right}px ${top}px, ${c.x}px ${top}px, ${c.x}px ${bottom}px, ${-pad}px ${bottom}px)`;
}

export class Swarm {
  private canvas = document.createElement("canvas");
  private ctx = this.canvas.getContext("2d")!;
  private tasks: Task[] = [];
  private byEl = new Map<Element, Task>();
  private guides: Guide[] = [];
  private agents: Agent[] = [];
  private ghosts: { ov: Overlay; t: number; dur: number }[] = [];
  private raf = 0;
  private last = 0;
  private dt = 16;
  private speed = 1;
  private clock = 0;
  private phase: Phase = "intro";
  private phaseT = 0;
  private sy = 0;
  private vw = 0;
  private vh = 0;
  private dpr = 1;
  private vel = 0;
  private lastSy = 0;
  private restT = 0;
  private live = 0;
  private rulers = 0;
  private mouse: { x: number; y: number } | null = null;
  private lastEmit = 0;
  private lastStats = "";
  private icon = new Image();
  private resizeTimer = 0;
  private lastWidth = 0;
  private ro: ResizeObserver | null = null;
  private onStats: (s: SwarmStats) => void;

  constructor(onStats: (s: SwarmStats) => void) {
    this.onStats = onStats;
  }

  start() {
    this.icon.src = "/icon.png";
    this.canvas.setAttribute("aria-hidden", "true");
    this.canvas.className = "sw-canvas";
    document.body.appendChild(this.canvas);
    this.sizeCanvas();
    this.lastWidth = this.vw;
    this.scan();
    this.spawn();
    window.addEventListener("pointermove", this.onPointer, { passive: true });
    window.addEventListener("resize", this.onResize);
    document.addEventListener("focusin", this.onFocus);
    this.ro = new ResizeObserver(this.onResize);
    this.ro.observe(document.documentElement);
    this.sy = this.lastSy = window.scrollY;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener("pointermove", this.onPointer);
    window.removeEventListener("resize", this.onResize);
    document.removeEventListener("focusin", this.onFocus);
    this.ro?.disconnect();
    clearTimeout(this.resizeTimer);
    this.canvas.remove();
  }

  /** Completes the page immediately. */
  skip() {
    this.tasks.forEach((t) => this.finish(t));
    this.guides.forEach((g) => (g.alpha = 0));
    this.ghosts = [];
    this.setPhase("finale");
    this.phaseT = 5000; // no lingering: cursors leave shortly after a skip
  }

  // ---------------------------------------------------------------- setup

  private sizeCanvas() {
    this.vw = window.innerWidth;
    this.vh = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = this.vw * this.dpr;
    this.canvas.height = this.vh * this.dpr;
  }

  private scan() {
    const masters = new Map<string, Task>();
    document.querySelectorAll<HTMLElement>("[data-sw]").forEach((el) => {
      const task: Task = {
        el,
        kind: el.dataset.sw as Kind,
        r: { x: 0, y: 0, w: 0, h: 0 },
        radius: 0,
        deps: [],
        section: el.closest("section"),
        state: "wait",
      };
      if (task.kind === "retype") task.final = el.textContent ?? "";
      this.tasks.push(task);
      this.byEl.set(el, task);
      const key = el.dataset.swDup;
      if (key) {
        const master = masters.get(key);
        if (master) {
          task.master = master;
          task.deps.push(master);
        } else masters.set(key, task);
      }
    });
    this.tasks.forEach((t) => {
      const parent = t.el.parentElement?.closest('[data-sw="box"]');
      const owner = parent ? this.byEl.get(parent) : undefined;
      if (owner) t.deps.push(owner);
    });
    document.querySelectorAll<HTMLElement>("[data-sw-guide]").forEach((el) => {
      const guide: Guide = { el, section: el.closest("section"), x: 0, y0: 0, y1: 0, k: 0, alpha: 1 };
      this.guides.push(guide);
      this.tasks.push({
        el,
        kind: "guide",
        guide,
        r: { x: 0, y: 0, w: 0, h: 0 },
        radius: 0,
        deps: [],
        section: guide.section,
        state: "wait",
      });
    });
    this.measure();
  }

  private measure() {
    const sy = window.scrollY;
    this.tasks.forEach((t) => {
      const b = t.el.getBoundingClientRect();
      t.r = { x: b.left, y: b.top + sy, w: b.width, h: b.height };
      if (t.guide) {
        const s = t.guide.section?.getBoundingClientRect() ?? b;
        t.guide.x = b.left;
        t.guide.y0 = s.top + sy;
        t.guide.y1 = s.bottom + sy;
        t.r = { x: b.left, y: s.top + sy, w: 0, h: s.height };
      } else if (t.kind !== "text" && t.kind !== "retype") {
        t.radius = parseFloat(getComputedStyle(t.el).borderTopLeftRadius) || 0;
      }
      if (t.state === "wait" && (b.width === 0 || b.height === 0)) this.finish(t);
    });
  }

  private spawn() {
    const compact = this.vw < 720;
    const cx = this.vw / 2;
    const cy = window.scrollY + this.vh * 0.46;
    this.live = compact ? 7 : 13;
    this.agents = NAMES.map((name, i) => {
      const a = (i / NAMES.length) * Math.PI * 2;
      const d = 180 + Math.random() * 220;
      return {
        name,
        color: COLORS[i % COLORS.length],
        tag: null,
        arrow: null,
        x: cx + Math.cos(a) * d,
        y: cy + Math.sin(a) * d,
        vx: 0,
        vy: 0,
        angle: 0,
        alpha: 0,
        spin: 1,
        curve: (Math.random() - 0.5) * 0.3,
        tool: "arrow" as Tool,
        gen: null,
        task: null,
        ov: null,
      };
    });
    this.agents.forEach((a) => {
      a.arrow = this.makeArrow(a.color);
      a.tag = this.makeTag(a.name, a.color);
    });
  }

  private makeArrow(color: string) {
    const c = document.createElement("canvas");
    const s = 34;
    c.width = c.height = s * this.dpr;
    const x = c.getContext("2d")!;
    x.scale(this.dpr, this.dpr);
    x.translate(8, 8);
    x.shadowColor = "rgba(20,18,30,.28)";
    x.shadowBlur = 4;
    x.shadowOffsetY = 1;
    x.beginPath();
    x.moveTo(0, 0);
    x.lineTo(17, 6.5);
    x.lineTo(9.6, 9.6);
    x.lineTo(6.5, 17);
    x.closePath();
    x.lineJoin = "round";
    x.lineWidth = 2.4;
    x.strokeStyle = "#fff";
    x.stroke();
    x.shadowColor = "transparent";
    x.fillStyle = color;
    x.fill();
    return c;
  }

  private makeTag(name: string, color: string) {
    const c = document.createElement("canvas");
    const x = c.getContext("2d")!;
    x.font = FONT;
    const w = Math.ceil(x.measureText(name).width) + 10;
    const h = 16;
    c.width = w * this.dpr;
    c.height = h * this.dpr;
    x.scale(this.dpr, this.dpr);
    x.font = FONT;
    x.fillStyle = color;
    x.beginPath();
    x.roundRect(0, 0, w, h, 3);
    x.fill();
    x.fillStyle = "#fff";
    x.textBaseline = "middle";
    x.fillText(name, 5, h / 2 + 0.5);
    return c;
  }

  // ---------------------------------------------------------------- events

  private onPointer = (e: PointerEvent) => {
    this.mouse = { x: e.clientX, y: e.clientY };
  };

  private onResize = () => {
    clearTimeout(this.resizeTimer);
    this.resizeTimer = window.setTimeout(() => {
      this.sizeCanvas();
      if (window.innerWidth !== this.lastWidth) {
        this.lastWidth = window.innerWidth;
        // Text maps are stale after a reflow: anything in progress completes at once.
        this.tasks.filter((t) => t.state === "run").forEach((t) => this.finish(t));
      }
      this.measure();
    }, 120);
  };

  /** A keyboard user must never land on something invisible. */
  private onFocus = (e: FocusEvent) => {
    let el = e.target as Element | null;
    if (!el) return;
    el.querySelectorAll("[data-sw]").forEach((c) => {
      const t = this.byEl.get(c);
      if (t) this.finish(t);
    });
    while (el) {
      const t = this.byEl.get(el);
      if (t) this.finish(t);
      el = el.parentElement;
    }
  };

  // ---------------------------------------------------------------- tasks

  private finish(t: Task) {
    if (t.state === "done") return;
    t.state = "done";
    if (t.kind === "guide") {
      if (t.guide) t.guide.k = 1;
      return;
    }
    if (t.kind === "retype") t.el.textContent = t.final ?? "";
    t.el.style.clipPath = "";
    t.el.setAttribute("data-sw-done", "");
  }

  private ready(t: Task) {
    return t.state === "wait" && t.deps.every((d) => d.state === "done");
  }

  private assign() {
    const horizon = this.sy + this.vh * 1.02;
    const pool = this.tasks.filter((t) => this.ready(t) && t.r.y < horizon);
    this.speed = 1 + Math.min(pool.length / 9, 2.6) + Math.min(Math.abs(this.vel) * 1.4, 2);
    if (pool.length || this.agents.some((a) => a.gen)) this.restT = 0;
    else this.restT += this.dt;
    if (!pool.length) return;
    for (let i = 0; i < this.live && pool.length; i++) {
      const a = this.agents[i];
      if (a.gen) continue;
      let best = 0;
      let score = Infinity;
      pool.forEach((t, j) => {
        const d = Math.hypot(t.r.x - a.x, t.r.y - a.y);
        const s = t.r.y * 0.7 + d * 0.3 + (t.kind === "guide" ? -2000 : 0);
        if (s < score) {
          score = s;
          best = j;
        }
      });
      const task = pool.splice(best, 1)[0];
      task.state = "run";
      a.task = task;
      a.gen = this.script(a, task);
    }
  }

  private script(a: Agent, t: Task): Script {
    if (t.kind === "guide") return this.guideScript(a, t);
    if (t.kind === "text") return this.textScript(a, t);
    if (t.kind === "retype") return this.retypeScript(a, t);
    if (t.kind === "line") return this.lineScript(a, t);
    if (t.master) return this.dupScript(a, t);
    return this.rectScript(a, t);
  }

  // ---------------------------------------------------------------- scripts

  private *tween(ms: number, fn: (k: number) => void): Script {
    let t = 0;
    while (t < ms) {
      t += this.dt * this.speed;
      fn(Math.min(t / ms, 1));
      yield;
    }
  }

  private *wait(ms: number): Script {
    let t = 0;
    while (t < ms) {
      t += this.dt * this.speed;
      yield;
    }
  }

  private *move(a: Agent, x: number, y: number): Script {
    const sx = a.x;
    const sy = a.y;
    const dx = x - sx;
    const dy = y - sy;
    const dist = Math.hypot(dx, dy);
    if (dist < 2) return;
    const nx = (-dy / dist) * dist * a.curve;
    const ny = (dx / dist) * dist * a.curve;
    yield* this.tween(clamp(140 + dist * 0.45, 120, 720), (k) => {
      const e = easeInOut(k);
      const arc = Math.sin(Math.PI * e);
      a.x = sx + dx * e + nx * arc;
      a.y = sy + dy * e + ny * arc;
    });
    a.vx = a.vy = 0;
  }

  private *rectScript(a: Agent, t: Task): Script {
    const { x, y, w, h } = t.r;
    a.tool = "arrow";
    yield* this.move(a, x, y);
    a.tool = "cross";
    const ov: Overlay = { type: "rect", x, y, w: 0, h: 0, radius: t.radius, fill: true };
    a.ov = ov;
    yield* this.tween(clamp(240 + Math.sqrt(w * h) * 0.5, 240, 880), (k) => {
      const e = easeInOut(k);
      ov.w = w * e;
      ov.h = h * e;
      ov.badge = `${Math.round(ov.w)} × ${Math.round(ov.h)}`;
      a.x = x + ov.w;
      a.y = y + ov.h;
    });
    this.finish(t);
    this.ghost(ov, 420);
    a.ov = null;
    a.tool = "arrow";
    yield* this.wait(70);
  }

  private *dupScript(a: Agent, t: Task): Script {
    const m = t.master!.r;
    const { x, y, w, h } = t.r;
    a.tool = "arrow";
    yield* this.move(a, m.x + m.w * 0.5, m.y + m.h * 0.5);
    const ov: Overlay = { type: "dup", x: m.x, y: m.y, w: m.w, h: m.h, radius: t.radius, color: RED };
    a.ov = ov;
    yield* this.wait(70);
    const dx = x - m.x;
    const dy = y - m.y;
    yield* this.tween(clamp(280 + Math.hypot(dx, dy) * 0.32, 280, 780), (k) => {
      const e = easeInOut(k);
      ov.x = m.x + dx * e;
      ov.y = m.y + dy * e;
      ov.w = m.w + (w - m.w) * e;
      ov.h = m.h + (h - m.h) * e;
      const gap =
        Math.abs(dy) >= Math.abs(dx)
          ? dy > 0
            ? ov.y - (m.y + m.h)
            : m.y - (ov.y + ov.h)
          : dx > 0
            ? ov.x - (m.x + m.w)
            : m.x - (ov.x + ov.w);
      ov.badge = gap > 0 ? String(Math.round(gap)) : undefined;
      a.x = ov.x + ov.w * 0.5;
      a.y = ov.y + ov.h * 0.5;
    });
    this.finish(t);
    this.ghost(ov, 320);
    a.ov = null;
  }

  private *textScript(a: Agent, t: Task): Script {
    const map = mapText(t.el);
    const { x, y, w, h } = t.r;
    if (!map.chars.length) return;
    a.tool = "ibeam";
    yield* this.move(a, x, y);
    const ov: Overlay = { type: "frame", x, y, w: 0, h: 0 };
    a.ov = ov;
    yield* this.tween(130, (k) => {
      ov.w = w * k;
      ov.h = h * k;
      a.x = x + ov.w;
      a.y = y + ov.h;
    });
    const count = map.chars.length;
    const ms = clamp(count * 26, 240, 1700);
    let shown = -1;
    yield* this.tween(ms, (k) => {
      const i = Math.min(Math.floor(k * count), count - 1);
      if (i === shown) return;
      shown = i;
      t.el.style.clipPath = clipUpTo(map, i);
      const c = map.chars[i];
      const line = map.lines[c.line];
      ov.caret = { x: x + c.x, top: y + line.top, bottom: y + line.bottom };
      a.x = x + c.x + 10;
      a.y = y + line.bottom - (line.bottom - line.top) * 0.35;
    });
    this.finish(t);
    this.ghost({ ...ov, caret: undefined }, 240);
    a.ov = null;
    a.tool = "arrow";
  }

  private *retypeScript(a: Agent, t: Task): Script {
    const words = (t.el.dataset.words ?? "").split("|").filter(Boolean);
    const final = t.final ?? "";
    const { x, y, h } = t.r;
    a.tool = "ibeam";
    yield* this.move(a, x, y + h * 0.5);
    t.el.setAttribute("data-sw-done", "");
    const ov: Overlay = { type: "frame", x, y, w: t.r.w, h };
    a.ov = ov;
    const range = document.createRange();
    const write = (text: string) => {
      t.el.textContent = text || "​";
      range.selectNodeContents(t.el);
      const right = text ? range.getBoundingClientRect().right : t.r.x;
      ov.caret = { x: right, top: y, bottom: y + h };
      ov.w = Math.max(right - x + 8, 40);
      a.x = right + 12;
      a.y = y + h * 0.62;
    };
    const offscreen = () => y + h < this.sy || this.phase === "sleep";
    const list = [...words, final];
    for (let w = 0; w < list.length; w++) {
      const word = list[w];
      const pace = w / Math.max(list.length - 1, 1);
      for (let i = 1; i <= word.length; i++) {
        write(word.slice(0, i));
        yield* this.hold(pace < 0.4 ? 62 : 34);
        if (offscreen()) return;
      }
      if (w === list.length - 1) break;
      yield* this.hold(pace < 0.2 ? 620 : pace < 0.5 ? 340 : 150);
      for (let i = word.length - 1; i >= 0; i--) {
        write(word.slice(0, i));
        yield* this.hold(18);
        if (offscreen()) return;
      }
    }
    yield* this.hold(260);
    this.ghost({ ...ov, caret: undefined }, 240);
    a.ov = null;
    a.tool = "arrow";
  }

  /** Real-time pause: retyping keeps its own rhythm whatever the build speed is. */
  private *hold(ms: number): Script {
    let t = 0;
    while (t < ms) {
      t += this.dt;
      yield;
    }
  }

  private *lineScript(a: Agent, t: Task): Script {
    const { x, y, w } = t.r;
    a.tool = "pen";
    yield* this.move(a, x, y);
    const ov: Overlay = { type: "line", x, y, w: 0, h: 0 };
    a.ov = ov;
    yield* this.tween(clamp(180 + w * 0.3, 180, 620), (k) => {
      ov.w = w * easeInOut(k);
      a.x = x + ov.w;
    });
    this.finish(t);
    this.ghost(ov, 160);
    a.ov = null;
    a.tool = "arrow";
  }

  private *guideScript(a: Agent, t: Task): Script {
    const g = t.guide!;
    a.tool = "arrow";
    yield* this.move(a, g.x, this.sy + 8);
    const span = g.y1 - g.y0;
    const from = Math.max(this.sy, g.y0);
    yield* this.tween(420, (k) => {
      g.k = easeOut(k);
      a.y = from + easeOut(k) * Math.min(this.vh * 0.6, span);
    });
    this.finish(t);
  }

  private ghost(ov: Overlay, dur: number) {
    this.ghosts.push({ ov, t: 0, dur });
  }

  // ---------------------------------------------------------------- loop

  private frame = (now: number) => {
    try {
      this.dt = Math.min(now - this.last, 50);
      this.last = now;
      this.clock += this.dt;
      this.phaseT += this.dt;
      this.update();
      this.draw();
      this.emit(now);
      if (this.phase === "sleep") {
        this.destroy();
        return;
      }
      this.raf = requestAnimationFrame(this.frame);
    } catch (err) {
      // The page must stay readable whatever happens to the animation.
      console.error("[swarm]", err);
      this.skip();
      this.phase = "sleep";
      this.emit(now, true);
      this.destroy();
    }
  };

  private update() {
    this.sy = window.scrollY;
    const instant = Math.abs(this.sy - this.lastSy) / Math.max(this.dt, 1);
    this.vel += (instant - this.vel) * 0.1;
    this.lastSy = this.sy;

    const remaining = this.tasks.some((t) => t.state !== "done");

    if (this.phase === "intro" && this.phaseT > 1250) this.setPhase(remaining ? "building" : "finale");
    if (this.phase === "building") {
      // What scrolled past must not wait for a cursor.
      for (const t of this.tasks) {
        if (t.state === "wait" && t.r.y + t.r.h < this.sy - 60) this.finish(t);
      }
      const base = this.vw < 720 ? 7 : 13;
      const target = clamp(base + Math.round(this.vel * 8), base, NAMES.length);
      if (target > this.live) this.live = target;
      else if (this.vel < 0.05 && this.live > base) this.live = Math.max(base, this.live - 1);
      this.assign();
      if (!remaining) this.setPhase("finale");
    }
    if (this.phase === "finale") {
      this.live = Math.min(this.live, 9);
      if (this.phaseT > 6500) {
        const gone = this.agents.every((a) => a.alpha < 0.02);
        if (gone) this.setPhase("sleep");
      }
    }

    const f = this.dt / 16.67;
    const intro = this.phase === "intro";
    // Nothing to build in view: idle cursors step aside so the visitor can read.
    const resting = this.phase === "building" && this.restT > 1800;
    const leaving = resting || (this.phase === "finale" && this.phaseT > 6500);
    const tx = intro ? this.vw / 2 : this.mouse ? this.mouse.x : this.vw * 0.8;
    const ty = this.sy + (intro ? this.vh * 0.46 : this.mouse ? this.mouse.y : this.vh * 0.72);
    const radius = intro ? 74 : 110;

    this.agents.forEach((a, i) => {
      const on = i < this.live && !leaving;
      a.alpha += ((on ? 1 : 0) - a.alpha) * Math.min(1, 0.09 * f);
      if (a.task && a.task.state === "done" && a.gen) {
        // Completed from outside (skip, scroll past, focus): stop the running script.
        if (a.ov) this.ghost(a.ov, 180);
        this.release(a);
      }
      if (a.gen) {
        const px = a.x;
        const py = a.y;
        const res = a.gen.next();
        if (res.done) {
          if (a.task) this.finish(a.task);
          this.release(a);
        }
        if (Math.hypot(a.x - px, a.y - py) > 0.2) a.angle += (0 - a.angle) * 0.2;
      } else if (a.alpha > 0.01 || on) {
        this.flock(a, tx, ty, radius, f);
      }
    });

    this.ghosts.forEach((g) => (g.t += this.dt));
    this.ghosts = this.ghosts.filter((g) => g.t < g.dur);

    let guideActive = false;
    this.guides.forEach((g) => {
      const open = this.tasks.some(
        (t) => t.section === g.section && t.state !== "done" && t.r.y < this.sy + this.vh,
      );
      if (g.k > 0 && !open) g.alpha = Math.max(0, g.alpha - this.dt / 500);
      if (g.k > 0 && g.alpha > 0) guideActive = true;
    });
    this.rulers += ((guideActive && this.vw >= 720 ? 1 : 0) - this.rulers) * Math.min(1, 0.12 * f);
  }

  private release(a: Agent) {
    a.gen = null;
    a.task = null;
    a.ov = null;
    a.tool = "arrow";
  }

  private setPhase(p: Phase) {
    if (this.phase === p) return;
    this.phase = p;
    this.phaseT = 0;
    if (p === "finale") {
      try {
        sessionStorage.setItem("swarm-built", "1");
      } catch {
        /* storage may be blocked: the swarm just plays again next time */
      }
    }
  }

  private flock(a: Agent, tx: number, ty: number, r: number, f: number) {
    const dx = tx - a.x;
    const dy = ty - a.y;
    const d = Math.hypot(dx, dy) || 1;
    const pull = d > r ? 0.5 + Math.min(d / 500, 2.5) : -0.12;
    let ax = (dx / d) * pull + (-dy / d) * 0.26 * a.spin;
    let ay = (dy / d) * pull + (dx / d) * 0.26 * a.spin;
    for (let i = 0; i < this.live; i++) {
      const o = this.agents[i];
      if (o === a || o.gen) continue;
      const ox = a.x - o.x;
      const oy = a.y - o.y;
      const q = ox * ox + oy * oy;
      if (q > 0 && q < 1600) {
        ax += (ox / Math.sqrt(q)) * 0.32;
        ay += (oy / Math.sqrt(q)) * 0.32;
      }
    }
    a.vx = (a.vx + ax * f) * Math.pow(0.93, f);
    a.vy = (a.vy + ay * f) * Math.pow(0.93, f);
    a.x += a.vx * f;
    a.y += a.vy * f;
    const heading = Math.atan2(a.vy, a.vx) + (3 * Math.PI) / 4;
    let diff = heading - a.angle;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff));
    a.angle += diff * Math.min(1, 0.12 * f);
  }

  private emit(now: number, force = false) {
    if (!force && now - this.lastEmit < 120 && this.phase !== "sleep") return;
    this.lastEmit = now;
    const stats: SwarmStats = {
      phase: this.phase,
      agents: this.live,
      done: this.tasks.filter((t) => t.state === "done").length,
      total: this.tasks.length,
    };
    const key = JSON.stringify(stats);
    if (key !== this.lastStats) {
      this.lastStats = key;
      this.onStats(stats);
    }
  }

  // ---------------------------------------------------------------- draw

  private draw() {
    const x = this.ctx;
    x.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    x.clearRect(0, 0, this.vw, this.vh);

    if (this.phase === "intro" && this.icon.complete && this.icon.naturalWidth) {
      x.globalAlpha = clamp(Math.min(this.phaseT / 300, (1250 - this.phaseT) / 250), 0, 1);
      x.drawImage(this.icon, this.vw / 2 - 26, this.vh * 0.46 - 26, 52, 52);
      x.globalAlpha = 1;
    }

    this.guides.forEach((g) => {
      if (g.k <= 0 || g.alpha <= 0) return;
      const top = Math.max(g.y0 - this.sy, 0);
      const bottom = g.y0 + (g.y1 - g.y0) * g.k - this.sy;
      if (bottom < 0) return;
      x.globalAlpha = g.alpha * 0.85;
      x.fillStyle = RED;
      x.fillRect(g.x - 0.5, top, 1, Math.min(bottom, this.vh) - top);
      x.globalAlpha = 1;
    });

    this.ghosts.forEach((g) => this.drawOverlay(g.ov, 1 - g.t / g.dur));
    this.agents.forEach((a) => a.ov && this.drawOverlay(a.ov, 1));
    if (this.rulers > 0.01) this.drawRulers();
    this.agents.forEach((a) => this.drawAgent(a));
  }

  private drawOverlay(o: Overlay, alpha: number) {
    const x = this.ctx;
    const top = o.y - this.sy;
    if (top > this.vh + 40 || top + o.h < -40) return;
    x.globalAlpha = alpha;
    const color = o.color ?? BLUE;
    if (o.type === "line") {
      x.strokeStyle = BLUE;
      x.lineWidth = 1;
      x.beginPath();
      x.moveTo(o.x, top + 0.5);
      x.lineTo(o.x + o.w, top + 0.5);
      x.stroke();
      this.handle(o.x, top, BLUE);
      this.handle(o.x + o.w, top, BLUE);
    } else {
      x.beginPath();
      x.roundRect(o.x + 0.5, top + 0.5, o.w, o.h, Math.min(o.radius ?? 0, o.w / 2, o.h / 2));
      if (o.fill || o.type === "dup") {
        x.fillStyle = o.type === "dup" ? "rgba(240,69,43,.08)" : "rgba(128,126,134,.24)";
        x.fill();
      }
      x.strokeStyle = color;
      x.lineWidth = 1;
      x.stroke();
      if (o.type === "rect") {
        this.handle(o.x, top, color);
        this.handle(o.x + o.w, top, color);
        this.handle(o.x, top + o.h, color);
        this.handle(o.x + o.w, top + o.h, color);
      }
      if (o.caret && Math.floor(this.clock / 90) % 6 !== 5) {
        x.fillStyle = color;
        x.fillRect(o.caret.x, o.caret.top - this.sy, 1.5, o.caret.bottom - o.caret.top);
      }
      if (o.badge) this.badge(o.badge, o.x + o.w / 2, top + o.h + 7, color);
    }
    x.globalAlpha = 1;
  }

  private handle(px: number, py: number, color: string) {
    const x = this.ctx;
    x.fillStyle = "#fff";
    x.strokeStyle = color;
    x.lineWidth = 1;
    x.fillRect(px - 3, py - 3, 6, 6);
    x.strokeRect(px - 2.5, py - 2.5, 6, 6);
  }

  private badge(text: string, cx: number, top: number, color: string) {
    const x = this.ctx;
    x.font = FONT;
    const w = x.measureText(text).width + 10;
    x.fillStyle = color;
    x.beginPath();
    x.roundRect(cx - w / 2, top, w, 16, 3);
    x.fill();
    x.fillStyle = "#fff";
    x.textBaseline = "middle";
    x.fillText(text, cx - w / 2 + 5, top + 8.5);
  }

  private drawRulers() {
    const x = this.ctx;
    const t = 18;
    x.globalAlpha = this.rulers;
    x.fillStyle = "rgba(26,24,34,.9)";
    x.fillRect(0, 0, this.vw, t);
    x.fillRect(0, 0, t, this.vh);
    x.fillStyle = "rgba(255,255,255,.55)";
    x.font = "9px 'Geist Mono', ui-monospace, monospace";
    x.textBaseline = "middle";
    for (let v = 100; v < this.vw; v += 100) {
      x.fillRect(v, t - 5, 1, 5);
      x.fillText(String(v), v + 3, 7);
    }
    const first = Math.ceil(this.sy / 100) * 100;
    for (let v = first; v - this.sy < this.vh; v += 100) {
      const y = v - this.sy;
      if (y < t) continue;
      x.fillRect(t - 5, y, 5, 1);
      x.save();
      x.translate(7, y - 3);
      x.rotate(-Math.PI / 2);
      x.fillText(String(v), 0, 0);
      x.restore();
    }
    this.guides.forEach((g) => {
      if (g.k <= 0 || g.alpha <= 0) return;
      x.fillStyle = RED;
      x.fillRect(g.x - 1, 0, 2, t);
    });
    x.globalAlpha = 1;
  }

  private drawAgent(a: Agent) {
    if (a.alpha < 0.01) return;
    const px = a.x;
    const py = a.y - this.sy;
    if (py < -60 || py > this.vh + 60) return;
    const x = this.ctx;
    x.globalAlpha = a.alpha;
    if (a.tool === "arrow") {
      x.save();
      x.translate(px, py);
      x.rotate(a.angle);
      if (a.arrow) x.drawImage(a.arrow, -8, -8, 34, 34);
      x.restore();
    } else {
      this.drawTool(a, px, py);
    }
    if (a.tag) {
      const w = a.tag.width / this.dpr;
      const h = a.tag.height / this.dpr;
      x.drawImage(a.tag, px + 13, py + 15, w, h);
    }
    x.globalAlpha = 1;
  }

  private drawTool(a: Agent, px: number, py: number) {
    const x = this.ctx;
    const path = () => {
      x.beginPath();
      if (a.tool === "cross") {
        x.moveTo(px - 7, py);
        x.lineTo(px + 7, py);
        x.moveTo(px, py - 7);
        x.lineTo(px, py + 7);
      } else if (a.tool === "ibeam") {
        x.moveTo(px, py - 8);
        x.lineTo(px, py + 8);
        x.moveTo(px - 3, py - 9);
        x.lineTo(px + 3, py - 9);
        x.moveTo(px - 3, py + 9);
        x.lineTo(px + 3, py + 9);
      } else {
        x.moveTo(px, py);
        x.lineTo(px + 11, py + 4);
        x.lineTo(px + 8, py + 8);
        x.lineTo(px + 4, py + 11);
        x.closePath();
      }
    };
    x.lineCap = "round";
    path();
    x.strokeStyle = "#fff";
    x.lineWidth = 3.6;
    x.stroke();
    path();
    x.strokeStyle = a.color;
    x.lineWidth = 1.6;
    x.stroke();
    x.lineCap = "butt";
  }
}
