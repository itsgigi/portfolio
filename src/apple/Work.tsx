import { useState } from "react";
import { track } from "@vercel/analytics";
import { caseStudies } from "../data/projects";
import type { Project } from "../utils/types";
import ProjectDialog from "./ProjectDialog";

/** Projects shown with a screenshot; the others get a big metric instead. */
const WITH_SHOT = new Set(["Alessia's Flat", "Alessandro Scafati"]);

const METRICS: Record<string, { value: string; label: string }> = {
  "Content CMS": { value: "1–2 h", label: "to publish, down from 3 days" },
  "Internal AI assistant": { value: "~30%", label: "time saved on search" },
  "Event outreach automation": { value: "50 km", label: "of events scanned automatically" },
  "Days & Nights of Milan": { value: "4,500+", label: "tickets sold" },
};

const Work = () => {
  const [open, setOpen] = useState<Project | null>(null);
  const projects = caseStudies.filter((p) => !p.isTryable);

  const openCase = (project: Project) => {
    setOpen(project);
    track("project_details", { project: project.name });
  };

  return (
    <section id="work" className="section">
      <div className="container-wide">
        <header className="section-header">
          <p className="eyebrow reveal">Selected work</p>
          <h2 className="headline-l reveal">
            Shipped. <span className="muted">With</span> <em className="serif">results.</em>
          </h2>
        </header>
        <ul className="work-grid">
          {projects.map((project) => (
            <li key={project.name} className="card work-tile reveal">
              <div className="work-copy">
                <p className="eyebrow">{project.client}</p>
                <h3 className="headline-m">{project.name}</h3>
                <p className="work-text">{project.description}</p>
                {WITH_SHOT.has(project.name) && <p className="work-impact">{project.impact}</p>}
                <button type="button" className="link" onClick={() => openCase(project)}>
                  View case study <span aria-hidden="true">›</span>
                </button>
              </div>
              {project.image && WITH_SHOT.has(project.name) ? (
                <div className="browser work-shot">
                  <div className="browser-bar">
                    <i />
                    <i />
                    <i />
                  </div>
                  <img src={project.image} alt="" width={1280} height={800} loading="lazy" />
                </div>
              ) : (
                <div className="work-metric" aria-hidden="true">
                  <p className="work-metric-value">{METRICS[project.name]?.value ?? project.impact}</p>
                  <p className="work-metric-label">{METRICS[project.name]?.label}</p>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </section>
  );
};

export default Work;
