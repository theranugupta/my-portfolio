# Ranu Gupta — Portfolio

A single-page personal portfolio for **Ranu Gupta**, Senior Front-end Developer, built with **React + Vite**. The site presents an about/skills snapshot, work experience timeline, selected projects, education, achievements, downloadable resume, and contact details — all driven from a single data file.

Live sections: Hero → About → Experience → Projects → Education → Achievements → Interests → Resume → Contact.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Library | **React 18.3** (function components, JSX) |
| Build / Dev Server | **Vite 5.4** (`@vitejs/plugin-react`, HMR, Fast Refresh) |
| Language | **JavaScript (ES6+)**, JSX |
| Styling | **Plain CSS** with **CSS Variables** (design tokens in [src/index.css](src/index.css)) — per-component CSS modules-by-convention (`Component.css`) |
| Linting | **ESLint 9** (flat config) — `@eslint/js`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` |
| Module System | Native **ES Modules** (`"type": "module"`) |
| Asset Pipeline | Vite static assets (PDF resume in [public/](public/)) |

No state library, no router, no UI framework — the site is intentionally lean.

---

## Main React Hooks Used

Most components are pure presentational (props/data only). Hooks appear where the UI is interactive:

| Hook | Where | Why |
| --- | --- | --- |
| `useState` | [src/components/Navbar.jsx](src/components/Navbar.jsx) | Tracks `scrolled` (toggles glassmorphic nav background past 30px scroll) and `open` (mobile menu drawer open/closed). |
| `useEffect` | [src/components/Navbar.jsx](src/components/Navbar.jsx) | Subscribes a `scroll` listener to `window` on mount; returns a cleanup function that removes the listener on unmount to avoid leaks. |

> The rest of the app — `Hero`, `About`, `Experience`, `Projects`, `Education`, `Achievements`, `Interests`, `Resume`, `Contact`, `Footer` — consumes data from [src/data/portfolio.js](src/data/portfolio.js) and renders it; no local state is needed.

---

## Project Structure

```
portfolio/
├── public/                  # Static assets (resume PDF, favicon)
├── src/
│   ├── App.jsx              # Composes all sections
│   ├── main.jsx             # React entry, mounts <App /> into #root
│   ├── index.css            # Global tokens (CSS variables), reset, .btn/.card/.tag
│   ├── assets/              # Bundled images / svgs
│   ├── data/
│   │   └── portfolio.js     # Single source of truth: profile, skills, experience, projects, ...
│   └── components/
│       ├── Navbar.jsx + .css     # useState + useEffect (scroll + mobile menu)
│       ├── Hero.jsx + .css
│       ├── About.jsx + .css
│       ├── Experience.jsx + .css
│       ├── Projects.jsx + .css
│       ├── Education.jsx + .css
│       ├── Achievements.jsx + .css
│       ├── Interests.jsx + .css
│       ├── Resume.jsx + .css
│       ├── Contact.jsx + .css
│       └── Footer.jsx + .css
├── index.html
├── vite.config.js
├── eslint.config.js
└── package.json
```

---

## Design System

Design tokens live as CSS custom properties on `:root` in [src/index.css](src/index.css). The palette is a **warm sunset — terracotta orange into deep red on a peachy off-white**:

| Token | Value | Role |
| --- | --- | --- |
| `--bg` | `#fbf6f2` | Page background (off-white, peach undertone) |
| `--accent` | `#e07856` | Primary terracotta-orange |
| `--accent-strong` | `#c1493a` | Deep red (links, headings, eyebrows, gradient end) |
| `--accent-2` | `#f0a085` | Soft peach (gradient pair) |
| `--accent-soft` | `#fdeee5` | Tag / chip background |
| `--text` | `#2a1a14` | Body text |
| `--text-muted` | `#6b5147` | Secondary text |

The primary visual gradient (`.btn-primary`, `.gradient-text`) runs `linear-gradient(135deg, --accent, --accent-strong)` — i.e. **orange → deep red** for a calm sunset feel.

Reusable utility classes: `.container`, `.section`, `.section-eyebrow`, `.section-title`, `.gradient-text`, `.card`, `.btn` / `.btn-primary` / `.btn-ghost`, `.tag`.

---

## Getting Started

```bash
# 1. Install
npm install

# 2. Run the dev server (http://localhost:5173)
npm run dev

# 3. Production build (output: dist/)
npm run build

# 4. Preview the production build
npm run preview

# 5. Lint
npm run lint
```

---

## Editing Content

All copy (name, title, skills, jobs, projects, achievements, nav links) is in **one place**: [src/data/portfolio.js](src/data/portfolio.js). Update that file and every section re-renders accordingly — no component edits required for content changes.

To swap the resume PDF, drop a new file into [public/](public/) and update `profile.resume` in `portfolio.js`.

---

## Author

**Ranu Gupta** — Senior Front-end Developer
[LinkedIn](https://www.linkedin.com/in/ranu-gupta/) · [GitHub](https://github.com/theranugupta) · the.ranu.gupta@gmail.com
