import { useEffect, useRef, useState, type FormEvent } from "react";
import { track } from "@vercel/analytics";
import { useGetOpenAIResponse } from "../hooks/useGetOpenAIResponse";
import type { Message } from "../utils/types";

const GREETING: Message[] = [
  { sender: "system", content: "Hi! I'm Luigi's AI assistant." },
  {
    sender: "system",
    content: "Ask me about his projects, results or availability.",
  },
];
const SUGGESTIONS = [
  "What results has he delivered?",
  "Is he available?",
  "What's his stack?",
];

const Chat = () => {
  const [messages, setMessages] = useState<Message[]>(GREETING);
  const [input, setInput] = useState("");
  const { getOpenAIResponse, isLoading } = useGetOpenAIResponse();
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, isLoading]);

  const ask = async (text: string) => {
    if (!text || isLoading) return;
    const next: Message[] = [...messages, { sender: "user", content: text }];
    setMessages(next);
    setInput("");
    track("ai_chat_message");
    const reply = await getOpenAIResponse(
      next.map((m) => ({
        role: m.sender === "user" ? ("user" as const) : ("assistant" as const),
        content: m.content,
      })),
    );
    setMessages([
      ...next,
      {
        sender: "system",
        content: reply ?? "Sorry, something went wrong. Try again.",
      },
    ]);
  };

  const send = (e: FormEvent) => {
    e.preventDefault();
    void ask(input.trim());
  };

  return (
    <div className="g-chat g-reveal">
      <div className="g-chat-head">
        <img
          src="/img/luigi.jpg"
          alt=""
          width={36}
          height={36}
          loading="lazy"
        />
        <div>
          <p>Ask my AI</p>
          <small>Trained on my work and projects</small>
        </div>
        <span className="g-handle g-handle--green">@online</span>
      </div>
      <div ref={log} className="g-chat-log" aria-live="polite">
        {messages.map((m, i) => (
          <p
            key={i}
            className={m.sender === "user" ? "g-msg g-msg--me" : "g-msg"}
          >
            {m.content}
          </p>
        ))}
        {isLoading && <p className="g-msg g-msg--typing">Typing…</p>}
      </div>
      {messages.length === GREETING.length && (
        <div className="g-chat-sugg">
          {SUGGESTIONS.map((s) => (
            <button key={s} type="button" onClick={() => void ask(s)}>
              {s}
            </button>
          ))}
        </div>
      )}
      <form className="g-chat-form" onSubmit={send}>
        <label className="sr-only" htmlFor="g-chat-input">
          Your question
        </label>
        <input
          id="g-chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything…"
          autoComplete="off"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          aria-label="Send"
        >
          ↑
        </button>
      </form>
    </div>
  );
};

export const Contact = () => (
  <section id="contact" className="g-contact g-page g-wrap">
    <div className="g-contact-copy">
      <p className="g-eyebrow g-reveal">Available for contract work</p>
      <h2 className="g-display g-reveal">
        Let's build
        <br />
        <span className="g-gray">something.</span>
      </h2>
      <p className="g-lede g-reveal">
        From 2 days a week, on-site in Milan or remote. Tell me about the
        problem and the number you want to move.
      </p>
      <div className="g-actions g-actions--left g-reveal">
        <a
          className="g-btn g-btn--dark"
          href="mailto:luigi.dl@hotmail.it?subject=Project%20inquiry"
          onClick={() => track("social_click", { platform: "email" })}
        >
          Email me
        </a>
        <a
          className="g-btn g-btn--light"
          href="https://www.linkedin.com/in/luigi-di-loreto-023361173/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("social_click", { platform: "linkedin" })}
        >
          LinkedIn ↗
        </a>
      </div>
    </div>
    <Chat />
  </section>
);

export const Footer = () => (
  <footer className="g-footer g-wrap">
    <a href="#top" className="g-brand">
      <span className="g-mark" aria-hidden="true">
        <i />
        <i />
      </span>
      Luigi Di Loreto
    </a>
    <ul>
      <li>
        <a href="mailto:luigi.dl@hotmail.it">luigi.dl@hotmail.it</a>
      </li>
      <li>
        <a
          href="https://www.linkedin.com/in/luigi-di-loreto-023361173/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
      </li>
      <li>
        <a
          href="https://github.com/itsgigi"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </li>
      <li>
        <a
          href="https://www.instagram.com/luigidiloreto/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Instagram
        </a>
      </li>
    </ul>
    <p>© {new Date().getFullYear()} Luigi Di Loreto · Milan</p>
  </footer>
);
