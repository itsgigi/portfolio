import { track } from "@vercel/analytics";

const Hero = () => (
  <section id="top" className="hero">
    <div className="hero-guides" aria-hidden="true" />
    <div className="container hero-copy">
      <p className="badge reveal">
        <span className="status-dot" aria-hidden="true" />
        Available for contract work · 2 days a week
      </p>
      <h1 className="headline-xl reveal">
        Not just a{" "}
        <span className="hl">
          <span className="grad-text">developer.</span>
        </span>
      </h1>
      <p className="intro hero-intro reveal">
        I take web products from <em>business requirements</em> to <em>production</em>, with React, Next.js and AI.
      </p>
      <div className="hero-ctas reveal">
        <a className="btn btn-accent" href="#work" onClick={() => track("hero_work_click")}>
          <span aria-hidden="true">✦</span> See the work
        </a>
        <a
          className="btn btn-white"
          href="mailto:luigi.dl@hotmail.it?subject=Project%20inquiry"
          onClick={() => track("hero_contact_click")}
        >
          <img src="/img/luigi.jpg" alt="" width={24} height={24} className="btn-avatar" />
          Book a call
        </a>
      </div>
    </div>

    <div className="hero-cards" aria-hidden="true">
      <article className="float-card float-card--left reveal">
        <div className="mock-deploy">
          <span className="mock-file">main · feat/booking</span>
          <span className="mock-btn">Deploy ✓</span>
        </div>
        <p className="card-kicker">I ship it</p>
        <p className="card-line">
          Requirements to production. <span className="muted">No handoffs.</span>
        </p>
      </article>

      <article className="float-card float-card--mid reveal">
        <div className="mock-chat">
          <p className="mock-bubble">Can we cut publishing time?</p>
          <p className="mock-bubble mock-bubble--me">From 3 days to 1–2 hours.</p>
        </div>
        <p className="card-kicker">I listen first</p>
        <p className="card-line">
          <span className="muted">Discovery with</span> stakeholders and clients.
        </p>
      </article>

      <article className="float-card float-card--right reveal">
        <div className="mock-bars">
          <i style={{ height: "38%" }} />
          <i style={{ height: "52%" }} />
          <i className="is-hot" style={{ height: "88%" }} />
          <i style={{ height: "46%" }} />
          <span className="mock-target" />
        </div>
        <p className="card-kicker">I measure it</p>
        <p className="card-line">
          <span className="muted">So you know</span> what's working.
        </p>
      </article>
    </div>
  </section>
);

export default Hero;
