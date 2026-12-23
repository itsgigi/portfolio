import { useEffect, useRef } from "react";
import type { Chapter } from "../utils/types";
import { prefersReducedMotion } from "./motion";

/** A template preview: the cover until it scrolls into view, then a silent loop. */
const Clip = ({
  poster,
  video,
  name,
}: {
  poster: string;
  video: string;
  name: string;
}) => {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={video}
      poster={poster}
      aria-label={`${name}, preview`}
      width={960}
      height={720}
      muted
      loop
      playsInline
      preload="none"
    />
  );
};

/** The long version of a project, in chapters with an index on top. */
export const ProjectStory = ({ chapters }: { chapters: Chapter[] }) => {
  const root = useRef<HTMLElement>(null);
  const goTo = (i: number) =>
    root.current?.querySelectorAll(".g-chapter")[i]?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });

  return (
    <section ref={root} className="g-story g-pdp-rise">
      <nav className="g-story-index" aria-label="Chapters">
        {chapters.map((c, i) => (
          <button key={c.tag} type="button" onClick={() => goTo(i)}>
            {c.tag}
          </button>
        ))}
      </nav>

      {chapters.map((c) => (
        <section key={c.tag} className="g-chapter">
          <div className="g-chapter-head">
            <div>
              <span className="g-chapter-tag">{c.tag}</span>
              <h3>{c.title}</h3>
            </div>
            <div className="g-chapter-text">
              {c.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>

          {c.image && (
            <img
              className="g-chapter-shot"
              src={c.image.src}
              alt={c.image.alt}
              width={1372}
              height={857}
              loading="lazy"
            />
          )}

          {c.gallery && (
            <ul className="g-shelf">
              {c.gallery.map((g) => (
                <li key={g.name} className={g.video ? "is-wide" : undefined}>
                  {g.video ? (
                    <Clip poster={g.poster} video={g.video} name={g.name} />
                  ) : (
                    <img
                      src={g.poster}
                      alt={`${g.name}, cover`}
                      width={800}
                      height={600}
                      loading="lazy"
                    />
                  )}
                  <strong>{g.name}</strong>
                  <span>{g.note}</span>
                </li>
              ))}
            </ul>
          )}

          {c.flow && (
            <ol className="g-flow">
              {c.flow.map((f) => (
                <li key={f}>
                  <span>{f}</span>
                </li>
              ))}
            </ol>
          )}

          {c.points && (
            <ul
              className={
                c.points.length === 4 ? "g-points is-pairs" : "g-points"
              }
            >
              {c.points.map((p) => (
                <li key={p.title}>
                  <h4>{p.title}</h4>
                  <p>{p.text}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </section>
  );
};
