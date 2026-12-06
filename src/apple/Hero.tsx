import { track } from "@vercel/analytics";

const Hero = () => (
  <section id="top" className="hero">
    <div className="hero-glow" aria-hidden="true" />
    <div className="container hero-copy">
      <p className="eyebrow-serif reveal">Software Engineer in Milan</p>
      <h1 className="headline-xl reveal">Not just a developer.</h1>
      <p className="intro hero-intro reveal">
        I build web products from business requirements to production, with React, Next.js and AI.
      </p>
      <div className="hero-ctas reveal">
        <a className="btn btn-blue" href="#work" onClick={() => track("hero_work_click")}>
          See the work
        </a>
        <a
          className="btn btn-outline"
          href="mailto:luigi.dl@hotmail.it?subject=Project%20inquiry"
          onClick={() => track("hero_contact_click")}
        >
          Get in touch <span aria-hidden="true">→</span>
        </a>
      </div>
      <p className="status reveal">
        <span className="status-dot" aria-hidden="true" />
        Available for contract work · 2 days a week
      </p>
    </div>

    <div className="hero-stage reveal" aria-hidden="true">
      <div className="browser">
        <div className="browser-bar">
          <i />
          <i />
          <i />
        </div>
        <img src="/img/shot-alessia.jpg" alt="" width={1280} height={800} />
      </div>
      <div className="phone-mock">
        <img src="/img/sf_screen.jpg" alt="" width={462} height={1000} />
      </div>
    </div>
  </section>
);

export default Hero;
