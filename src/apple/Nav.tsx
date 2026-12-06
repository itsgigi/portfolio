import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "lab", label: "Lab" },
  { id: "faq", label: "FAQ" },
];

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={scrolled ? "nav is-scrolled" : "nav"}>
      <nav className="nav-pill" aria-label="Main">
        <a href="#top" className="nav-brand" aria-label="Luigi Di Loreto, back to top">
          <span className="nav-mark" aria-hidden="true">
            LD
          </span>
          <span className="nav-name">Luigi Di Loreto</span>
        </a>
        <ul className="nav-links">
          {LINKS.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} onClick={() => track("nav_click", { section: link.id })}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a className="btn btn-dark btn-sm" href="#contact" onClick={() => track("nav_hire_click")}>
          Let's talk
        </a>
      </nav>
    </header>
  );
};

export default Nav;
