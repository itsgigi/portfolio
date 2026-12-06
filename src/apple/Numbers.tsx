const NUMBERS = [
  { pre: "From 3 days to", value: "1–2 h", caption: "to publish content across 21 properties" },
  { pre: "Up to", value: "+40%", caption: "monthly visits on an actor's website" },
  { pre: "About", value: "30%", caption: "time saved on search with an internal AI assistant" },
  { pre: "Up to", value: "+10%", caption: "direct-booking conversion for a rental" },
  { pre: "Down", value: "−60%", caption: "bounce rate after SEO and GEO work" },
  { pre: "More than", value: "4,500", caption: "tickets sold for a community I co-founded" },
];

const Numbers = () => (
  <section className="section numbers" aria-labelledby="numbers-title">
    <div className="container-wide">
      <h2 id="numbers-title" className="headline-l reveal">
        The work, <span className="muted">measured.</span>
      </h2>
      <p className="intro numbers-intro reveal">Every project I take on starts from a number to move.</p>
      <ul className="numbers-grid">
        {NUMBERS.map((n) => (
          <li key={n.caption} className="card number reveal">
            <p className="number-pre">{n.pre}</p>
            <p className="number-value">{n.value}</p>
            <p className="number-caption">{n.caption}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Numbers;
