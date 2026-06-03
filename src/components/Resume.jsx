import { profile } from "../data/portfolio";
import "./Resume.css";

export default function Resume() {
  return (
    <section id="resume" className="section">
      <div className="container">
        <span className="section-eyebrow">Resume</span>
        <h2 className="section-title">
          Grab the <span className="gradient-text">full version</span>.
        </h2>
        <p className="section-subtitle">
          The complete resume with detailed experience, projects, and skills —
          ready for download.
        </p>

        <div className="resume card">
          <div className="resume__icon" aria-hidden="true">
            📄
          </div>

          <div className="resume__body">
            <h3 className="resume__title">Ranu Gupta — Front-end Resume</h3>
            <p className="resume__meta">
              PDF · Last updated {profile.resumeUpdated}
            </p>
            <ul className="resume__highlights">
              <li>9 years of frontend engineering experience</li>
              <li>React, Next.js, TypeScript, Redux, Tailwind, Shadcn UI</li>
              <li>Cigna · FIS Global · Time Inc</li>
            </ul>
          </div>

          <div className="resume__actions">
            <a
              href={profile.resume}
              download
              className="btn btn-primary"
            >
              <span aria-hidden="true">⬇</span> Download Resume
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              View in browser
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
