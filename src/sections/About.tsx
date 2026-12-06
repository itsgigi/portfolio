import { track } from "@vercel/analytics";

const STACK = [
  { name: "React", icon: "/img/stack/reactLogo.png" },
  { name: "Next.js", icon: "/img/stack/nextjsLogo.png" },
  { name: "React Native", icon: "/img/stack/reactNativeLogo.svg" },
  { name: "JavaScript", icon: "/img/stack/javascriptLogo.png" },
  { name: "TypeScript", icon: "/img/stack/typescriptLogo.png" },
  { name: "OpenAI API", icon: "/img/stack/openaiLogo.png" },
];

const About = () => (
  <section id="about" className="about">
    <figure className="about-photo">
      <img data-sw="media" src="/img/luigi.jpg" alt="Portrait of Luigi Di Loreto" width={734} height={1100} loading="lazy" />
    </figure>

    <div className="about-body">
      <p data-sw="text" className="label" data-sw-guide>
        About
      </p>
      <h2 data-sw="text" className="about-title">
        Hi, I'm Luigi 🫡 <br></br> a software engineer who works close to the business.
      </h2>
      <p data-sw="text" className="about-text">
        I build web products with React, Next.js and TypeScript, and I like owning them end to end: understanding the
        goal, shipping it, measuring it. Today I work as a Forward Deployed Engineer, gathering requirements with
        stakeholders and clients, defining success KPIs and developing full-stack. Before tech I grew up in my
        family's hotel and restaurant in Abruzzo, which taught me that software only matters when it moves the
        business. On the side I explore AI tooling and 3D interfaces with Three.js.
      </p>

      <hr data-sw="line" />
      <p data-sw="text" className="label">
        Most used
      </p>
      <ul className="about-stack">
        {STACK.map((tech) => (
          <li key={tech.name}>
            <img data-sw="media" data-sw-dup="stack" src={tech.icon} alt={tech.name} title={tech.name} width={44} height={44} />
          </li>
        ))}
      </ul>

      <div className="about-actions">
        <a
          data-sw="box"
          data-sw-dup="action"
          className="pill"
          href="/Luigi_Di_Loreto_CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("cv_open")}
        >
          <span data-sw="text">Read the CV</span>
        </a>
        <a
          data-sw="box"
          data-sw-dup="action"
          className="pill"
          href="https://github.com/itsgigi"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("github_click")}
        >
          <span data-sw="text">GitHub</span>
        </a>
        <a
          data-sw="box"
          data-sw-dup="action"
          className="pill"
          href="#contact"
          onClick={() => track("contact_me_click")}
        >
          <span data-sw="text">Contact me</span>
        </a>
      </div>
    </div>
  </section>
);

export default About;
