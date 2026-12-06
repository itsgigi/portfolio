import { track } from "@vercel/analytics";
import { IconCode, IconCompass, IconSpark } from "./icons";

const SERVICES = [
  {
    Icon: IconCompass,
    name: "Product & forward-deployed",
    tagline: "From business goal to production.",
    specs: [
      "Requirements discovery with stakeholders",
      "Success KPIs defined upfront",
      "Full-stack delivery",
      "One technical contact for the client",
    ],
  },
  {
    Icon: IconCode,
    name: "Frontend engineering",
    tagline: "Fast, maintainable React and Next.js.",
    specs: ["New features and products", "Performance optimisation", "Component architecture", "Headless CMS integration"],
  },
  {
    Icon: IconSpark,
    name: "AI integration",
    tagline: "AI that saves real hours.",
    specs: ["RAG assistants on your documents", "LLM features in your product", "Workflow automations", "AI-native development"],
  },
];


const Services = () => (
  <section id="services" className="section">
    <div className="container-wide">
      <header className="section-header">
        <p className="eyebrow reveal">Services</p>
        <h2 className="headline-l reveal">
          Which engagement is <span className="muted">right for</span> <em className="serif">you?</em>
        </h2>
      </header>
      <ul className="services-grid">
        {SERVICES.map(({ Icon, name, tagline, specs }) => (
          <li key={name} className="card service reveal">
            <span className="icon-badge">
              <Icon width={30} height={30} />
            </span>
            <h3 className="service-name">{name}</h3>
            <p className="service-tagline">{tagline}</p>
            <hr />
            <ul className="service-specs">
              {specs.map((spec) => (
                <li key={spec}>{spec}</li>
              ))}
            </ul>
            <a className="link" href="#contact" onClick={() => track("service_cta_click", { service: name })}>
              Get in touch <span aria-hidden="true">›</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="services-format reveal">Contract work · from 2 days a week · on-site in Milan or remote</p>
    </div>
  </section>
);

export default Services;
