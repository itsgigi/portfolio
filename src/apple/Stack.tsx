import type { CSSProperties } from "react";

const TOOLS = [
  { name: "React", icon: "/img/stack/reactLogo.png", x: 14, y: 14, s: 1 },
  { name: "Next.js", icon: "/img/stack/nextjsLogo.png", x: 44, y: 4, s: 0.9 },
  { name: "TypeScript", icon: "/img/stack/typescriptLogo.png", x: 76, y: 12, s: 1.05 },
  { name: "OpenAI", icon: "/img/stack/openaiLogo.png", x: 4, y: 46, s: 0.85 },
  { name: "React Native", icon: "/img/stack/reactNativeLogo.svg", x: 90, y: 44, s: 0.8 },
  { name: "JavaScript", icon: "/img/stack/javascriptLogo.png", x: 12, y: 78, s: 0.95 },
  { name: "LangChain", label: "🦜", x: 34, y: 88, s: 0.85 },
  { name: "Qdrant", label: "Q", x: 60, y: 84, s: 0.8 },
  { name: "Hygraph", label: "H", x: 82, y: 78, s: 1 },
];

const Stack = () => (
  <section className="section stack" aria-labelledby="stack-title">
    <div className="container-wide stack-stage">
      <ul className="stack-bubbles">
        {TOOLS.map((t, i) => (
          <li
            key={t.name}
            className="bubble-tool"
            title={t.name}
            style={
              {
                left: `${t.x}%`,
                top: `${t.y}%`,
                "--s": t.s,
                animationDelay: `${(i % 5) * -1.3}s`,
              } as CSSProperties
            }
          >
            {t.icon ? <img src={t.icon} alt={t.name} width={40} height={40} loading="lazy" /> : <span>{t.label}</span>}
          </li>
        ))}
      </ul>
      <div className="stack-copy">
        <h2 id="stack-title" className="headline-l reveal">
          Works with <span className="muted">your favourite</span> tools…
        </h2>
        <p className="intro reveal">React, Next.js, TypeScript, LLMs and headless CMSs. I fit into your stack.</p>
      </div>
    </div>
  </section>
);

export default Stack;
