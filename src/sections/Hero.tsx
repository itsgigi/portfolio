import HeroSwarm from "../three/HeroSwarm";

const WORDS = ["web", "SaaS", "AI", "hospitality", "social media", "3D", "relations", "sales", "events"];

const Hero = () => (
  <section id="home" className="hero">
    <HeroSwarm />
    <header className="hero-top label">
      <p data-sw="text" data-sw-guide>
        Luigi Di Loreto
      </p>
      <p data-sw="text">Software Engineer</p>
      <p data-sw="text" className="hero-top-end">
        Available for contract work
      </p>
    </header>

    <h1 className="hero-title" aria-label="Not just a developer.">
      <span data-sw="text" className="hero-a" aria-hidden="true">
        Not just a
      </span>
      <span data-sw="retype" data-words={WORDS.join("|")} className="hero-b" aria-hidden="true">
        developer.
      </span>
    </h1>

    <div className="hero-bottom">
      <hr data-sw="line" />
      <p data-sw="text" className="hero-lede">
        I build web products from business requirements to production, with React, Next.js and AI. Results first, code that lasts.
      </p>
      <p data-sw="text" className="label hero-hint">
        Scroll. The swarm follows you.
      </p>
    </div>
  </section>
);

export default Hero;
