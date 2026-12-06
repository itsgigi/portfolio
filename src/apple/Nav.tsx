import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
  { id: "lab", label: "Lab" },
  { id: "contact", label: "Contact" },
];

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={scrolled ? "nav is-scrolled" : "nav"}>
      <nav className="nav-inner container-wide" aria-label="Main">
        <a href="#top" className="nav-brand">
          Luigi Di Loreto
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
        <a className="btn btn-blue btn-sm" href="#contact" onClick={() => track("nav_hire_click")}>
          Hire me
        </a>
      </nav>
    </header>
  );
};

export default Nav;
