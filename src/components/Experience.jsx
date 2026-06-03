import { experience } from "../data/portfolio";
import "./Experience.css";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <span className="section-eyebrow">Experience</span>
        <h2 className="section-title">
          Where I've <span className="gradient-text">shipped</span>.
        </h2>
        <p className="section-subtitle">
          9 years across healthcare, fintech, and digital media — owning
          component architecture, performance, and design systems.
        </p>

        <div className="timeline">
          {experience.map((job) => (
            <article
              key={`${job.company}-${job.period}`}
              className="timeline__item card"
            >
              <div className="timeline__dot" aria-hidden="true" />
              <div className="timeline__head">
                <h3 className="timeline__role">{job.role}</h3>
                <span className="timeline__company">@ {job.company}</span>
                {job.stack && (
                  <span className="timeline__stack">{job.stack}</span>
                )}
              </div>
              <span className="timeline__period">
                {job.period}
                {job.location ? ` · ${job.location}` : ""}
              </span>
              <ul className="timeline__points">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
