import { profile } from "../data/portfolio";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__row">
        <div className="hero__content">
          <span className="hero__greeting">{profile.greeting}</span>
          <h1 className="hero__title">
            I'm <span className="gradient-text">{profile.name}</span>,
            <br />
            {profile.title}
            <br />
            <span className="hero__title-muted">@ {profile.company}</span>
          </h1>
          <p className="hero__tagline">{profile.tagline}</p>
          <p className="hero__about">{profile.about}</p>
          <div className="hero__cta">
            <a href="#projects" className="btn btn-primary">
              View My Work
            </a>
            <a
              href={profile.resume}
              download
              className="btn btn-ghost"
            >
              <span aria-hidden="true">⬇</span> Download Resume
            </a>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__code">
            <div className="hero__code-bar">
              <span />
              <span />
              <span />
              <span className="hero__code-file">ranu.profile.ts</span>
            </div>
            <pre>
{`const developer = {
  name: 'Ranu Gupta',
  role: 'Senior Front-end Dev',
  stack: [
    'React', 'Redux',
    'TypeScript', 'Next.js'
  ],
  yearsOfExperience: 9,
  loves: ['clean code', 'a11y'],
  shipping: true,
};`}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
