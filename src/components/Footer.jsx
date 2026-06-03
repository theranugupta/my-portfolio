import { profile } from "../data/portfolio";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__row">
        <div className="footer__left">
          <span className="footer__brand">{"</>"} {profile.name}</span>
          <p className="footer__small">
            Crafted with React · {new Date().getFullYear()}
          </p>
        </div>
        <div className="footer__links">
          <a href={profile.socials.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </div>
      </div>
    </footer>
  );
}
