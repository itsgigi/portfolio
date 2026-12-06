import { useEffect, useRef, useState, type FormEvent } from "react";
import { track } from "@vercel/analytics";
import { useGetOpenAIResponse } from "../hooks/useGetOpenAIResponse";
import type { Message } from "../utils/types";

const LINKS = [
  { platform: "email", label: "luigi.dl@hotmail.it", href: "mailto:luigi.dl@hotmail.it?subject=Project%20inquiry" },
  { platform: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/luigi-di-loreto-023361173/" },
  { platform: "instagram", label: "Instagram", href: "https://www.instagram.com/luigidiloreto/" },
];

const GREETING: Message[] = [
  { sender: "system", content: "Hey! I'm Luigi's AI assistant." },
  { sender: "system", content: "Ask me about his projects, the results he got or his availability." },
];

const Chat = () => {
  const [messages, setMessages] = useState<Message[]>(GREETING);
  const [input, setInput] = useState("");
  const { getOpenAIResponse, isLoading } = useGetOpenAIResponse();
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, isLoading]);

  const send = async (e: FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || isLoading) return;
    const next: Message[] = [...messages, { sender: "user", content: text }];
    setMessages(next);
    setInput("");
    track("ai_chat_message");
    const reply = await getOpenAIResponse(
      next.map((m) => ({ role: m.sender === "user" ? ("user" as const) : ("assistant" as const), content: m.content })),
    );
    setMessages([...next, { sender: "system", content: reply ?? "Oops! Error getting response." }]);
  };

  return (
    <div data-sw="box" className="chat">
      <div className="chat-head">
        <img data-sw="media" src="/img/luigi.jpg" alt="" width={36} height={36} loading="lazy" />
        <p data-sw="text">Ask my AI anything</p>
      </div>
      <div ref={log} className="chat-log" aria-live="polite">
        {messages.map((m, i) => (
          <p
            key={i}
            className={m.sender === "user" ? "bubble bubble--me" : "bubble"}
            {...(i < GREETING.length ? { "data-sw": "text" } : {})}
          >
            {m.content}
          </p>
        ))}
        {isLoading && <p className="bubble bubble--typing">Typing…</p>}
      </div>
      <form className="chat-form" onSubmit={send}>
        <label className="sr-only" htmlFor="chat-input">
          Your question
        </label>
        <input
          id="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me anything..."
          autoComplete="off"
        />
        <button type="submit" disabled={isLoading || !input.trim()}>
          Send
        </button>
      </form>
    </div>
  );
};

const Contact = () => (
  <section id="contact" data-sw="box" className="contact">
    <div className="contact-main">
      <p data-sw="text" className="label">
        Available for contract work · 2 days a week
      </p>
      <h2 data-sw="text" className="contact-title">
        Let's work together.
      </h2>
      <ul className="contact-links">
        {LINKS.map((link) => (
          <li key={link.platform}>
            <a
              data-sw="text"
              href={link.href}
              {...(link.platform === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              onClick={() => track("social_click", { platform: link.platform })}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
    <Chat />
    <footer className="contact-foot label">
      <p data-sw="text">© Luigi Di Loreto</p>
      <p data-sw="text">
        Swarm effect inspired by{" "}
        <a href="https://joelcalifa.com" target="_blank" rel="noopener noreferrer">
          Joel Califa
        </a>
      </p>
    </footer>
  </section>
);

export default Contact;
