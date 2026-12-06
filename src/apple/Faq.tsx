const FAQS = [
  {
    q: "How do we work together?",
    a: "As a contractor, on a project or monthly basis. Engagements start from 2 days a week, with a clear scope and the KPIs we agree on.",
  },
  {
    q: "On-site or remote?",
    a: "Both. One day on-site in Milan works well for discovery and reviews; the rest can be remote. Fully remote for teams outside Milan.",
  },
  {
    q: "How soon can you start?",
    a: "Usually within a few weeks. Tell me your timeline and I'll tell you honestly whether it fits.",
  },
  {
    q: "What do you need from me to begin?",
    a: "A goal, the people who own it and access to what exists today. In the first week we turn that into requirements and success KPIs.",
  },
  {
    q: "Do you work in English?",
    a: "Yes. I work in English and Italian, with teams in Italy and abroad.",
  },
];

const Faq = () => (
  <section id="faq" className="section">
    <div className="container-wide faq">
      <div className="faq-intro reveal">
        <h2 className="headline-l">
          Frequently <span className="muted">asked</span> questions
        </h2>
        <p>Anything else? Ask my AI below or write me an email.</p>
      </div>
      <div className="faq-list">
        {FAQS.map((f, i) => (
          <details key={f.q} className="card faq-item reveal" open={i === 0}>
            <summary>
              <span className="faq-plus" aria-hidden="true" />
              {f.q}
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default Faq;
