import { useState } from "react";
import { profile } from "../data/portfolio";
import "./Contact.css";

const contactItems = [
  {
    key: "email",
    icon: "✉️",
    label: "Email",
    display: profile.email,
    href: `mailto:${profile.email}`,
    copy: profile.email,
  },
  {
    key: "phone",
    icon: "📱",
    label: "Phone",
    display: profile.phone,
    href: `tel:${profile.phone}`,
    copy: profile.phone,
  },
  {
    key: "linkedin",
    icon: "in",
    label: "LinkedIn",
    display: "/in/ranu-gupta",
    href: profile.socials.linkedin,
    external: true,
    copy: profile.socials.linkedin,
  },
  {
    key: "github",
    icon: "</>",
    label: "GitHub",
    display: "@theranugupta",
    href: profile.socials.github,
    external: true,
    copy: profile.socials.github,
  },
];

export default function Contact() {
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = async (item) => {
    try {
      await navigator.clipboard.writeText(item.copy);
      setCopiedKey(item.key);
      setTimeout(
        () => setCopiedKey((prev) => (prev === item.key ? null : prev)),
        1500
      );
    } catch {
      // Clipboard API unavailable (e.g. insecure context) — fail silently.
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact card">
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">
            Let's build something{" "}
            <span className="gradient-text">together</span>.
          </h2>
          <p className="section-subtitle contact__lead">
            Open to senior frontend roles, freelance engagements, and
            architecture consulting. The fastest way to reach me is email.
          </p>

          <div className="contact__grid">
            {contactItems.map((item) => (
              <div className="contact__item" key={item.key}>
                <a
                  className="contact__link"
                  href={item.href}
                  {...(item.external
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                >
                  <span className="contact__icon">{item.icon}</span>
                  <span className="contact__text">
                    <span className="contact__label">{item.label}</span>
                    <span className="contact__value">{item.display}</span>
                  </span>
                </a>
                <button
                  type="button"
                  className={`contact__copy ${
                    copiedKey === item.key ? "contact__copy--copied" : ""
                  }`}
                  aria-label={
                    copiedKey === item.key
                      ? `${item.label} copied`
                      : `Copy ${item.label}`
                  }
                  title={`Copy ${item.label}`}
                  onClick={() => handleCopy(item)}
                >
                  {copiedKey === item.key ? "✓" : "⧉"}
                </button>
              </div>
            ))}
          </div>

          <div className="contact__cta">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              Say Hello
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
