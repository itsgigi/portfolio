import { track } from "@vercel/analytics";

const SERVICES = [
  {
    name: "Product & forward-deployed engineering",
    text: "I sit with your stakeholders, turn business goals into requirements and success KPIs, then build and ship the product to production.",
  },
  {
    name: "Frontend engineering",
    text: "New features, performance work and component architecture for React and Next.js apps that need to be fast and easy to maintain.",
  },
  {
    name: "AI integration",
    text: "RAG assistants, LLM features and automations wired into your product, your documents and your workflows.",
  },
];

const Services = () => (
  <section id="services" className="services">
    <header className="section-head">
      <p data-sw="text" className="label" data-sw-guide>
        Services
      </p>
      <h2 data-sw="text" className="section-title">
        How I can help
      </h2>
    </header>
    <ul className="services-list">
      {SERVICES.map((service, i) => (
        <li key={service.name} data-sw="box" data-sw-dup="service" className="service">
          <p data-sw="text" className="label">
            0{i + 1}
          </p>
          <h3 data-sw="text">{service.name}</h3>
          <p data-sw="text">{service.text}</p>
        </li>
      ))}
    </ul>
    <div className="services-foot">
      <p data-sw="text" className="label">
        Contract work · 2 days a week · on-site in Milan or remote
      </p>
      <a
        data-sw="box"
        className="pill pill--solid"
        href="#contact"
        onClick={() => track("services_cta_click")}
      >
        <span data-sw="text">Start a project</span>
      </a>
    </div>
  </section>
);

export default Services;
