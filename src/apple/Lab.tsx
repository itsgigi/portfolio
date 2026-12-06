import { useState } from "react";
import { track } from "@vercel/analytics";
import { eventPhotos, mobileProjects, showcaseProjects } from "../data/projects";
import type { Project } from "../utils/types";
import ProjectDialog from "./ProjectDialog";

const Lab = () => {
  const [open, setOpen] = useState<Project | null>(null);

  const openProject = (project: Project) => {
    setOpen(project);
    track("project_details", { project: project.name });
  };

  return (
    <section id="lab" className="section">
      <div className="container-wide">
        <header className="section-header">
          <p className="eyebrow reveal">Lab</p>
          <h2 className="headline-l reveal">
            Experiments in <em className="serif">motion,</em> <span className="muted">3D and AI.</span>
          </h2>
        </header>
      </div>

      <ul className="gallery" aria-label="Experiments">
        {showcaseProjects.map((project) => (
          <li key={project.name} className="card gallery-card">
            <button type="button" className="gallery-open" onClick={() => openProject(project)}>
              <img src={project.image} alt="" width={1280} height={800} loading="lazy" />
              <span className="gallery-text">
                <span className="gallery-name">{project.name}</span>
                <span className="gallery-desc">{project.description}</span>
                <span className="gallery-stack">{project.stack?.join(" · ")}</span>
              </span>
            </button>
          </li>
        ))}
        {mobileProjects.map((project) => (
          <li key={project.name} className="card gallery-card gallery-card--phone">
            <div className="gallery-phone">
              <img src={project.image} alt={`${project.name} app screen`} width={462} height={1000} loading="lazy" />
            </div>
            <span className="gallery-text">
              <span className="gallery-name">{project.name}</span>
              <span className="gallery-desc">{project.description}</span>
              {project.storeUrl && (
                <a
                  className="link"
                  href={project.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track("project_store", { project: project.name })}
                >
                  View on the App Store <span aria-hidden="true">↗</span>
                </a>
              )}
            </span>
          </li>
        ))}
      </ul>

      <div className="container-wide">
        <article className="tile tile-dark nights reveal">
          <div className="nights-copy">
            <p className="eyebrow">Nights of Milan</p>
            <h3 className="headline-m">Online connections. Offline friendships.</h3>
            <p>A community I co-founded, with partners like Mattel, Cortilia, Doppio Malto and WAO.</p>
            <ul className="nights-stats">
              <li>
                <strong>40</strong> events
              </li>
              <li>
                <strong>32</strong> venues
              </li>
              <li>
                <strong>4,500+</strong> tickets
              </li>
              <li>
                <strong>10k</strong> followers
              </li>
            </ul>
          </div>
          <div className="nights-photos">
            {eventPhotos.map((src) => (
              <img key={src} src={src} alt="Nights of Milan event" loading="lazy" />
            ))}
          </div>
        </article>
      </div>
      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </section>
  );
};

export default Lab;
