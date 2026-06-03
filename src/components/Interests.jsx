import { interests, githubProjects } from "../data/portfolio";
import "./Interests.css";

export default function Interests() {
  return (
    <section id="interests" className="section">
      <div className="container">
        <span className="section-eyebrow">My Interests</span>
        <h2 className="section-title">
          What I do <span className="gradient-text">off the keyboard</span>.
        </h2>
        <p className="section-subtitle">
          A peek beyond the code — the things that keep me curious, refreshed,
          and creatively fed.
        </p>

        <div className="interests__grid">
          {interests.map((it) => (
            <article key={it.title} className="card interests__card">
              <div className="interests__icon" aria-hidden="true">
                {it.icon}
              </div>
              <h3 className="interests__title">{it.title}</h3>
              <p className="interests__desc">{it.description}</p>
            </article>
          ))}
        </div>

        <div className="interests__github">
          <div className="interests__github-head">
            <h3 className="interests__sub">Building in public on GitHub</h3>
            <a
              className="interests__github-link"
              href="https://github.com/theranugupta"
              target="_blank"
              rel="noreferrer"
            >
              @theranugupta ↗
            </a>
          </div>
          <p className="interests__github-lead">
            Side projects and learning sandboxes — open source and live on
            GitHub.
          </p>

          <div className="interests__repos">
            {githubProjects.map((repo) => (
              <a
                key={repo.name}
                className="card interests__repo"
                href={repo.repoUrl}
                target="_blank"
                rel="noreferrer"
              >
                <div className="interests__repo-head">
                  <span className="interests__repo-mark" aria-hidden="true">
                    {"</>"}
                  </span>
                  <h4 className="interests__repo-name">{repo.name}</h4>
                  <span className="interests__repo-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <p className="interests__repo-desc">{repo.description}</p>
                <div className="interests__repo-tags">
                  {repo.tech.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
