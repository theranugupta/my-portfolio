import { education } from "../data/portfolio";
import "./Education.css";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <span className="section-eyebrow">Education</span>
        <h2 className="section-title">
          Foundations & <span className="gradient-text">learning</span>.
        </h2>

        <div className="education__grid">
          {education.map((ed) => (
            <div key={ed.degree} className="card education__card">
              <div className="education__icon" aria-hidden="true">
                🎓
              </div>
              <div>
                <h3 className="education__degree">{ed.degree}</h3>
                <p className="education__inst">
                  {ed.institution} · {ed.location}
                </p>
                <span className="education__period">{ed.period}</span>
                {ed.score && (
                  <div className="education__cgpa">
                    <div className="education__cgpa-head">
                      <span className="education__cgpa-label">
                        {ed.score.label}
                      </span>
                      <span className="education__cgpa-value">
                        {ed.score.display}
                      </span>
                    </div>
                    <div
                      className="education__cgpa-track"
                      role="meter"
                      aria-label={ed.score.label}
                      aria-valuenow={ed.score.value}
                      aria-valuemin={0}
                      aria-valuemax={ed.score.max}
                    >
                      <div
                        className="education__cgpa-fill"
                        style={{
                          width: `${(ed.score.value / ed.score.max) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
