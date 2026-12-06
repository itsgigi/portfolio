import { track } from "@vercel/analytics";
import { IconChat, IconCode, IconCompass, IconEar, IconLoop, IconShield, IconSpark, IconTarget } from "./icons";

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

const PROCESS = [
  { Icon: IconEar, name: "Discovery first", text: "I start from the people who use it." },
  { Icon: IconTarget, name: "KPIs before code", text: "We agree on the number to move." },
  { Icon: IconSpark, name: "AI-native delivery", text: "AI tools from design to testing." },
  { Icon: IconShield, name: "Production-ready", text: "Fast, accessible, maintainable." },
  { Icon: IconLoop, name: "Short iterations", text: "Ship small, measure, repeat." },
  { Icon: IconChat, name: "Direct line", text: "You talk to the person who builds it." },
];

export const Services = () => (
  <section id="services" className="section section-gray">
    <div className="container-wide">
      <header className="section-header">
        <p className="eyebrow reveal">Services</p>
        <h2 className="headline-l reveal">Which engagement is right for you?</h2>
      </header>
      <ul className="services-grid">
        {SERVICES.map(({ Icon, name, tagline, specs }) => (
          <li key={name} className="service reveal">
            <Icon className="service-icon" width={56} height={56} />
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

export const Process = () => (
  <section className="section">
    <div className="container">
      <h2 className="headline-l center reveal">How I work.</h2>
      <ul className="process-grid">
        {PROCESS.map(({ Icon, name, text }) => (
          <li key={name} className="process-item reveal">
            <Icon />
            <h3>{name}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
