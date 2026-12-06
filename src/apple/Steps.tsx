const Chat = () => (
  <div className="mock-chat mock-chat--panel">
    <p className="mock-bubble">
      <img src="/img/luigi.jpg" alt="" width={22} height={22} />
      Hi! What would you like to improve?
    </p>
    <p className="mock-bubble mock-bubble--client">Our bookings mostly come through platforms.</p>
    <p className="mock-bubble">Let's start from the direct-booking funnel.</p>
    <p className="mock-typing">
      <i />
      <i />
      <i />
    </p>
  </div>
);

const Checklist = () => (
  <ul className="mock-list">
    <li className="is-done">Publishing time under 2 hours</li>
    <li className="is-done">Performance score +20 points</li>
    <li>Direct-booking conversion +10%</li>
    <li>Launch in 6 weeks</li>
  </ul>
);

const Terminal = () => (
  <div className="mock-term">
    <p>
      <span className="ok">✓</span> lint and type check
    </p>
    <p>
      <span className="ok">✓</span> build passed in 41s
    </p>
    <p>
      <span className="ok">✓</span> preview ready for review
    </p>
    <p>
      <span className="go">●</span> deployed to production
    </p>
  </div>
);

const Chart = () => (
  <div className="mock-chart">
    <p className="mock-chart-value">
      +40% <span>monthly visits</span>
    </p>
    <svg viewBox="0 0 300 110" preserveAspectRatio="none">
      <defs>
        <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#4f7cff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#4f7cff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 92 C40 88 60 80 90 78 S150 70 180 52 S240 30 300 14 V110 H0z" fill="url(#area)" />
      <path d="M0 92 C40 88 60 80 90 78 S150 70 180 52 S240 30 300 14" fill="none" stroke="#4f7cff" strokeWidth="3" />
    </svg>
  </div>
);

const STEPS = [
  { title: "Tell me the goal", text: "A call, a few notes or a rough idea is all it takes to begin.", Visual: Chat },
  { title: "We agree on the numbers", text: "Requirements and success KPIs, written down before any code.", Visual: Checklist },
  { title: "I build and ship", text: "Short iterations, previews you can click, production when it's ready.", Visual: Terminal },
  { title: "We measure and iterate", text: "We check the KPIs, keep what works and fix what doesn't.", Visual: Chart },
];

const Steps = () => (
  <section id="process" className="section">
    <div className="container-wide">
      <header className="section-header">
        <p className="eyebrow reveal">Process</p>
        <h2 className="headline-l reveal">
          How it <em className="serif">works</em>
        </h2>
        <p className="intro section-intro reveal">Four clear steps, stripped down to what matters.</p>
      </header>
      <ol className="steps">
        {STEPS.map(({ title, text, Visual }, i) => (
          <li key={title} className="card step reveal">
            <div className="step-copy">
              <span className="step-num">{i + 1}</span>
              <h3 className="headline-s">{title}</h3>
              <p>{text}</p>
            </div>
            <div className="step-visual" aria-hidden="true">
              <Visual />
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Steps;
