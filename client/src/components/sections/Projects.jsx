export default function Projects({ data }) {
  return (
    <section id="projects" className="projects section">
      <style>{css}</style>
      <div className="container">
        <header className="projects__head">
          <div>
            <p className="eyebrow">{data.eyebrow}</p>
            <h2 className="section-title">{data.heading}</h2>
          </div>
          <p className="section-intro">{data.intro}</p>
        </header>

        <div className="projects__grid">
          {data.projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <span className="project-card__index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{project.title}</h3>
              <p className="project-card__summary">{project.summary}</p>

              <dl className="project-card__meta">
                <div>
                  <dt>{data.labels.problem}</dt>
                  <dd>{project.problem}</dd>
                </div>
                <div>
                  <dt>{data.labels.role}</dt>
                  <dd>{project.role}</dd>
                </div>
                <div>
                  <dt>{data.labels.impact}</dt>
                  <dd>{project.impact}</dd>
                </div>
              </dl>

              <div className="project-card__tech" aria-label={data.labels.tech}>
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-card__links">
                {project.links.github && (
                  <a
                    className="project-link"
                    href={project.links.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {data.labels.github}
                    <span aria-hidden="true"> ↗</span>
                  </a>
                )}
                {project.links.live && (
                  <a
                    className="project-link"
                    href={project.links.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {data.labels.live}
                    <span aria-hidden="true"> ↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const css = `
.projects {
  background: color-mix(in srgb, var(--bg) 90%, var(--text));
  border-bottom: 1px solid color-mix(in srgb, var(--text) 22%, transparent);
}

.projects__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 28px;
}

.projects__head .section-intro {
  max-width: 44ch;
  margin: 0 0 4px;
}

.projects__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  margin-top: 52px;
}

.project-card {
  display: flex;
  flex-direction: column;
  padding: 30px;
  border: 2px solid var(--text);
  border-radius: 18px;
  background: color-mix(in srgb, var(--bg) 86%, var(--text));
  box-shadow: 8px 8px 0 var(--text);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.project-card:hover {
  transform: translate(-3px, -3px);
  box-shadow: 11px 11px 0 var(--text);
}

.project-card:last-child:nth-child(odd) {
  grid-column: 1 / -1;
}

.project-card__index {
  color: var(--text);
  font-family: Georgia, "Times New Roman", serif;
  font-size: 2.35rem;
  line-height: 1;
  text-decoration: underline;
  text-decoration-color: var(--accent);
  text-decoration-thickness: 4px;
  text-underline-offset: 5px;
}

.project-card h3 {
  margin-top: 10px;
  font-size: clamp(1.65rem, 2.6vw, 2.15rem);
}

.project-card__summary {
  margin-top: 10px;
  color: color-mix(in srgb, var(--text) 84%, var(--bg));
  font-size: 1rem;
}

.project-card__meta {
  display: grid;
  gap: 14px;
  margin: 26px 0 0;
}

.project-card__meta div {
  display: grid;
  grid-template-columns: 82px minmax(0, 1fr);
  gap: 12px;
  padding-top: 14px;
  border-top: 1px solid color-mix(in srgb, var(--text) 20%, transparent);
}

.project-card__meta dt {
  padding-top: 2px;
  color: color-mix(in srgb, var(--muted) 20%, var(--text));
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.project-card__meta dd {
  margin: 0;
  color: color-mix(in srgb, var(--text) 82%, var(--bg));
  font-size: 0.93rem;
}

.project-card__tech {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 24px;
}

.project-card__tech span {
  padding: 5px 10px;
  border: 1px solid color-mix(in srgb, var(--muted) 54%, var(--text));
  border-radius: 999px;
  background: color-mix(in srgb, var(--muted) 18%, var(--bg));
  font-size: 0.74rem;
  font-weight: 600;
}

.project-card__links {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: auto;
  padding-top: 26px;
}

.project-link {
  font-size: 0.84rem;
  font-weight: 700;
  text-decoration: underline;
  text-decoration-color: var(--muted);
  text-underline-offset: 4px;
  transition: color 0.2s ease, text-decoration-color 0.2s ease;
}

.project-link:hover {
  color: var(--accent);
  text-decoration-color: var(--accent);
}

/* The third card becomes a wide, horizontal card on desktop. */
.project-card:last-child:nth-child(odd) .project-card__meta {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.project-card:last-child:nth-child(odd) .project-card__meta div {
  grid-template-columns: 1fr;
  gap: 4px;
}

@media (max-width: 820px) {
  .projects__head {
    align-items: flex-start;
  }

  .projects__grid {
    grid-template-columns: 1fr;
    margin-top: 40px;
  }

  .project-card:last-child:nth-child(odd) {
    grid-column: auto;
  }

  .project-card:last-child:nth-child(odd) .project-card__meta {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .project-card:last-child:nth-child(odd) .project-card__meta div {
    grid-template-columns: 82px minmax(0, 1fr);
    gap: 12px;
  }
}

@media (max-width: 480px) {
  .project-card {
    padding: 24px;
    box-shadow: 6px 6px 0 var(--text);
  }

  .project-card__meta div,
  .project-card:last-child:nth-child(odd) .project-card__meta div {
    grid-template-columns: 1fr;
    gap: 3px;
  }
}
`

