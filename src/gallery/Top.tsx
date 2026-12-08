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
export const DECK: DeckCard[] = [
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
        <svg
          className="g-w-chart"
          viewBox="0 0 200 80"
          preserveAspectRatio="none"
        >
          <path
            className="g-w-area"
            d="M0 70 C 25 66, 40 60, 60 58 S 100 46, 120 40 S 160 22, 200 10 V80 H0Z"
          />
          <path
            className="g-w-line"
            pathLength={1}
            d="M0 70 C 25 66, 40 60, 60 58 S 100 46, 120 40 S 160 22, 200 10"
          />
        </svg>
      );
    case "drop":
      return (
        <svg
          className="g-w-chart"
          viewBox="0 0 200 80"
          preserveAspectRatio="none"
        >
          <path
            className="g-w-line g-w-line--green"
            pathLength={1}
            d="M0 12 C 30 14, 50 20, 70 34 S 110 58, 140 62 S 180 68, 200 70"
          />
        </svg>
      );
    case "bars":
      return (
        <div className="g-w-bars">
          {[38, 46, 42, 55, 51, 62, 68].map((h, i) => (
            <i key={i} style={{ height: `${h}%` }} />
          ))}
        </div>
      );
    case "steps":
      return (
        <div className="g-w-steps">
          <span>
            <i style={{ width: "100%" }} />
            before
          </span>
          <span>
            <i style={{ width: "12%" }} />
            now
          </span>
        </div>
      );
    case "counter":
      return (
        <div className="g-w-count">
          <span className="g-w-live">live</span>
          <div className="g-w-bars g-w-bars--thin">
            {[20, 34, 28, 46, 40, 58, 52, 70, 64, 82].map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      );
    case "gauge":
      return (
        <svg className="g-w-ring" viewBox="0 0 100 60">
          <path className="g-w-track" d="M10 55 A40 40 0 0 1 90 55" />
          <path
            className="g-w-arc"
            pathLength={1}
            d="M10 55 A40 40 0 0 1 90 55"
          />
        </svg>
      );
    case "donut":
      return (
        <svg className="g-w-ring" viewBox="0 0 100 100">
          <circle className="g-w-track" cx="50" cy="50" r="36" />
          <circle
            className="g-w-arc g-w-arc--30"
            pathLength={1}
            cx="50"
            cy="50"
            r="36"
          />
        </svg>
      );
  }
};

const Hero = () => (
  <section id="top" className="g-hero g-page">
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
      <div className="g-dash-bar">
        <i />
        <i />
        <i />
        <span>luigidiloreto.it/impact</span>
        <em>● Live</em>
      </div>
      <div className="g-dash-grid">
        {DECK.map((d) => (
          <div key={d.label} className="g-dash-slot" />
        ))}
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
          <figcaption className="g-w-head">
            <span>{d.label}</span>
            <strong>{d.big}</strong>
          </figcaption>
          <Chart kind={d.kind} />
          <em className="g-w-name">{d.name}</em>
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
