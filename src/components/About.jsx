import { skills } from "../data/portfolio";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <span className="section-eyebrow">About</span>
        <h2 className="section-title">
          Building <span className="gradient-text">scalable frontends</span>{" "}
          that ship.
        </h2>
        <p className="section-subtitle">
          A snapshot of the tools I reach for daily, grouped by where they fit
          in the stack.
        </p>

        <div className="about__grid">
          {skills.map((group) => (
            <div key={group.category} className="card about__card">
              <h3 className="about__card-title">{group.category}</h3>
              <div className="about__tags">
                {group.items.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
