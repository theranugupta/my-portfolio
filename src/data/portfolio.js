export const profile = {
  name: "Ranu Gupta",
  title: "Senior Frontend Developer",
  company: "Cigna",
  tagline: "React · Next.js · TypeScript · Redux · Tailwind",
  greeting: "Hello! 👋",
  about:
    "I'm a Senior Frontend Developer with 9 years of experience building scalable, performant web applications with React, Next.js, and TypeScript. I've shipped products across healthcare (Cigna), fintech (FIS Global), and digital media (Time Inc) — specializing in component architecture, server-side and static rendering for performance, design-system-driven UI, and REST API integration, while collaborating closely with Node.js backend teams to deliver enterprise-grade, accessible interfaces.",
  email: "the.ranu.gupta@gmail.com",
  phone: "+91-9901969903",
  location: "India",
  resume: "/Ranu_Gupta_React.pdf",
  resumeUpdated: "2nd June 2026",
  socials: {
    linkedin: "https://www.linkedin.com/in/ranu-gupta-551438159/",
    github: "https://github.com/theranugupta",
  },
};

export const skills = [
  {
    category: "Frameworks & Libraries",
    items: [
      "React",
      "Next.js (App & Pages Router)",
      "Redux",
      "Redux Toolkit",
      "React Router",
      "React Hook Form",
    ],
  },
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "SCSS"],
  },
  {
    category: "Styling & UI",
    items: ["Tailwind CSS", "Shadcn UI", "Material-UI", "Bootstrap"],
  },
  {
    category: "Rendering & Performance",
    items: [
      "SSR",
      "SSG",
      "ISR",
      "React Server Components",
      "Code Splitting",
      "Lazy Loading",
      "List Virtualization",
      "Memoization",
    ],
  },
  {
    category: "Data Visualization",
    items: ["D3.js", "Chart.js"],
  },
  {
    category: "APIs & Integration",
    items: ["REST APIs", "Payment Gateways", "Caching Strategies"],
  },
  {
    category: "Testing & Debugging",
    items: [
      "Jest",
      "Cypress",
      "React Testing Library",
      "React DevTools",
      "Chrome DevTools",
    ],
  },
  {
    category: "Build & CI/CD",
    items: ["Webpack", "GitHub Actions", "Jenkins", "Azure"],
  },
  {
    category: "Backend (working knowledge)",
    items: ["Node.js", "Express"],
  },
];

export const experience = [
  {
    role: "Senior Frontend Developer",
    company: "Cigna",
    stack: "React · Next.js · Node.js",
    period: "June 2025 – February 2026",
    location: "Remote",
    points: [
      "Built secure member login and registration workflows with React, React Router, Redux, and Node.js to support scalable, compliant onboarding.",
      "Contributed to Telehealth, Health & Well-Being, and Provider Search features, integrating React and Shadcn UI with Node.js services.",
      "Partnered with cross-functional teams to deliver enterprise-grade healthcare applications using React, Redux, and Tailwind CSS.",
    ],
  },
  {
    role: "Software Development Engineer II",
    company: "FIS Global",
    stack: "React · Next.js · Tailwind",
    period: "November 2018 – April 2025",
    location: "Bengaluru, India",
    points: [
      "Built scalable enterprise web applications with React, Next.js, and Tailwind CSS, improving maintainability and scalability.",
      "Reduced page load time by ~30% and increased user engagement by ~20% through React performance optimization — memoization, code splitting, and lazy loading.",
      "Designed efficient REST APIs with backend teams and improved UI responsiveness using React and Next.js (SSR and SSG).",
      "Integrated third-party APIs and payment gateways using React, Next.js, Shadcn UI, and Tailwind CSS.",
    ],
  },
  {
    role: "Software Development Engineer I",
    company: "Time Inc",
    stack: "Angular",
    period: "March 2017 – October 2018",
    location: "Bengaluru, India",
    points: [
      "Delivered responsive Angular applications, enhancing user interaction by 25%.",
      "Built 12+ reusable UI components, decreasing development time by 30%.",
      "Worked closely with designers to implement pixel-perfect UI/UX.",
    ],
  },
];

export const projects = [
  {
    title: "Cigna HealthCare Internal Member Portal",
    companyName: "Cigna",
    companyUrl: "https://www.cigna.com",
    company: "Cigna · React, Next.js, TypeScript",
    description:
      "Led frontend development of an internal member portal consolidating Telehealth, Health & Well-Being, and Provider Search into a single React and Next.js app. Defined the component architecture and a shared, accessible (WCAG 2.1) design-system library with TypeScript and Shadcn UI, adopted across feature teams. Built secure, role-based dashboards with Redux Toolkit and Next.js SSR, and integrated Node.js REST services for eligibility, claims, and appointment data with caching strategies.",
    tech: [
      "React",
      "Next.js",
      "TypeScript",
      "Redux Toolkit",
      "Shadcn UI",
      "SSR",
      "WCAG 2.1",
      "Node.js",
    ],
  },
  {
    title: "Digital Banking & KYC Verification",
    companyName: "FIS Global",
    companyUrl: "https://www.fisglobal.com",
    company: "FIS · React, Next.js, Node.js",
    description:
      "Integrated OCR-based document scanning with Google Vision API and Tesseract.js, reducing manual KYC verification time by ~70%. Built forms with React Hook Form and custom validators, cutting submission errors by ~40%, and improved page load times by ~35% through lazy loading, route guards, and Redux Toolkit state management.",
    tech: [
      "React",
      "Next.js",
      "Node.js",
      "React Hook Form",
      "Redux Toolkit",
      "Google Vision API",
      "Tesseract.js",
    ],
  },
  {
    title: "Transaction Monitoring Dashboard",
    companyName: "FIS Global",
    companyUrl: "https://www.fisglobal.com",
    company: "FIS · React, Next.js",
    description:
      "Built a real-time monitoring dashboard for 50+ banks, cutting fraud detection time by 35%. Used Chart.js and D3.js to analyze 1M+ transactions daily — spotting anomalies 50% faster — and refined API caching to reduce load time below 200ms.",
    tech: ["React", "Next.js", "Chart.js", "D3.js", "API Optimization"],
  },
  {
    title: "Time & Travel Magazine Website",
    companyName: "Time Inc",
    companyUrl: "https://time.com",
    company: "Time Inc",
    description:
      "Built a feature-rich magazine website with Angular and Material UI, increasing engagement by 30%. Optimized article rendering and lazy loading to lower page load time by 50%.",
    tech: ["Angular", "Material UI", "Lazy Loading", "Responsive Design"],
  },
];

