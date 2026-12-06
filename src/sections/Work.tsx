import { useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { caseStudies, eventPhotos, mobileProjects, showcaseProjects } from "../data/projects";
import type { Project } from "../utils/types";

const ProjectDialog = ({ project, onClose }: { project: Project | null; onClose: () => void }) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (project) ref.current?.showModal();
    else ref.current?.close();
  }, [project]);

  return (
    <dialog
      ref={ref}
      className="dialog"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      {project && (
        <div className="dialog-body">
          <button type="button" className="dialog-close" onClick={onClose}>
            Close
          </button>
          {project.image && <img src={project.image} alt="" />}
          {project.client && <p className="label">{project.client}</p>}
          <h3>{project.name}</h3>
          {project.impact && <p className="dialog-impact">{project.impact}</p>}
          <p className="dialog-lede">{project.description}</p>
          {project.stack && <p className="label">{project.stack.join(" / ")}</p>}
          <ul>
            {project.bullets?.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
          {project.url && (
            <a
              className="pill pill--solid"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("project_visit", { project: project.name })}
            >
              Visit site
            </a>
          )}
        </div>
      )}
    </dialog>
  );
};

const useProjectDialog = () => {
  const [open, setOpen] = useState<Project | null>(null);
  const details = (project: Project) => {
    setOpen(project);
    track("project_details", { project: project.name });
  };
  return { open, details, close: () => setOpen(null) };
};

/** Client and company work, each with the result it produced. */
export const SelectedWork = () => {
  const { open, details, close } = useProjectDialog();

  return (
    <section id="work" className="web">
      <header className="section-head">
        <p data-sw="text" className="label" data-sw-guide>
          Selected work
        </p>
        <h2 data-sw="text" className="section-title">
          Shipped, with results
        </h2>
      </header>
      <ul className="rows">
        {caseStudies.map((project) => (
          <li key={project.name} data-sw="box" data-sw-dup="web" className="row">
            <div className="row-name">
              {project.client && (
                <p data-sw="text" className="label">
                  {project.client}
                </p>
              )}
              <h3 data-sw="text">
                {project.isTryable ? (
                  <a
                    className="row-open"
                    href="#contact"
                    onClick={() => track("project_try", { project: project.name })}
                  >
                    {project.name}
                  </a>
                ) : (
                  <button type="button" className="row-open" onClick={() => details(project)}>
                    {project.name}
                  </button>
                )}
              </h3>
            </div>
            <p data-sw="text">{project.description}</p>
            <p data-sw="text" className={project.impact ? "row-impact" : "label"}>
              {project.isTryable ? "Try it below" : project.impact}
            </p>
            {project.image && (
              <img data-sw="media" src={project.image} alt="" width={1280} height={800} loading="lazy" />
            )}
          </li>
        ))}
      </ul>
      <ProjectDialog project={open} onClose={close} />
    </section>
  );
};

/** Personal experiments, mobile apps and the events community. */
export const Lab = () => {
  const { open, details, close } = useProjectDialog();

  return (
    <div id="lab">
      <section className="showcase">
        <header className="section-head">
          <p data-sw="text" className="label" data-sw-guide>
            Lab
          </p>
          <h2 data-sw="text" className="section-title">
            Selected experiments
          </h2>
        </header>
        <div className="showcase-grid">
          {showcaseProjects.map((project) => (
            <article key={project.name} data-sw="box" data-sw-dup="showcase" className="card">
              <div className="card-frame">
                <img data-sw="media" src={project.image} alt="" width={1280} height={800} loading="lazy" />
              </div>
              <div className="card-meta">
                <h3 data-sw="text">
                  <button type="button" className="card-open" onClick={() => details(project)}>
                    {project.name}
                  </button>
                </h3>
                <p data-sw="text">{project.description}</p>
                <p data-sw="text" className="label">
                  {project.stack?.join(" / ")}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section data-sw="box" className="mobile">
        <div className="mobile-copy">
          <p data-sw="text" className="label">
            Mobile
          </p>
          <h2 data-sw="text" className="section-title">
            In your pocket
          </h2>
        </div>
        <div className="phones">
          {mobileProjects.map((project) => (
            <article key={project.name} className="phone">
              <img data-sw="media" data-sw-dup="phone" src={project.image} alt={`${project.name} app screen`} width={462} height={1000} loading="lazy" />
              <h3 data-sw="text">
                {project.storeUrl ? (
                  <a
                    href={project.storeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("project_store", { project: project.name })}
                  >
                    {project.name} ↗
                  </a>
                ) : (
                  project.name
                )}
              </h3>
              <p data-sw="text">{project.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="events">
        <div className="events-copy">
          <p data-sw="text" className="label" data-sw-guide>
            Elsewhere
          </p>
          <h2 data-sw="text" className="section-title">
            Nights of Milan
          </h2>
          <p data-sw="text" className="events-text">
            A community I co-founded to turn online connections into offline friendships: 40 events in 32 venues,
            4,500+ tickets sold, with partners like Mattel, Cortilia, Doppio Malto and WAO.
          </p>
        </div>
        <div className="events-grid">
          {eventPhotos.map((src) => (
            <img key={src} data-sw="media" data-sw-dup="event" src={src} alt="Nights of Milan event" loading="lazy" />
          ))}
        </div>
      </section>

      <ProjectDialog project={open} onClose={close} />
    </div>
  );
};
