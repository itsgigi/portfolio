import { useEffect, useRef } from "react";
import { track } from "@vercel/analytics";
import type { Project } from "../utils/types";

/** Splits "Problem: text" into a bold label and the text. */
const splitLabel = (bullet: string) => {
  const match = bullet.match(/^(Problem|What I did|Result):\s*(.*)$/);
  return match ? { label: match[1], text: match[2] } : { label: null, text: bullet };
};

const ProjectDialog = ({ project, onClose }: { project: Project | null; onClose: () => void }) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (project) ref.current?.showModal();
    else ref.current?.close();
  }, [project]);

  return (
    <dialog
      ref={ref}
      className="modal"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      {project && (
        <article className="modal-body">
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
            ×
          </button>
          {project.client && <p className="eyebrow">{project.client}</p>}
          <h3 className="headline-m">{project.name}</h3>
          {project.impact && <p className="modal-impact">{project.impact}</p>}
          <p className="modal-lede">{project.description}</p>
          {project.image && (
            <div className="browser modal-shot">
              <div className="browser-bar">
                <i />
                <i />
                <i />
              </div>
              <img src={project.image} alt="" width={1280} height={800} />
            </div>
          )}
          <dl className="modal-points">
            {project.bullets?.map((bullet) => {
              const { label, text } = splitLabel(bullet);
              return (
                <div key={bullet} className="modal-point">
                  {label && <dt>{label}</dt>}
                  <dd>{text}</dd>
                </div>
              );
            })}
          </dl>
          {project.stack && (
            <ul className="chips">
              {project.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          )}
          {project.url && (
            <a
              className="btn btn-blue"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("project_visit", { project: project.name })}
            >
              Visit site <span aria-hidden="true">↗</span>
            </a>
          )}
        </article>
      )}
    </dialog>
  );
};

export default ProjectDialog;