export const education = [
  {
    degree: "Bachelor of Engineering, Electronics & Communications",
    institution: "RGPV University",
    location: "Gwalior",
    period: "August 2012 – May 2016",
    score: { label: "CGPA", value: 7.87, max: 10, display: "7.87 / 10" },
  },
  {
    degree: "Senior Secondary (Class XII), Science",
    institution: "J.L.N. College, Dehri-on-Sone",
    location: "Rohtas · BSEB Patna",
    period: "2012",
    score: {
      label: "Aggregate",
      value: 340,
      max: 500,
      display: "68% · 1st Division",
    },
  },
  {
    degree: "Secondary (Class X)",
    institution: "Indira Gandhi Balika High School",
    location: "Hazaribagh · JAC Ranchi",
    period: "2010",
    score: { label: "Percentage", value: 426, max: 500, display: "85.2%" },
  },
];

export const interests = [
  {
    icon: "📚",
    title: "Reading",
    description:
      "Tech essays, system-design write-ups, and the occasional sci-fi novel — anything that sharpens how I think about building software.",
  },
  {
    icon: "🎨",
    title: "UI / Design",
    description:
      "Studying interaction patterns, typography, and motion. I keep a running collection of clean, minimal product UIs for inspiration.",
  },
  {
    icon: "🌐",
    title: "Website Development",
    description:
      "Building side projects and small sites for fun — experimenting with new frameworks, layouts, and animations to keep my frontend skills sharp.",
  },
  {
    icon: "🎧",
    title: "Music & Podcasts",
    description:
      "Lo-fi while coding, indie playlists otherwise. Long-form podcasts on engineering, product, and the craft of building.",
  },
  {
    icon: "🧑‍🏫",
    title: "Mentoring",
    description:
      "Helping junior devs unblock themselves, review PRs thoughtfully, and grow into confident engineers.",
  },
  {
    icon: "✍️",
    title: "Tech Blogging",
    description:
      "Writing about frontend craft, performance, and Angular/React patterns on LinkedIn, Medium, and freeCodeCamp — turning what I learn into posts that help other devs.",
  },
];

export const githubProjects = [
  {
    name: "shopzone",
    description:
      "Angular 19 e-commerce SPA with NgRx state, Chart.js + D3.js analytics, View Transitions API, deferred loading, and a CSS 3D dimensions visualizer. A playground for modern Angular APIs and production-ready patterns.",
    tech: ["Angular 19", "TypeScript", "NgRx", "Chart.js", "D3.js"],
    repoUrl: "https://github.com/theranugupta/shopzone",
  },
  {
    name: "AngularProject",
    description:
      "Angular learning sandbox — components, services, routing, and forms practice. The scratchpad I use to try new Angular features in isolation before bringing them into bigger codebases.",
    tech: ["Angular", "TypeScript"],
    repoUrl: "https://github.com/theranugupta/AngularProject",
  },
  {
    name: "theranugupta.github.io",
    description:
      "Personal site & portfolio source — Astro + Tailwind, statically generated. Showcases experience, education, and projects with a focus on fast loads and clean component composition.",
    tech: ["Astro", "Tailwind CSS", "TypeScript"],
    repoUrl: "https://github.com/theranugupta/theranugupta.github.io",
  },
];

export const achievements = {
  metrics: [
    { value: "9", label: "Years of Experience" },
    { value: "30%", label: "Avg. Load Time Reduction" },
    { value: "50+", label: "Banks Served" },
    { value: "1M+", label: "Daily Transactions Analyzed" },
  ],
  awards: [
    {
      title: "Excellence in Front-End Architecture",
      description:
        "Awarded for exceptional contributions to front-end architecture across enterprise products.",
    },
    {
      title: "Web Performance Optimization",
      description:
        "Recognized for optimizing web performance and reducing load time by 30%.",
    },
  ],
  competencies: [
    "Cross-browser debugging & compatibility",
    "Strong communication & team collaboration",
    "Agile & Scrum methodologies",
    "Mentorship & knowledge sharing",
    "Scalable front-end architecture",
    "Performance optimization",
  ],
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Achievements", href: "#achievements" },
  { label: "Interests", href: "#interests" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];
