import { useEffect, useRef, useState, type FormEvent } from "react";
import { track } from "@vercel/analytics";
import { useGetOpenAIResponse } from "../hooks/useGetOpenAIResponse";
import type { Message } from "../utils/types";

const GREETING: Message[] = [
  { sender: "system", content: "Hi! I'm Luigi's AI assistant." },
  { sender: "system", content: "Ask me about his projects, the results he got or his availability." },
];

const SUGGESTIONS = ["What results has he delivered?", "Is he available?", "What's his stack?"];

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
      next.map((m) => ({ role: m.sender === "user" ? ("user" as const) : ("assistant" as const), content: m.content })),
    );
    setMessages([...next, { sender: "system", content: reply ?? "Sorry, something went wrong. Try again." }]);
  };

  const send = (e: FormEvent) => {
    e.preventDefault();
    void ask(input.trim());
  };

  const fresh = messages.length === GREETING.length;

  return (
    <div className="card chat reveal">
      <div className="chat-head">
        <img src="/img/luigi.jpg" alt="" width={36} height={36} loading="lazy" />
        <div>
          <p className="chat-title">Ask my AI</p>
          <p className="chat-sub">Trained on my work and projects</p>
        </div>
      </div>
      <div ref={log} className="chat-log" aria-live="polite">
        {messages.map((m, i) => (
          <p key={i} className={m.sender === "user" ? "bubble bubble-me" : "bubble"}>
            {m.content}
          </p>
        ))}
        {isLoading && <p className="bubble bubble-typing">Typing…</p>}
      </div>
      {fresh && (
        <div className="chat-suggestions">
          {SUGGESTIONS.map((s) => (
            <button key={s} type="button" onClick={() => void ask(s)}>
              {s}
            </button>
          ))}
        </div>
      )}
      <form className="chat-form" onSubmit={send}>
        <label className="sr-only" htmlFor="chat-input">
          Your question
        </label>
        <input
          id="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything…"
          autoComplete="off"
        />
        <button type="submit" disabled={isLoading || !input.trim()} aria-label="Send">
          ↑
        </button>
      </form>
    </div>
  );
};

const Contact = () => (
  <section id="contact" className="section contact">
    <div className="container-wide">
      <div className="contact-panel">
    <div className="container center contact-copy">
      <p className="eyebrow-serif reveal">Let's talk</p>
      <h2 className="headline-xl reveal">
        Let's build <em className="serif">something.</em>
      </h2>
      <p className="intro reveal">
        Available for contract work, from 2 days a week, on-site in Milan or remote. Tell me about the problem and the
        number you want to move.
      </p>
      <div className="hero-ctas reveal">
        <a
          className="btn btn-dark"
          href="mailto:luigi.dl@hotmail.it?subject=Project%20inquiry"
          onClick={() => track("social_click", { platform: "email" })}
        >
          Email me
        </a>
        <a
          className="btn btn-white"
          href="https://www.linkedin.com/in/luigi-di-loreto-023361173/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("social_click", { platform: "linkedin" })}
        >
          LinkedIn <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
    <div className="container">
      <Chat />
    </div>
      </div>
    </div>
  </section>
);

export default Contact;
