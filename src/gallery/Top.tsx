import type { CSSProperties, ReactNode } from "react";
import { track } from "@vercel/analytics";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

export const Nav = () => (
  <header className="g-nav">
    <a href="#top" className="g-brand">
      <span className="g-mark" aria-hidden="true">
        <i />
        <i />
      </span>
      Luigi Di Loreto
    </a>
    <nav aria-label="Main">
      <ul className="g-nav-links">
        <li>
          <a href="#work">Work</a>
        </li>
        <li>
          <a href="#about" className="g-nav-dot">
            About
          </a>
        </li>
        <li>
          <a href="#process">Process</a>
        </li>
        <li>
          <a href="#lab">Lab</a>
        </li>
        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>
    </nav>
    <div className="g-nav-icons">
      <a href="#about" className="g-icon-btn" aria-label="About me">
        <img src="/img/luigi.jpg" alt="" width={32} height={32} />
      </a>
      <a
        href="#contact"
        className="g-icon-btn g-icon-btn--dark"
        aria-label="Contact"
        onClick={() => track("nav_hire_click")}
      >
        ✦
      </a>
    </div>
  </header>
);

/** One deck of cards shared by the hero (fan) and the intro (staircase). */
/** The hero deck. The first six are the client work: they end up filed in the folder further down. */
type Widget =
  | "line"
  | "steps"
  | "counter"
  | "bars"
  | "gauge"
  | "donut"
  | "drop";

type DeckCard = {
  /** photo used on the staircase when motion is off */
  src: string;
  kind: Widget;
  label: string;
  big: string;
  name: string;
  tag?: string;
  tone?: string;
};

/**
 * The hero dashboard. Each widget is one card of the shared deck: it sits in the dashboard,
 * flies onto the intro staircase, and the first six turn into the project photos in the folder.
 */
const ORBIT: [string, string, string][] = [
  ["9%", "58%", "0s"],
  ["88%", "36%", "1.2s"],
  ["95%", "74%", "2.1s"],
  ["4%", "86%", "0.6s"],
];

const DECK: DeckCard[] = [
  {
    src: "/img/shot-scafati.jpg",
    kind: "line",
    label: "Monthly visits",
    big: "+40%",
    name: "Alessandro Scafati",
    tag: "@scafati",
    tone: "red",
  },
  {
    src: "/img/domapp.jpg",
    kind: "steps",
    label: "Content to live",
    big: "3d → 2h",
    name: "Joivy CMS",
  },
  {
    src: "/img/event4.jpg",
    kind: "counter",
    label: "Tickets sold",
    big: "4,500+",
    name: "Nights of Milan",
  },
  {
    src: "/img/shot-alessia.jpg",
    kind: "bars",
    label: "Direct bookings",
    big: "+10%",
    name: "Alessia's Flat",
    tag: "@alessiasflat",
    tone: "blue",
  },
  {
    src: "/img/sf_screen.jpg",
    kind: "gauge",
    label: "Performance score",
    big: "+20",
    name: "Joivy",
  },
  {
    src: "/img/event1.jpg",
    kind: "donut",
    label: "Search time saved",
    big: "30%",
    name: "RAG at H14",
  },
  {
    src: "/img/shot-viewsource.jpg",
    kind: "drop",
    label: "Bounce rate",
    big: "−60%",
    name: "Alessandro Scafati",
    tag: "@viewsource",
    tone: "dark",
  },
];

