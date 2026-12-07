import { useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { track } from "@vercel/analytics";
import {
  caseStudies,
  mobileProjects,
  showcaseProjects,
} from "../data/projects";
import type { Project } from "../utils/types";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;
const byName = (name: string) => caseStudies.find((p) => p.name === name)!;

/* ------------------------------------------------------------ dialog */

const splitLabel = (bullet: string) => {
  const match = bullet.match(/^(Problem|What I did|Result):\s*(.*)$/);
  return match
    ? { label: match[1], text: match[2] }
    : { label: null, text: bullet };
};

export const CaseDialog = ({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) => {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (project) ref.current?.showModal();
    else ref.current?.close();
  }, [project]);

  return (
    <dialog
      ref={ref}
      className="g-modal"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      {project && (
        <article className="g-modal-body">
          <button
            type="button"
            className="g-modal-close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
          {project.client && <p className="g-eyebrow">{project.client}</p>}
          <h3 className="g-h2">{project.name}</h3>
          {project.impact && <p className="g-modal-impact">{project.impact}</p>}
          <p className="g-lede">{project.description}</p>
          {project.image && (
            <img
              className="g-modal-shot"
              src={project.image}
              alt=""
              width={1280}
              height={800}
            />
          )}
          <dl className="g-modal-points">
            {project.bullets?.map((b) => {
              const { label, text } = splitLabel(b);
              return (
                <div key={b}>
                  {label && <dt>{label}</dt>}
                  <dd>{text}</dd>
                </div>
              );
            })}
          </dl>
          {project.stack && (
            <ul className="g-tags">
              {project.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          )}
          {project.url && (
            <a
              className="g-btn g-btn--dark"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit site ↗
            </a>
          )}
        </article>
      )}
    </dialog>
  );
};

/* ------------------------------------------------------------ folder */

type Paper = { name: string; src: string };

const SHEETS: Record<"client" | "lab", { label: string; papers: Paper[] }> = {
  client: {
    label: "Client work",
    papers: [
      // same order as the hero deck: those cards land on these papers
      { name: "Alessandro Scafati", src: "/img/shot-scafati.jpg" },
      { name: "Days of Milan", src: "/img/domapp.jpg" },
      { name: "Nights of Milan", src: "/img/event4.jpg" },
      { name: "Alessia's Flat", src: "/img/shot-alessia.jpg" },
      { name: "StreetFrames", src: "/img/sf_screen.jpg" },
      { name: "Events", src: "/img/event1.jpg" },
    ],
  },
  lab: {
    label: "Lab",
    papers: [
      ...showcaseProjects.map((p) => ({ name: p.name, src: p.image ?? "" })),
      { name: "Event photos", src: "/img/event6.jpg" },
      { name: "Community", src: "/img/event3.jpg" },
    ],
  },
};

const TOOLS = [
  "/img/stack/reactLogo.png",
  "/img/stack/nextjsLogo.png",
  "/img/stack/typescriptLogo.png",
  "/img/stack/openaiLogo.png",
  "/img/stack/javascriptLogo.png",
  "/img/stack/reactNativeLogo.svg",
];

export const Folder = () => {
  const [front, setFront] = useState<"client" | "lab">("client");
  const first = useRef(true);

  // papers of the sheet that comes to the front slide in one by one
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    gsap.fromTo(
      `.g-sheet--${front} .g-paper`,
      { y: 60, opacity: 0, rotation: () => gsap.utils.random(-8, 8) },
      {
        y: 0,
        opacity: 1,
        rotation: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.05,
        delay: 0.15,
      },
    );
  }, [front]);

  return (
    <section className="g-folder-sec g-page g-wrap">
      <div className="g-folder-copy">
        <span className="g-chip-icon g-reveal" aria-hidden="true">
          ◉
        </span>
        <h2 className="g-h2">
          Two sides
          <br />
          of my work.
        </h2>
        <p className="g-lede g-reveal">
          Client work that ships with numbers attached, and a lab where I
          explore motion, 3D and AI to bring fresh ideas back to production.
        </p>
        <a className="g-btn g-btn--light g-btn--sm g-reveal" href="#work">
          Read more
        </a>
        <ul className="g-orbit" aria-hidden="true">
          {TOOLS.map((src, i) => (
            <li key={src} style={v({ "--i": i })}>
              <img src={src} alt="" width={28} height={28} loading="lazy" />
            </li>
          ))}
        </ul>
      </div>

      <div className="g-folder">
        {(["lab", "client"] as const).map((key) => {
          const sheet = SHEETS[key];
          const isFront = front === key;
          return (
            <div
              key={key}
              className={`g-sheet g-sheet--${key} ${isFront ? "is-front" : "is-back"}`}
            >
              <button
                type="button"
                className="g-sheet-tab"
                aria-pressed={isFront}
                onClick={() => {
                  setFront(key);
                  track("folder_tab", { tab: key });
                }}
              >
                {sheet.label}
              </button>
              {key === "lab" && isFront && (
                <a className="g-sheet-explore" href="#lab">
                  ● Explore
                </a>
              )}
              <ul className="g-sheet-body" aria-hidden={!isFront}>
                {sheet.papers.slice(0, 6).map((p) => (
                  <li key={p.name + p.src} className="g-paper">
                    <img
                      src={p.src}
                      alt={p.name}
                      width={400}
                      height={500}
                      loading="lazy"
                    />
                    <span>{p.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
};

/* ------------------------------------------------------------ bento cases */

export const Cases = () => {
  const [open, setOpen] = useState<Project | null>(null);
  const show = (name: string) => {
    const p = byName(name);
    setOpen(p);
    track("project_details", { project: name });
  };

  return (
    <section id="work" className="g-cases g-page g-wrap">
      <header className="g-sec-head">
        <p className="g-eyebrow g-reveal">Selected work</p>
        <h2 className="g-h1 g-reveal">
          Every project <span className="g-gray">tells a story.</span>
        </h2>
      </header>
      <div className="g-bento">
        <article className="g-bcard g-bcard--text g-reveal">
          <span className="g-was">3 days</span>
          <span className="g-big-num g-orange">1–2 h</span>
          <h3>Content CMS · Joivy</h3>
          <p>
            Publishing across 21 properties went from about three days to one or
            two hours.
          </p>
          <button
            type="button"
            className="g-btn g-btn--outline g-btn--sm"
            onClick={() => show("Content CMS")}
          >
            How it works?
          </button>
        </article>

        <article className="g-bcard g-bcard--blue g-reveal">
          <div className="g-bcard-media">
            <img
              src="/img/shot-scafati.jpg"
              alt=""
              width={1280}
              height={800}
              loading="lazy"
            />
          </div>
          <div className="g-bcard-body">
            <h3>Alessandro Scafati</h3>
            <p>
              SEO and GEO for an actor's site: +40% monthly visits, −60% bounce
              rate, #1 for his name.
            </p>
            <button
              type="button"
              className="g-btn g-btn--outline g-btn--sm"
              onClick={() => show("Alessandro Scafati")}
            >
              Read more
            </button>
          </div>
        </article>

        <article className="g-bcard g-bcard--tall g-reveal">
          <div className="g-bcard-media g-bcard-media--tall">
            <img
              src="/img/shot-alessia.jpg"
              alt=""
              width={1280}
              height={800}
              loading="lazy"
            />
            <span className="g-handle g-handle--blue">@alessiasflat</span>
          </div>
          <div className="g-bcard-body">
            <h3>Alessia's Flat</h3>
            <p>
              Booking site and brand refresh for a short-term rental: +10%
              direct bookings and more 4–5 star reviews.
            </p>
            <button
              type="button"
              className="g-btn g-btn--outline g-btn--sm"
              onClick={() => show("Alessia's Flat")}
            >
              Case study
            </button>
          </div>
        </article>

        <article className="g-bcard g-bcard--dark-wrap g-reveal">
          <button
            type="button"
            className="g-bcard-corner"
            aria-label="Open case study"
            onClick={() => show("Internal AI assistant")}
          >
            ↗
          </button>
          <div className="g-phone">
            <p className="g-phone-kicker">H14 · RAG assistant</p>
            <p className="g-phone-dim">100+ GB of documents</p>
            <p className="g-phone-main">~30% time saved</p>
            <p className="g-phone-dim">20 people, every day</p>
            <p className="g-phone-dim g-phone-dim--2">LangChain · Qdrant</p>
          </div>
        </article>

        <article className="g-bcard g-bcard--lime g-reveal">
          <span className="g-big-num">50 km</span>
          <h3>Event outreach · Hotel Olimpia</h3>
          <p>
            Finds the events near the hotel, finds the organisers and sends them
            an offer, on its own.
          </p>
          <button
            type="button"
            className="g-btn g-btn--dark g-btn--sm"
            onClick={() => show("Event outreach automation")}
          >
            How it works?
          </button>
        </article>
      </div>
      <CaseDialog project={open} onClose={() => setOpen(null)} />
    </section>
  );
};

/* ------------------------------------------------------------ numbers scatter */

const NUMS = [
  { n: "+40%", l: "visits", c: "orange", x: 4, y: 8, r: -6 },
  { img: "/img/event1.jpg", x: 16, y: 34, r: 4 },
  { n: "−60%", l: "bounce", c: "blue", x: 30, y: 4, r: 5 },
  { img: "/img/shot-rado.jpg", x: 46, y: 10, r: -3 },
  { n: "1–2 h", l: "to publish", c: "lime", x: 60, y: 2, r: -5 },
  { img: "/img/event5.jpg", x: 74, y: 12, r: 6 },
  { n: "21", l: "properties", c: "dark", x: 88, y: 4, r: -4 },
  { img: "/img/shot-roma.jpg", x: 2, y: 66, r: 5 },
  { n: "~30%", l: "time saved", c: "pink", x: 14, y: 78, r: -5 },
  { img: "/img/event3.jpg", x: 30, y: 70, r: 4 },
  { n: "+10%", l: "bookings", c: "blue", x: 44, y: 82, r: -3 },
  { img: "/img/shot-mustang.jpg", x: 58, y: 70, r: 5 },
  { n: "4,500+", l: "tickets", c: "orange", x: 72, y: 80, r: -6 },
  { img: "/img/event2.jpg", x: 87, y: 66, r: 4 },
];

export const Numbers = () => (
  <section id="numbers" className="g-numbers g-page">
    <ul className="g-scatter" aria-hidden="true">
      {NUMS.map((t, i) => (
        <li
          key={i}
          className={t.img ? "g-tile g-tile--img" : `g-tile g-tile--${t.c}`}
          style={v({
            left: `${t.x}%`,
            top: `${t.y}%`,
            "--r": `${t.r}deg`,
            "--d": `${(i % 7) * -0.9}s`,
          })}
        >
          {t.img ? (
            <img src={t.img} alt="" width={160} height={160} loading="lazy" />
          ) : (
            <>
              <strong>{t.n}</strong>
              <span>{t.l}</span>
            </>
          )}
        </li>
      ))}
    </ul>
    <div className="g-numbers-copy">
      <span className="g-chip-icon" aria-hidden="true">
        ✦
      </span>
      <h2 className="g-h1 g-reveal">
        The work,
        <br />
        <span className="g-gray">measured.</span>
      </h2>
      <p className="g-small g-reveal">
        Every project starts from a number to move, and ends by checking it.
      </p>
    </div>
  </section>
);

/* ------------------------------------------------------------ lab carousel */

export const Lab = () => {
  const track_ = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState<Project | null>(null);
  const items = [...showcaseProjects, ...mobileProjects];

  const onScroll = () => {
    const el = track_.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  };

  const move = (dir: number) =>
    track_.current?.scrollBy({ left: dir * 360, behavior: "smooth" });

  return (
    <section id="lab" className="g-lab g-page">
      <div className="g-wrap g-lab-grid">
        <div className="g-lab-copy">
          <p className="g-eyebrow g-reveal">
            Lab · <span className="g-eyebrow-accent">experiments</span>
          </p>
          <h2 className="g-h2">
            A playground
            <br />
            for motion, 3D &amp; AI.
          </h2>
          <p className="g-small g-lab-text g-reveal">
            Recreations of award-winning sites, scroll showcases and AI-built
            experiments. What I learn here goes back into client work.
          </p>
          <div className="g-arrows">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous"
            >
              ‹
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Next">
              ›
            </button>
          </div>
        </div>
        <div className="g-lab-rail">
          <a
            className="g-lab-all g-reveal"
            href="https://github.com/luigidiloreto"
            target="_blank"
            rel="noreferrer"
            onClick={() => track("lab_view_all")}
          >
            View all
          </a>
          <ul ref={track_} className="g-carousel" onScroll={onScroll}>
            {items.map((p) => (
              <li key={p.name} className="g-slide">
                <button
                  type="button"
                  onClick={() => {
                    if (p.storeUrl)
                      window.open(p.storeUrl, "_blank", "noopener");
                    else {
                      setOpen(p);
                      track("project_details", { project: p.name });
                    }
                  }}
                >
                  <span
                    className={
                      mobileProjects.includes(p)
                        ? "g-slide-img g-slide-img--phone"
                        : "g-slide-img"
                    }
                  >
                    <img
                      src={p.image}
                      alt=""
                      width={640}
                      height={480}
                      loading="lazy"
                    />
                  </span>
                  <span className="g-slide-name">{p.name}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="g-progress">
            <i style={{ transform: `translateX(${progress * 300}%)` }} />
          </div>
        </div>
      </div>
      <CaseDialog project={open} onClose={() => setOpen(null)} />
    </section>
  );
};

/* ------------------------------------------------------------ spotlight */

const DOCK = [
  { src: "/img/stack/javascriptLogo.png", name: "JavaScript" },
  { src: "/img/stack/typescriptLogo.png", name: "TypeScript" },
  { src: "/img/stack/reactLogo.png", name: "React" },
  { src: "/img/stack/nextjsLogo.png", name: "Next.js", main: true },
  { src: "/img/stack/reactNativeLogo.svg", name: "React Native" },
  { src: "/img/stack/openaiLogo.png", name: "OpenAI" },
  { label: "Q", name: "Qdrant" },
];

const Dock = () => (
  <div className="g-dock-sec">
    <div className="g-spot-intro">
      <p className="g-eyebrow g-reveal">
        Off the keyboard ·{" "}
        <span className="g-eyebrow-accent">Nights of Milan</span>
      </p>
      <p className="g-spot-intro-line g-reveal">
        I also co-founded a community: 40 events where Milan meets new people.
      </p>
    </div>
    <ul className="g-dock">
      {DOCK.map((d) => (
        <li key={d.name} className={d.main ? "is-main" : ""} title={d.name}>
          {d.src ? (
            <img
              src={d.src}
              alt={d.name}
              width={40}
              height={40}
              loading="lazy"
            />
          ) : (
            <span>{d.label}</span>
          )}
        </li>
      ))}
    </ul>
  </div>
);

/* ------------------------------------------------------------ process */

const STEPS = [
  {
    name: "Discover",
    big: "01",
    unit: "the problem",
    note: "Calls and on-site days with stakeholders and users, to understand the business and what has to move.",
    tone: "white",
    r: -6,
  },
  {
    name: "Define",
    big: "02",
    unit: "scope & KPIs",
    note: "Requirements, scope and success KPIs written down and agreed before any code.",
    tone: "white",
    r: -2,
  },
  {
    name: "Build",
    big: "03",
    unit: "full-stack",
    note: "Delivery in small, shippable steps, on-site in Milan or remote.",
    tone: "orange",
    r: 1.5,
    badge: "Hands-on",
  },
  {
    name: "Measure",
    big: "04",
    unit: "the numbers",
    note: "We check the KPIs together, keep what worked and iterate on the rest.",
    tone: "white",
    r: 6,
  },
];

type SpotTile =
  | { img: string; pos?: string }
  | { big: string; small: string; tone: "orange" | "blue" | "lime" | "pink" }
  | { brand: string; label?: string; dark?: boolean };

/** Nights of Milan: event photos, numbers and the brands that joined (the centre cell stays free). */
const SPOT_TILES: SpotTile[] = [
  { img: "/img/nom/nom-5.jpg" },
  { big: "40", small: "events", tone: "orange" },
  { img: "/img/nom/nom-21.jpg", pos: "50% 75%" },
  { brand: "Dinners, yoga, workshops", label: "formats" },
  { img: "/img/event2.jpg" },
  { img: "/img/event1.jpg" },
  { img: "/img/nom/nom-18.jpg", pos: "45% 40%" },
  { img: "/img/event6.jpg", pos: "50% 60%" },
  { big: "4,500+", small: "tickets sold", tone: "lime" },
  { img: "/img/event5.jpg" },
  { brand: "New friends in Milan", label: "for" },
  { img: "/img/nom/nom-12b.jpg", pos: "50% 35%" },
  { big: "10k", small: "on Instagram", tone: "pink" },
  { img: "/img/nom/nom-22b.jpg", pos: "50% 45%" },
];

const SpotCell = ({ t }: { t: SpotTile }) => {
  if ("img" in t)
    return (
      <li className="g-spot-tile">
        <img
          src={t.img}
          alt=""
          width={400}
          height={400}
          loading="lazy"
          style={t.pos ? { objectPosition: t.pos } : undefined}
        />
      </li>
    );
  if ("big" in t)
    return (
      <li className={`g-spot-tile g-spot-stat g-spot-stat--${t.tone}`}>
        <strong>{t.big}</strong>
        <span>{t.small}</span>
      </li>
    );
  return (
    <li
      className={`g-spot-tile g-spot-brand${t.dark ? " g-spot-brand--dark" : ""}`}
    >
      <small>{t.label ?? "with"}</small>
      <strong>{t.brand}</strong>
    </li>
  );
};

/**
 * The stack dock, then a giant portrait that shrinks into the middle of a wall of work as you scroll.
 * Desktop pins the stage (sticky) and scrubs it; elsewhere it is a plain grid.
 */
export const Spotlight = () => (
  <section className="g-spot g-page g-steps" aria-labelledby="spot-title">
    <div className="g-spot-stage">
      <Dock />
      <h2 id="spot-title" className="g-sr">
        Nights of Milan, the community I co-founded
      </h2>
      <ul className="g-spot-grid" aria-hidden="true">
        {[...SPOT_TILES.slice(0, 7), null, ...SPOT_TILES.slice(7)].map(
          (t, i) =>
            t ? (
              <SpotCell key={i} t={t} />
            ) : (
              <li key="center" className="g-spot-center" />
            ),
        )}
      </ul>
      <figure className="g-spot-hero">
        <img
          src="/img/nom/nom-9.jpg"
          alt="A toast at a Nights of Milan event"
          width={1068}
          height={1600}
          loading="lazy"
        />
        <span className="g-handle g-handle--red g-spot-tag">
          @nightsofmilan
        </span>
        <span className="g-spot-like">♥ Join</span>
        <figcaption>
          <strong>Nights of Milan</strong>
          <span>40 events · 32 venues</span>
        </figcaption>
      </figure>
    </div>
  </section>
);

export const Process = () => (
  <section id="process" className="g-plans-sec g-page g-wrap">
    <div className="g-plans-copy">
      <span className="g-chip-icon g-reveal" aria-hidden="true">
        ◐
      </span>
      <h2 className="g-h2">Process</h2>
      <p className="g-lede g-reveal">
        How I work with a team, from the first call to the numbers. Contract
        work from 2 days a week.
      </p>
      <a
        className="g-btn g-btn--dark g-btn--sm g-reveal"
        href="#contact"
        onClick={() => track("services_cta_click")}
      >
        Let's talk
      </a>
    </div>
    <ol className="g-plans g-plans--steps">
      {STEPS.map((p) => (
        <li
          key={p.name}
          className={`g-plan g-plan--${p.tone} g-reveal`}
          style={v({ "--r": `${p.r}deg` })}
        >
          <p className="g-plan-name">
            {p.name}
            {p.badge && <span>{p.badge}</span>}
          </p>
          <p className="g-plan-big">
            {p.big}
            <small>{p.unit}</small>
          </p>
          <p className="g-plan-note">{p.note}</p>
        </li>
      ))}
    </ol>
  </section>
);

/* ------------------------------------------------------------ marquee */

const BAND = [
  "Nights of Milan",
  "40 events",
  "32 venues",
  "4,500+ tickets sold",
  "10k on Instagram",
  "Mattel · Cortilia · Doppio Malto · WAO",
];
const BAND_IMG = [
  "/img/nom/nom-9.jpg",
  "/img/nom/nom-5.jpg",
  "/img/nom/nom-21.jpg",
  "/img/nom/nom-18.jpg",
  "/img/nom/nom-12.jpg",
  "/img/nom/nom-22.jpg",
];

const Marquee = () => {
  const row = BAND.map((t, i) => (
    <span key={t} className="g-band-item">
      <img src={BAND_IMG[i]} alt="" width={44} height={44} loading="lazy" />
      {t}
      <b aria-hidden="true">✦</b>
    </span>
  ));
  return (
    <div className="g-band-wrap" aria-label="Nights of Milan in numbers">
      <div className="g-band">
        <div className="g-band-track">
          {row}
          {row}
        </div>
        <ul className="g-band-icons" aria-hidden="true">
          {["⚛", "✦", "◎", "▲", "☾", "⌘", "✳", "◐", "✎", "♥", "⚑"].map(
            (c) => (
              <li key={c}>{c}</li>
            ),
          )}
        </ul>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------ duo cards */

const Duo = () => (
  <div className="g-duo g-wrap">
    <article className="g-duo-card g-duo-card--pink g-reveal">
      <img
        src="/img/nom/nom-12.jpg"
        alt=""
        width={800}
        height={1000}
        loading="lazy"
      />
      <div className="g-duo-text">
        <span aria-hidden="true">⊘</span>
        <h3>
          Meets
          <br />
          new people
        </h3>
        <p>
          Nights of Milan, the community I co-founded: 40 events in 32 venues
          and 4,500+ tickets sold.
        </p>
        <a
          className="g-btn g-btn--white g-btn--xs"
          href="https://dom-site-five.vercel.app/nights"
          target="_blank"
          rel="noopener noreferrer"
        >
          Let's meet
        </a>
      </div>
    </article>
    <article className="g-duo-card g-duo-card--white g-reveal">
      <img
        src="/img/nom/nom-22.jpg"
        alt=""
        width={800}
        height={1000}
        loading="lazy"
      />
      <div className="g-duo-text">
        <span aria-hidden="true">◆</span>
        <h3>
          Brands
          <br />
          at the table
        </h3>
        <p>
          Mattel, Cortilia, Doppio Malto and WAO joined our nights. 10k people
          follow along on Instagram.
        </p>
        <a
          className="g-btn g-btn--dark g-btn--xs"
          href="https://dom-site-five.vercel.app/nights/sponsor"
          target="_blank"
          rel="noopener noreferrer"
        >
          Become a sponsor
        </a>
      </div>
    </article>
  </div>
);

/** The lime band and the two big cards share one snap page. */
export const Finale = () => (
  <section className="g-finale g-page">
    <Marquee />
    <Duo />
  </section>
);
