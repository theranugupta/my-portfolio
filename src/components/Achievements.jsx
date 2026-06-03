import { achievements } from "../data/portfolio";
import "./Achievements.css";

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <span className="section-eyebrow">Achievements</span>
        <h2 className="section-title">
          Impact, awards &{" "}
          <span className="gradient-text">core competencies</span>.
        </h2>

        <div className="ach__metrics">
          {achievements.metrics.map((m) => (
            <div key={m.label} className="ach__metric card">
              <div className="ach__metric-value gradient-text">{m.value}</div>
              <div className="ach__metric-label">{m.label}</div>
            </div>
          ))}
        </div>

        <div className="ach__split">
          <div>
            <h3 className="ach__sub">Awards & Recognition</h3>
            <div className="ach__awards">
              {achievements.awards.map((a) => (
                <div key={a.title} className="card ach__award">
                  <div className="ach__award-icon" aria-hidden="true">🏆</div>
                  <div>
                    <h4 className="ach__award-title">{a.title}</h4>
                    <p className="ach__award-desc">{a.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="ach__sub">Core Competencies</h3>
            <div className="ach__comp card">
              {achievements.competencies.map((c) => (
                <div key={c} className="ach__comp-item">
                  <span className="ach__comp-mark" aria-hidden="true">
                    ✓
                  </span>
                  {c}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