const Chart = ({ kind }: { kind: Widget }) => {
  switch (kind) {
    case "line":
      return (
        <div className="g-w-plot">
          <svg
            className="g-w-chart"
            viewBox="0 0 200 80"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="g-w-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#2856ff" stopOpacity="0.28" />
                <stop offset="1" stopColor="#2856ff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              className="g-w-area"
              d="M0 74 L14 70 L26 72 L40 60 L54 64 L68 50 L82 54 L96 40 L110 44 L124 28 L138 34 L152 18 L166 22 L180 8 L200 4 V80 H0Z"
            />
            <path
              className="g-w-line"
              pathLength={1}
              d="M0 74 L14 70 L26 72 L40 60 L54 64 L68 50 L82 54 L96 40 L110 44 L124 28 L138 34 L152 18 L166 22 L180 8 L200 4"
            />
          </svg>
          <span className="g-w-tip">+40% visits</span>
          <span className="g-w-pin" />
          <div className="g-w-range">
            <i>1M</i>
            <i>3M</i>
            <i className="is-on">6M</i>
            <i>1Y</i>
          </div>
        </div>
      );
    case "drop":
      return (
        <div className="g-w-plot">
          <svg
            className="g-w-chart"
            viewBox="0 0 200 80"
            preserveAspectRatio="none"
          >
            <path
              className="g-w-line"
              pathLength={1}
              d="M0 12 L20 14 L36 20 L52 18 L70 34 L88 40 L104 52 L122 56 L140 62 L160 64 L180 68 L200 70"
            />
          </svg>
          <span className="g-w-chip">bounce ↓</span>
        </div>
      );
    case "bars":
      return (
        <div className="g-w-bars">
          {[38, 46, 42, 55, 51, 62, 74].map((h, i) => (
            <i key={i} style={{ height: `${h}%` }}>
              {i === 6 && <b className="g-w-tip g-w-tip--bar">+10%</b>}
            </i>
          ))}
        </div>
      );
    case "steps":
      return (
        <div className="g-w-cols">
          <span>
            <em>Before</em>
            <i style={{ height: "88%" }} />
          </span>
          <span>
            <em>Now</em>
            <i style={{ height: "16%" }} />
          </span>
        </div>
      );
    case "counter":
      return (
        <div className="g-w-count">
          <div className="g-w-faces">
            <img
              src="/img/nom/nom-18.jpg"
              alt=""
              width={24}
              height={24}
              loading="lazy"
            />
            <img
              src="/img/nom/nom-5.jpg"
              alt=""
              width={24}
              height={24}
              loading="lazy"
            />
            <img
              src="/img/nom/nom-12.jpg"
              alt=""
              width={24}
              height={24}
              loading="lazy"
            />
            <span className="g-w-live">● live</span>
          </div>
          <div className="g-w-bars g-w-bars--thin">
            {[20, 34, 28, 46, 40, 58, 52, 70, 64, 82, 76, 92].map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      );
    case "gauge":
      return (
        <svg className="g-w-ring" viewBox="0 0 120 70">
          <defs>
            <pattern
              id="g-hatch"
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <rect width="6" height="6" fill="#9be18c" />
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="6"
                stroke="#2c5a26"
                strokeWidth="1.6"
              />
            </pattern>
          </defs>
          <path className="g-w-track" d="M14 64 A46 46 0 0 1 106 64" />
          <path
            className="g-w-arc"
            pathLength={1}
            d="M14 64 A46 46 0 0 1 106 64"
          />
        </svg>
      );
    case "donut":
      return (
        <svg className="g-w-ring" viewBox="0 0 100 100">
          <circle className="g-w-track" cx="50" cy="50" r="34" />
          <circle className="g-w-arc" pathLength={1} cx="50" cy="50" r="34" />
        </svg>
      );
  }
};

const Hero = () => (
  <section id="top" className="g-hero g-page">
    {ORBIT.map(([l, t, d], i) => (
      <span
        key={i}
        className="g-orbit-dot"
        style={{ left: l, top: t, animationDelay: d }}
        aria-hidden="true"
      />
    ))}
    <h1 className="g-display">
      A developer who ships
      <br />
      <span className="g-gray">what moves the business.</span>
    </h1>
    <p className="g-hero-sub">
      Software engineer in Milan. React, Next.js and AI, from business
      requirements to production.
    </p>
    <div className="g-actions g-hero-actions">
      <a
        className="g-btn g-btn--dark"
        href="#contact"
        onClick={() => track("hero_contact_click")}
      >
        Work with me
      </a>
      <a
        className="g-btn g-btn--light"
        href="#work"
        onClick={() => track("hero_work_click")}
      >
        See the work
      </a>
    </div>
    {/* the dashboard frame; its widgets are cards of the shared deck, placed on these slots */}
    <div className="g-fan g-dash" aria-hidden="true">
      <nav className="g-dash-side">
        <span className="g-dash-logo" />
        <i className="is-on">
          <svg viewBox="0 0 24 24">
            <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />
          </svg>
        </i>
        <i>
          <svg viewBox="0 0 24 24">
            <path d="M5 20V10M12 20V4M19 20v-7" />
          </svg>
        </i>
        <i>
          <svg viewBox="0 0 24 24">
            <path d="M4 7h16v12H4zM8 7V5h8v2" />
          </svg>
        </i>
        <i>
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
          </svg>
        </i>
      </nav>
      <div className="g-dash-main">
        <div className="g-dash-bar">
          <strong>Impact</strong>
          <span className="g-dash-tab is-on">Overview</span>
          <span className="g-dash-tab">Projects</span>
          <em>● Live</em>
          <span className="g-dash-round">⌕</span>
          <img src="/img/luigi.jpg" alt="" width={28} height={28} />
        </div>
        <div className="g-dash-grid">
          {DECK.map((d) => (
            <div key={d.label} className="g-dash-slot" />
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Intro = () => (
  <section className="g-intro g-page g-wrap">
    <div className="g-intro-copy">
      <p className="g-eyebrow g-reveal">Contract engineering</p>
      <h2 className="g-h1">
        Discover, build,
        <br />
        <span className="g-accent">&amp; ship products</span>
        <br />
        <span className="g-gray">that move numbers.</span>
      </h2>
      <p className="g-lede g-reveal">
        I sit with stakeholders and clients, turn goals into requirements and
        KPIs, then build full-stack and measure what changed. Available from 2
        days a week, in Milan or remote.
      </p>
      <div className="g-actions g-actions--left g-reveal">
        <a className="g-btn g-btn--dark" href="#contact">
          Start a project
        </a>
        <a className="g-btn g-btn--light" href="#work">
          Read more
        </a>
      </div>
    </div>
    {/* slots where the shared deck lands; their images only show when motion is off */}
    <div className="g-stairs" aria-hidden="true">
      {DECK.map((d, i) => (
        <div key={d.label} className="g-stair-slot" style={v({ "--i": i })}>
          {d.tag && (
            <span className={`g-handle g-handle--${d.tone} g-stair-tag`}>
              {d.tag}
            </span>
          )}
          <img
            className="g-stair-fallback"
            src={d.src}
            alt=""
            width={640}
            height={800}
            loading="lazy"
          />
        </div>
      ))}
    </div>
  </section>
);

/** Hero + intro share one positioning context so the same cards can travel between them. */
export const DeckZone = ({ children }: { children?: ReactNode }) => (
  <div className="g-deck-zone">
    <Hero />
    <Intro />
    {children}
    <div className="g-deck" aria-hidden="true">
      <span className="g-deck-probe" />
      {DECK.map((d, i) => (
        <figure
          key={d.label}
          className={`g-deck-card g-w g-w--${d.kind}`}
          style={{ zIndex: 10 + i }}
        >
          <div className="g-w-in">
            <div className="g-w-head">
              <span>{d.label}</span>
              <strong>{d.big}</strong>
            </div>
            <Chart kind={d.kind} />
            <em className="g-w-name">{d.name}</em>
          </div>
        </figure>
      ))}
    </div>
  </div>
);

export const About = () => (
  <section id="about" className="g-about g-page g-wrap">
    <p className="g-eyebrow g-reveal">About · Luigi Di Loreto</p>
    <div className="g-about-head">
      <h2 className="g-h1 g-reveal">
        Close to the business,
        <br />
        since the hotel days.
      </h2>
      <span className="g-handle g-handle--dark g-about-tag">@luigi</span>
    </div>
    <div className="g-about-card g-reveal">
      <div className="g-about-pills" aria-hidden="true">
        <i />
        <i />
      </div>
      <img
        src="/img/luigi.jpg"
        alt="Portrait of Luigi Di Loreto"
        width={734}
        height={1100}
        loading="lazy"
      />
      <div className="g-about-text">
        <p>
          I grew up in my family's hotel and restaurant in Abruzzo, then moved
          into tech. Today I'm a Forward Deployed Engineer: requirements with
          stakeholders and clients, success KPIs and full-stack development.
        </p>
        <div className="g-actions g-actions--left">
          <a
            className="g-btn g-btn--white g-btn--sm"
            href="/Luigi_Di_Loreto_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("cv_open")}
          >
            Read the CV
          </a>
          <a
            className="g-btn g-btn--ghost g-btn--sm"
            href="https://github.com/itsgigi"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
        </div>
      </div>
    </div>
  </section>
);

const BRANDS = [
  "Joivy",
  "H14",
  "Piksel",
  "Hotel Olimpia",
  "Nights of Milan",
  "Alessia's Flat",
  "Days of Milan",
];

/** A short strip under About: it peeks in with a small scroll instead of taking a whole page. */
export const Logos = () => (
  <section className="g-logos g-wrap g-peek">
    <h2 className="g-h3 g-reveal">
      I bring experience <span className="g-gray">from teams like these.</span>
    </h2>
    <p className="g-small g-reveal">
      Companies, clients and communities I've built for.
    </p>
    <div className="g-logo-marquee">
      <ul className="g-logo-row">
        {[...BRANDS, ...BRANDS].map((b, i) => (
          <li key={b + i} aria-hidden={i >= BRANDS.length}>
            {b}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export const Statement = () => (
  <section className="g-statement g-page g-wrap">
    <p className="g-statement-text g-reveal">
      Whether you're a startup{" "}
      <span className="g-handle g-handle--blue g-inline">@founder</span> that
      needs to ship fast <span className="g-pill g-pill--orange">MVP</span> or a
      team that needs an engineer who owns the product, I connect business goals{" "}
      <span className="g-pill g-pill--lime">↗ KPIs</span> to production{" "}
      <span className="g-pill g-pill--live">● live</span>
    </p>
  </section>
);
