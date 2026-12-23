import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import type { Project } from "../utils/types";
import { mobileProjects } from "../data/projects";
import { ProjectStory } from "./ProjectStory";

/**
 * Project detail page, opened as a full-screen overlay.
 * The card's picture (or the card itself) and its title fly from where they were
 * clicked to their place on the page, then the rest of the page rises in.
 * Closing plays the same flight backwards.
 */

export type Opened = { project: Project; origin: HTMLElement | null };

const splitLabel = (bullet: string) => {
  const match = bullet.match(/^(Problem|What I did|Result):\s*(.*)$/);
  return match
    ? { label: match[1], text: match[2] }
    : { label: null, text: bullet };
};

const reduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The parts of a card that travel into the page */
const parts = (origin: HTMLElement | null) => {
  if (!origin) return { media: null, title: null };
  const img = origin.querySelector<HTMLElement>("img");
  const box = origin.querySelector<HTMLElement>(".g-phone");
  const title = origin.querySelector<HTMLElement>(
    "h3, .g-slide-name, .g-phone-main",
  );
  return { media: img ?? box ?? origin, title };
};

const solidBg = (el: HTMLElement | null) => {
  for (let n = el; n; n = n.parentElement) {
    const c = getComputedStyle(n).backgroundColor;
    if (c && c !== "transparent" && !c.endsWith(", 0)")) return c;
  }
  return "#111111";
};

/** A fixed copy of the moving picture, so it can grow freely above everything */
const makeGhost = (
  from: DOMRect,
  radius: string,
  image: string | undefined,
  color: string,
  parent: HTMLElement,
) => {
  const g = document.createElement(image ? "img" : "div");
  if (image) (g as HTMLImageElement).src = image;
  Object.assign(g.style, {
    position: "fixed",
    left: `${from.left}px`,
    top: `${from.top}px`,
    width: `${from.width}px`,
    height: `${from.height}px`,
    borderRadius: radius,
    objectFit: "cover",
    objectPosition: "top",
    background: color,
    zIndex: "2147483000",
    pointerEvents: "none",
    margin: "0",
  });
  parent.appendChild(g); // inside the dialog: it lives in the top layer
  return g;
};

const rectVars = (r: DOMRect) => ({
  left: r.left,
  top: r.top,
  width: r.width,
  height: r.height,
});

