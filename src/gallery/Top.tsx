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
          <a href="#numbers">Results</a>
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
type DeckCard = {
  src: string;
  big: string;
  what: string;
  name: string;
  tag?: string;
  tone?: string;
};

export const DECK: DeckCard[] = [
  {
    src: "/img/shot-scafati.jpg",
    big: "+40%",
    what: "monthly visits",
    name: "Alessandro Scafati",
  },
  {
    src: "/img/domapp.jpg",
    big: "4,500+",
    what: "tickets sold",
    name: "Days of Milan",
  },
  {
    src: "/img/event4.jpg",
    big: "40",
    what: "events, 32 venues",
    name: "Nights of Milan",
  },
  {
    src: "/img/shot-alessia.jpg",
    big: "+10%",
    what: "direct bookings",
    name: "Alessia's Flat",
  },
  {
    src: "/img/sf_screen.jpg",
    big: "0 → 1",
    what: "iOS app, built solo",
    name: "StreetFrames",
  },
  {
    src: "/img/event1.jpg",
    big: "10k",
    what: "Instagram followers",
    name: "Nights of Milan",
  },
  {
    src: "/img/shot-viewsource.jpg",
    big: "AI",
    what: "site-to-code tool",
    name: "Viewsource",
  },
];

const Hero = () => (
  <section id="top" className="g-hero g-page">
    <h1 className="g-display">
      A developer who ships
      <br />
      <span className="g-gray">what moves the business.</span>
    </h1>
    {/* the cards are drawn by the shared deck; this box only marks where the fan sits */}
    <div className="g-fan" aria-hidden="true" />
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
        <div key={d.src} className="g-stair-slot" style={v({ "--i": i })}>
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
      {DECK.map((d, i) => (
        <figure key={d.src} className="g-deck-card" style={{ zIndex: 10 + i }}>
          <img src={d.src} alt="" width={640} height={800} />
          {/* the result each project brought; fades out once the cards leave the hero */}
          <figcaption className="g-deck-res">
            <strong>{d.big}</strong>
            <span>{d.what}</span>
            <em>{d.name}</em>
          </figcaption>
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
