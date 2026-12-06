const COLUMNS = [
  {
    title: "Work",
    links: [
      { label: "Selected work", href: "#work" },
      { label: "Services", href: "#services" },
      { label: "Lab", href: "#lab" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "About me", href: "#about" },
      { label: "Read the CV", href: "/Luigi_Di_Loreto_CV.pdf" },
      { label: "Nights of Milan", href: "#lab" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/luigi-di-loreto-023361173/" },
      { label: "GitHub", href: "https://github.com/itsgigi" },
      { label: "Instagram", href: "https://www.instagram.com/luigidiloreto/" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "luigi.dl@hotmail.it", href: "mailto:luigi.dl@hotmail.it" },
      { label: "Milan, Italy", href: "#contact" },
    ],
  },
];

const Footer = () => (
  <footer className="footer">
    <div className="container-wide">
      <div className="footer-cols">
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h3>{col.title}</h3>
            <ul>
              {col.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <p>Copyright © {new Date().getFullYear()} Luigi Di Loreto. All rights reserved.</p>
        <p>Milan, Italy</p>
      </div>
    </div>
  </footer>
);

export default Footer;
