import { projects } from "../data/portfolio";
import "./Projects.css";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <span className="section-eyebrow">Projects</span>
        <h2 className="section-title">
          Selected <span className="gradient-text">work</span>.
        </h2>
        <p className="section-subtitle">
          A few products I'm proud of — each one shipped to real users with
          measurable impact.
        </p>

        <div className="projects__grid">
          {projects.map((p, i) => (
            <article key={p.title} className="card project">
              <div className="project__head">
                {p.companyName &&
                  (p.companyUrl ? (
                    <a
                      className="project__company-name"
                      href={p.companyUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {p.companyName}
                    </a>
                  ) : (
                    <span className="project__company-name">
                      {p.companyName}
                    </span>
                  ))}
                <span className="project__index">0{i + 1}</span>
              </div>
              <h3 className="project__title">{p.title}</h3>
              {p.company && (
                <p className="project__company">{p.company}</p>
              )}
              <p className="project__desc">{p.description}</p>
              <div className="project__tags">
                {p.tech.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
