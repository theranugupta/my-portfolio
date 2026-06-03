# Project Notes — Portfolio

Companion document to [README.md](README.md). Deeper notes on architecture, conventions, and the design system.

---

## 1. Goal

Single-page portfolio for **Ranu Gupta** (Senior Front-end Developer, 8+ yrs). Built to be:

- **Fast** — Vite + small dependency footprint (only `react` and `react-dom` in production).
- **Warm** — terracotta-orange → deep-red sunset palette on peachy off-white; one continuous gradient drives every primary call-to-action.
- **Content-driven** — every section reads from one data file, so editing the resume content never requires touching a component.

---

## 2. Architecture at a Glance

```
main.jsx → <App />
            ├── <Navbar />        ← only stateful component
            ├── <Hero />
            ├── <About />         ← reads `skills`
            ├── <Experience />    ← reads `experience`
            ├── <Projects />      ← reads `projects`
            ├── <Education />     ← reads `education`
            ├── <Achievements />  ← reads `achievements`
            ├── <Interests />     ← reads `interests`
            ├── <Resume />        ← reads `profile`
            ├── <Contact />       ← reads `profile`
            └── <Footer />        ← reads `profile`
```

All section components are **pure**: they import a slice from [src/data/portfolio.js](src/data/portfolio.js) and render JSX. No props, no context, no Redux, no router.

---

## 3. React Hooks Used

| Hook | Component | Purpose |
| --- | --- | --- |
| `useState` | [Navbar.jsx](src/components/Navbar.jsx) | `scrolled` boolean — adds a translucent backdrop + shadow when the page is scrolled past 30 px. |
| `useState` | [Navbar.jsx](src/components/Navbar.jsx) | `open` boolean — controls the mobile hamburger drawer. |
| `useEffect` | [Navbar.jsx](src/components/Navbar.jsx) | Attaches a `scroll` listener on mount, returns a cleanup that removes it. Empty dependency array — listener is added once for the lifetime of the component. |

That's the full hook inventory. Adding more (e.g. `useMemo` for filtering projects, `useRef` for scroll-to-section, `useReducer` for a contact form) would be the natural extension points if the app grows.

---

## 4. Data Layer

[src/data/portfolio.js](src/data/portfolio.js) exports:

| Export | Shape | Consumed By |
| --- | --- | --- |
| `profile` | `{ name, title, company, tagline, greeting, about, email, phone, location, resume, resumeUpdated, socials: { linkedin, github } }` | Navbar, Hero, Resume, Contact, Footer |
| `skills` | `[{ category, items: [] }]` | About |
| `experience` | `[{ role, company, stack, period, location, points: [] }]` | Experience |
| `projects` | `[{ title, company, description, tech: [] }]` | Projects |
| `education` | `[{ degree, institution, location, period }]` | Education |
| `achievements` | `{ metrics: [{ value, label }], awards: [{ title, description }], competencies: [] }` | Achievements |
| `interests` | `[{ icon, title, description }]` | Interests |
| `githubProjects` | `[{ name, description, tech: [], repoUrl }]` | Interests (GitHub subsection) |
| `navLinks` | `[{ label, href }]` | Navbar |

Editing content is a one-file operation.

---

## 5. Styling Conventions

- **Global tokens** live in [src/index.css](src/index.css) as CSS custom properties under `:root`. Every color reference in the app routes through `--accent`, `--accent-strong`, `--text`, etc.
- **Each component owns its own CSS** file, side-by-side (`Hero.jsx` + `Hero.css`), imported at the top of the JSX file. Class names are namespaced with a block prefix (`.hero__title`, `.timeline__dot`) — BEM-lite, no CSS-in-JS, no Tailwind.
- **Utility classes** in `index.css`: `.container`, `.section`, `.card`, `.btn`, `.tag`, `.gradient-text`, `.section-eyebrow`, `.section-title`.
- **Responsive** via plain media queries inside each component CSS (typical breakpoints: 880px, 720px, 640px).

### Warm Sunset Palette

The palette runs **terracotta orange into deep red** on a peachy off-white. The same two accent stops (`--accent` → `--accent-strong`) drive `.gradient-text` headings, the primary button, and most decorative glows — giving the whole page one continuous orange→red shade.

```
--bg            #fbf6f2   peachy off-white
--accent-soft   #fdeee5   chip background
--accent-2      #f0a085   soft peach (gradient pair)
--accent        #e07856   primary terracotta-orange
--accent-strong #c1493a   deep red
--text-muted    #6b5147   body / secondary
--text          #2a1a14   headings
```

To re-theme the entire site, edit those seven tokens in [src/index.css](src/index.css) — every component picks up the change.

---

## 6. Build & Dev

- `npm run dev` — Vite dev server with HMR (default port 5173).
- `npm run build` — production build into [dist/](dist/) (already present from a prior build).
- `npm run preview` — serves the built `dist/` locally for sanity-check.
- `npm run lint` — runs ESLint flat config from [eslint.config.js](eslint.config.js).

### ESLint configuration

Flat config in [eslint.config.js](eslint.config.js) layers:

- `@eslint/js` recommended
- `eslint-plugin-react` recommended
- `eslint-plugin-react-hooks` rules (catches missing deps in `useEffect`)
- `eslint-plugin-react-refresh` (Vite Fast Refresh safety)

---

## 7. Extension Ideas

If this codebase grows, the cleanest next moves are:

- Section-level scroll-spy (highlight the active nav link) — `useEffect` + `IntersectionObserver`.
- A `prefers-reduced-motion` check (already a `useEffect`-shaped task).
- Dark mode — already easy: every color is a token, so a `[data-theme="dark"]` block in `index.css` covers it.
- Project filter by tech tag — `useState` for the filter, `useMemo` for the filtered list.

---

## 8. File Map

- Entry: [src/main.jsx](src/main.jsx)
- Composition root: [src/App.jsx](src/App.jsx)
- Tokens & utilities: [src/index.css](src/index.css)
- Content: [src/data/portfolio.js](src/data/portfolio.js)
- Components: [src/components/](src/components/)
- Static assets (resume PDF): [public/](public/)
- Build output: [dist/](dist/)