export const ProjectPage = ({
  opened,
  onClose,
}: {
  opened: Opened | null;
  onClose: () => void;
}) => {
  const ref = useRef<HTMLDialogElement>(null);
  const closing = useRef(false);
  const project = opened?.project;

  // where the open flight came from, reused by the close flight
  const flight = useRef<{
    media: HTMLElement | null;
    title: HTMLElement | null;
    color: string;
  }>({ media: null, title: null, color: "#111" });

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!opened || !dialog) return;
    const { media, title } = parts(opened.origin);
    const color = solidBg(opened.origin);
    flight.current = { media, title, color };
    dialog.style.setProperty("--pdp-color", color);
    closing.current = false;

    dialog.showModal();
    dialog.scrollTop = 0;
    document.documentElement.classList.add("pdp-open");

    const hero = dialog.querySelector<HTMLElement>(".g-pdp-hero");
    const heading = dialog.querySelector<HTMLElement>(".g-pdp-title");
    const bg = dialog.querySelector<HTMLElement>(".g-pdp-bg");
    const rise = dialog.querySelectorAll<HTMLElement>(".g-pdp-rise");
    if (!hero || !heading || !bg) return;

    if (reduced() || !media) {
      gsap.fromTo(
        dialog,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, clearProps: "opacity" },
      );
      return;
    }

    const from = media.getBoundingClientRect();
    const to = hero.getBoundingClientRect();
    const ghost = makeGhost(
      from,
      getComputedStyle(media).borderRadius || "20px",
      opened.project.image,
      color,
      dialog,
    );
    media.style.visibility = "hidden";
    if (title) title.style.visibility = "hidden";
    hero.style.visibility = "hidden";

    const tl = gsap.timeline({
      defaults: { ease: "expo.inOut" },
      onComplete: () => {
        hero.style.visibility = "";
        ghost.remove();
      },
    });
    tl.fromTo(
      bg,
      { opacity: 0 },
      { opacity: 1, duration: 0.5, ease: "power2.out" },
      0,
    ).to(
      ghost,
      {
        ...rectVars(to),
        borderRadius: getComputedStyle(hero).borderRadius,
        duration: 0.9,
      },
      0,
    );

    if (title) {
      const s = title.getBoundingClientRect();
      const t = heading.getBoundingClientRect();
      const k =
        parseFloat(getComputedStyle(title).fontSize) /
        parseFloat(getComputedStyle(heading).fontSize);
      tl.fromTo(
        heading,
        {
          x: s.left - t.left,
          y: s.top - t.top,
          scale: k,
          transformOrigin: "0 0",
        },
        { x: 0, y: 0, scale: 1, duration: 0.9, clearProps: "transform" },
        0,
      );
    }
    tl.fromTo(
      rise,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "all",
      },
      0.55,
    );

    return () => {
      tl.kill();
      ghost.remove();
    };
  }, [opened]);

  const restore = () => {
    const { media, title } = flight.current;
    if (media) media.style.visibility = "";
    if (title) title.style.visibility = "";
    document.documentElement.classList.remove("pdp-open");
  };

  const close = () => {
    const dialog = ref.current;
    if (!dialog || !project || closing.current) return;
    closing.current = true;
    const finish = () => {
      dialog.close();
      restore();
      onClose();
    };

    const { media, title, color } = flight.current;
    const hero = dialog.querySelector<HTMLElement>(".g-pdp-hero");
    const heading = dialog.querySelector<HTMLElement>(".g-pdp-title");
    const bg = dialog.querySelector<HTMLElement>(".g-pdp-bg");
    if (reduced() || !media || !hero || !heading || !bg) {
      gsap.to(dialog, {
        opacity: 0,
        duration: 0.25,
        onComplete: finish,
        clearProps: "opacity",
      });
      return;
    }

    const from = hero.getBoundingClientRect();
    const to = media.getBoundingClientRect();
    const ghost = makeGhost(
      from,
      getComputedStyle(hero).borderRadius,
      project.image,
      color,
      dialog,
    );
    hero.style.visibility = "hidden";

    const tl = gsap.timeline({
      defaults: { ease: "expo.inOut" },
      onComplete: () => {
        finish();
        ghost.remove();
        hero.style.visibility = "";
      },
    });
    tl.to(
      dialog.querySelectorAll(".g-pdp-rise"),
      { y: 20, opacity: 0, duration: 0.25, ease: "power2.in" },
      0,
    )
      .to(
        ghost,
        {
          ...rectVars(to),
          borderRadius: getComputedStyle(media).borderRadius || "20px",
          duration: 0.8,
        },
        0.1,
      )
      .to(bg, { opacity: 0, duration: 0.5, ease: "power2.in" }, 0.35);

    if (title) {
      const s = heading.getBoundingClientRect();
      const t = title.getBoundingClientRect();
      const k =
        parseFloat(getComputedStyle(title).fontSize) /
        parseFloat(getComputedStyle(heading).fontSize);
      tl.to(
        heading,
        {
          x: t.left - s.left,
          y: t.top - s.top,
          scale: k,
          transformOrigin: "0 0",
          duration: 0.8,
        },
        0.1,
      ).to(heading, { opacity: 0, duration: 0.1 }, 0.8);
    }
  };

  return (
    <dialog
      ref={ref}
      className="g-pdp"
      aria-label={project?.name}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
    >
      <div className="g-pdp-bg" aria-hidden="true" />
      {project && (
        <article className="g-pdp-page">
          <header className="g-pdp-bar g-pdp-rise">
            <span className="g-pdp-crumb">
              Work <i>/</i> {project.name}
            </span>
            <button
              type="button"
              className="g-pdp-close"
              onClick={close}
              aria-label="Close"
            >
              ×
            </button>
          </header>

          <div className="g-pdp-head">
            {project.client && (
              <p className="g-eyebrow g-pdp-rise">{project.client}</p>
            )}
            <h2 className="g-pdp-title">{project.name}</h2>
            <p className="g-pdp-lede g-pdp-rise">{project.description}</p>
          </div>

          {project.image ? (
            <img
              className={
                mobileProjects.includes(project)
                  ? "g-pdp-hero g-pdp-hero--phone"
                  : "g-pdp-hero"
              }
              src={project.image}
              alt={project.name}
              width={1280}
              height={800}
            />
          ) : (
            <div className="g-pdp-hero g-pdp-hero--plain">
              <strong className="g-pdp-rise">{project.impact}</strong>
            </div>
          )}

          {project.figures && (
            <ul className="g-pdp-figures g-pdp-rise">
              {project.figures.map((f) => (
                <li key={f.label}>
                  <strong>{f.value}</strong>
                  <span>{f.label}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="g-pdp-body">
            <dl className="g-pdp-points">
              {project.bullets?.map((b) => {
                const { label, text } = splitLabel(b);
                return (
                  <div key={b} className="g-pdp-rise">
                    {label && <dt>{label}</dt>}
                    <dd>{text}</dd>
                  </div>
                );
              })}
            </dl>
            <aside className="g-pdp-side g-pdp-rise">
              {project.role && (
                <div>
                  <span className="g-pdp-k">Role</span>
                  <p className="g-pdp-role">{project.role}</p>
                </div>
              )}
              {project.impact && (
                <div>
                  <span className="g-pdp-k">Impact</span>
                  <p className="g-pdp-impact">{project.impact}</p>
                </div>
              )}
              {project.stack && (
                <div>
                  <span className="g-pdp-k">Stack</span>
                  <ul className="g-tags">
                    {project.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="g-pdp-actions">
                {project.url && (
                  <a
                    className="g-btn g-btn--dark"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit site ↗
                  </a>
                )}
                {project.storeUrl && (
                  <a
                    className="g-btn g-btn--dark"
                    href={project.storeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    App Store ↗
                  </a>
                )}
                <a
                  className="g-btn g-btn--light"
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    close();
                    window.setTimeout(
                      () =>
                        document
                          .getElementById("contact")
                          ?.scrollIntoView({ behavior: "smooth" }),
                      950,
                    );
                  }}
                >
                  Work with me
                </a>
              </div>
            </aside>
          </div>

          {project.story && <ProjectStory chapters={project.story} />}

          {project.highlights && (
            <section className="g-pdp-more">
              <h3 className="g-pdp-more-title g-pdp-rise">Under the hood</h3>
              <ol className="g-pdp-cards">
                {project.highlights.map((h, i) => (
                  <li key={h.title} className="g-pdp-rise">
                    <span className="g-pdp-n">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h4>{h.title}</h4>
                    <p>{h.text}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </article>
      )}
    </dialog>
  );
};
