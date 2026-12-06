import { track } from "@vercel/analytics";

const STACK = ["React", "Next.js", "TypeScript", "React Native", "Python", "LangChain", "Qdrant", "Three.js"];

const About = () => (
  <section id="about" className="section">
    <div className="container-wide about-grid">
      <figure className="card about-photo reveal">
        <img src="/img/luigi.jpg" alt="Portrait of Luigi Di Loreto" width={734} height={1100} loading="lazy" />
      </figure>
      <div className="card about-copy reveal">
        <p className="eyebrow">About</p>
        <h2 className="headline-m">
          Close to the business. <span className="muted">Since the</span> <em className="serif">hotel days.</em>
        </h2>
        <p>
          I'm Luigi, a software engineer in Milan. I build web products with React, Next.js and TypeScript, and I like
          owning them end to end: understanding the goal, shipping it, measuring it.
        </p>
        <p>
          Today I work as a Forward Deployed Engineer, gathering requirements with stakeholders and clients, defining
          success KPIs and developing full-stack. Before tech I grew up in my family's hotel and restaurant in Abruzzo,
          which taught me that software only matters when it moves the business.
        </p>
        <ul className="chips">
          {STACK.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <div className="about-links">
          <a
            className="link"
            href="/Luigi_Di_Loreto_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("cv_open")}
          >
            Read the CV <span aria-hidden="true">›</span>
          </a>
          <a
            className="link"
            href="https://github.com/itsgigi"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("github_click")}
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default About;
