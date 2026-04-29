export const personal = {
  name: "Samidha Powar",
  role: "Software Development Engineer",
  tagline: "I craft fast, beautiful interfaces that users love and developers respect.",
  location: "Mumbai, India",
  email: "samidhapowar08@gmail.com",
  github: "https://github.com/Samidha08",
  linkedin: "https://www.linkedin.com/in/samidhapowar",
  twitter: "https://twitter.com/samidha",
  bio: "Frontend Engineer with 3.5 years building high-scale, compliance-critical platforms using React.js, JavaScript, and TypeScript. Delivering systems that handle 1.6M+ daily transactions.",
};

export const skills = [
  { category: "Core", items: ["React.js", "React Native", "JavaScript (ES6+)", "TypeScript", "HTML5 / CSS3"] },
  { category: "State Management", items: ["Redux Toolkit", "React Query", "Context API"] },
  { category: "Frameworks & Routing", items: ["Next.js", "React Router", "Vite"] },
  { category: "Styling & UI", items: ["Tailwind CSS", "SCSS", "Bootstrap", "Material UI", "CSS Animations", "Figma"] },
  { category: "Testing & Database", items: ["Jest", "React Testing Library (RTL)", "MongoDB", "SQL"] },
  { category: "Tooling & Infra", items: ["Git", "GitHub Actions (CI/CD)", "Webpack", "Parcel", "ESLint"] },
  { category: "Performance & Optimization", items: ["Code Splitting", "Lazy Loading", "Bundle Optimization", "Core Web Vitals"] },
  { category: "APIs & Networking", items: ["REST APIs", "GraphQL", "WebSockets"] },
];

export const projects = [
  {
    id: 1,
    title: "DPDP Consent Management Platform",
    description: "Built and scaled a DPDP-compliant Consent Management System enabling enterprises to validate, store, revoke, and audit user consent before any personal data access — in compliance with India's DPDP Act 2023.",
    tech: ["React.js", "TypeScript", "Redux Toolkit", "Jest", "REST APIs"],
    metrics: ["1.6M+ daily transactions", "500+ enterprise admins", "WCAG 2.1 AA"],
    url: "https://jcms-st.jiolabs.com/",
    featured: true,
    gradient: "from-violet-500 to-cyan-500",
  },
  {
    id: 2,
    title: "Jio Digital Locker",
    description: "Developed and maintained the Jio Digital Locker web and React Native mobile apps enabling users to securely access government-issued documents. Integrated with DigiLocker APIs inside Jio's ecosystem.",
    tech: ["React.js", "React Native", "DigiLocker APIs", "SSR", "Lazy Loading"],
    metrics: ["99.9% uptime", "~15% faster page load", "3+ portals"],
    url: null,
    featured: true,
    gradient: "from-blue-500 to-purple-500",
  },
  {
    id: 3,
    title: "DPDPA PII Scanner",
    description: "Full-stack tool that connects to your database, scans for Personally Identifiable Information under India's DPDPA, and visualises the results as an interactive graph. Features real-time SSE streaming, two-pass detection (column patterns + regex on values), and 3 graph layouts powered by Cytoscape.js.",
    tech: ["React.js", "Node.js", "Cytoscape.js", "SSE", "MongoDB", "PostgreSQL", "MySQL", "SQLite"],
    metrics: ["4 database types", "8 DPDPA PII categories", "Live streaming scan"],
    url: "https://pii-scanner-two.vercel.app/",
    featured: false,
    gradient: "from-orange-500 to-pink-500",
  },
  {
    id: 4,
    title: "ShoppersLoop",
    description: "Voice-controlled e-commerce web app built as a final year project — navigate, search, and shop entirely hands-free using voice commands. Designed for accessibility and a seamless shopping experience without touching a screen.",
    tech: ["React.js", "Web Speech API", "Node.js", "MongoDB"],
    metrics: ["🥇 1st place — Final Year", "Full voice navigation", "End-to-end e-commerce"],
    url: "https://shoppersloop.onrender.com/",
    featured: false,
    gradient: "from-emerald-500 to-teal-500",
  },
];

export const experience = [
  {
    id: 1,
    company: "Jio Platforms Ltd.",
    role: "Software Developer — Consent Management Platform",
    period: "June 2024 — Present",
    description: "Building and scaling a DPDP-compliant Consent Management System for enterprise clients. The platform handles real-time consent verification for 1.6M+ daily transactions, with clients including Meta and RLS.",
    highlights: [
      "Designed real-time consent verification workflows and frontend state management using Redux Toolkit to block data requests when consent is missing, expired, or withdrawn",
      "Developed enterprise dashboards for 500+ admins to manage consent lifecycles, compliance reporting, and audit trails with ARIA roles and WCAG 2.1 AA compliance",
      "Optimized UI and API interactions to handle 1.6M+ daily consent transactions using caching, asset optimizations, and component-level rendering for low-latency performance",
      "Built typed API service layers in TypeScript and wrote integration tests using Jest to validate request/response contracts independently of backend availability",
    ],
    tech: ["React.js", "TypeScript", "Redux Toolkit", "Jest", "REST APIs", "WCAG 2.1"],
  },
  {
    id: 2,
    company: "Jio Platforms Ltd.",
    role: "Software Developer — Jio Digital Locker",
    period: "May 2023 — June 2024",
    description: "Developed and maintained the Jio Digital Locker web and React Native mobile apps enabling users to securely access government-issued documents like IDs, licenses, insurance, and policy documents.",
    highlights: [
      "Integrated with DigiLocker APIs to fetch and display verified user documents inside Jio's ecosystem",
      "Improved performance and stability across 3+ portals, achieving 99.9% uptime and ~15% faster page load times through SSR and lazy loading",
      "Optimized component architecture across multiple portals for consistent performance and reliability",
    ],
    tech: ["React.js", "React Native", "DigiLocker APIs", "SSR", "Lazy Loading"],
  },
  {
    id: 3,
    company: "Jio Platforms Ltd.",
    role: "Software Developer — Notification Service Engine",
    period: "Sept 2022 — April 2023",
    description: "Built a React-based Admin Dashboard using Chart.js for managing notification services and analytics, enabling real-time operational insights for internal teams.",
    highlights: [
      "Improved dashboard performance by ~40% through component refactoring, memoization, tree-shaking, and code-splitting — reducing render time by ~300ms and bundle size by ~200kb",
      "Integrated MongoDB (NoSQL) and SQL data sources to efficiently fetch, aggregate, and display large datasets",
      "Introduced React Context API for lightweight local state management across the dashboard",
    ],
    tech: ["React.js", "Chart.js", "MongoDB", "SQL", "Context API", "Webpack"],
  },
];

export const terminalCommands = {
  help: `samidha_portfolio v2.0 — terminal interface
─────────────────────────────────────────────
  whoami              display identity
  ls                  list sections
  cat about.txt       read bio
  cat experience.txt  work history
  cat projects.txt    project list
  cat skills.txt      tech stack
  cat contact.txt     contact info
  git log             career as git history
  git diff            what makes me different
  npm run hire        best decision you'll make
  goto <section>      navigate: about | skills | projects | experience | contact
  date                current date/time
  uname -a            system info
  ping samidha        check availability
  history             command history
  clear               clear terminal
  exit                close terminal
─────────────────────────────────────────────`,

  whoami: `samidha powar
─────────────────────────────────────────
role     : Software Development Engineer
company  : Jio Platforms Ltd.
focus    : React · TypeScript · Performance
location : Mumbai, India
status   : open to interesting problems
uptime   : 3.5+ years, 0 prod fires (that I caused)
─────────────────────────────────────────`,

  ls: `drwxr-xr-x  about/
drwxr-xr-x  skills/
drwxr-xr-x  projects/
drwxr-xr-x  experience/
drwxr-xr-x  contact/
-rw-r--r--  resume.pdf
-rw-r--r--  README.md`,

  'cat about.txt': `# Samidha Powar — Software Development Engineer
───────────────────────────────────────────────
Frontend Engineer with 3.5 years of experience
building high-scale, compliance-critical platforms.

Currently at Jio Platforms Ltd., building systems
that handle 1.6M+ daily consent transactions.

Shortlisted by MeitY & NeGD for the
Code for Consent – DPDP Innovation Challenge.

Obsessions:
  → Performance that actually ships to prod
  → TypeScript types that aren't just 'any'
  → Dashboards that make data feel human
  → Accessibility as a default, not a checklist

Currently: somewhere in Mumbai, shipping code ☕
───────────────────────────────────────────────`,

  'cat experience.txt': `# work history
───────────────────────────────────────────────
[present]  Software Developer @ Jio Platforms Ltd.
           Sept 2022 – Present

  [June 2024 → now]
  Consent Management Platform
  → DPDP-compliant system for 1.6M+ daily transactions
  → Redux Toolkit · TypeScript · Jest
  → Clients: Meta, RLS

  [May 2023 → June 2024]
  Jio Digital Locker
  → Web + React Native app for govt document access
  → DigiLocker API integration · SSR · 99.9% uptime

  [Sept 2022 → April 2023]
  Notification Service Engine
  → React dashboard w/ Chart.js
  → 40% perf improvement · 300ms render reduction
───────────────────────────────────────────────`,

  'cat projects.txt': `# projects
───────────────────────────────────────────────
[1] DPDP Consent Management Platform
    Real-time consent verification for enterprises
    → React · TypeScript · Redux Toolkit · Jest
    → 1.6M+ daily transactions · WCAG 2.1 AA

[2] Jio Digital Locker
    Govt-document access via web + React Native
    → DigiLocker APIs · SSR · 99.9% uptime
    → ~15% faster page load

[3] Notification Service Engine
    React admin dashboard with Chart.js analytics
    → ~40% perf boost · 200kb bundle reduction
───────────────────────────────────────────────`,

  'cat skills.txt': `# tech stack
───────────────────────────────────────────────
core       React.js · JavaScript (ES6+) · TypeScript
state      Redux Toolkit · React Query · Context API
styling    Tailwind CSS · Material UI · SCSS · Bootstrap
mobile     React Native · Next.js
perf       Core Web Vitals · Code Splitting · Memoization
testing    Jest · React Testing Library
tooling    Git · GitHub Actions · Vite · Webpack
database   MongoDB · SQL
apis       REST APIs · DigiLocker APIs
───────────────────────────────────────────────
proficiency: ████████████████████ 100% caffeinated`,

  'cat contact.txt': `# contact
───────────────────────────────────────────────
email    → samidhapowar08@gmail.com
github   → github.com/Samidha08
linkedin → linkedin.com/in/samidhapowar
location → Mumbai, India

response time: usually < 24h
preferred:     email or LinkedIn DM
───────────────────────────────────────────────`,

  'git log': `# git log --career --oneline --graph
───────────────────────────────────────────────
* f2a9c1e (HEAD → present, origin/career)
|           feat: Consent Management Platform
|           MeitY & NeGD shortlisted · 1.6M+ tx/day
|
* 3d7b520  feat: Jio Digital Locker (web + mobile)
|           React Native · DigiLocker APIs · 99.9% uptime
|
* 8e4c913  feat: Notification Service Engine
|           Chart.js dashboard · perf +40%
|
* 1a2f784  init: Software Developer @ Jio Platforms Ltd.
|           Sept 2022 — the journey begins
|
* 0b9e3c1  init: B.E. Information Technology
           Mumbai University · 9.3 CGPA ✓
───────────────────────────────────────────────
3.5 years · 1 company · 0 prod incidents (shh)`,

  'git diff': `# git diff samidha vs avg-frontend-dev
───────────────────────────────────────────────
+ ships compliance-critical systems, not just todo apps
+ TypeScript typed API layers — no sneaky 'any'
+ optimizes for 1.6M+ transactions, not 16 users
+ WCAG 2.1 AA — accessibility is not optional
+ knows Redux Toolkit AND when not to use it
+ reads a Lighthouse report like a morning newspaper
+ represented a company at a govt innovation challenge
- will spend 20 min debating padding vs margin
───────────────────────────────────────────────`,

  'npm run hire': `> samidha-portfolio@2.0.0 hire
> checking qualifications...

  ✓ React & TypeScript          [3.5 years production]
  ✓ Performance optimization    [1.6M+ tx/day handled]
  ✓ State management            [Redux · Query · Context]
  ✓ Accessibility               [WCAG 2.1 AA compliant]
  ✓ Govt-recognized work        [MeitY & NeGD shortlisted]
  ✓ Writes integration tests    [Jest confirmed]
  ✓ Coffee → code conversion    [optimal ratio]

✔ All checks passed!

→ reach out: samidhapowar08@gmail.com
→ or scroll down to the contact section 👇`,

  ping: `PING samidha (mumbai.dev) 56 bytes
64 bytes: icmp_seq=1 ttl=64 time=< 24h
64 bytes: icmp_seq=2 ttl=64 time=< 24h
64 bytes: icmp_seq=3 ttl=64 time=< 24h

--- samidha ping statistics ---
3 packets transmitted, 3 received, 0% packet loss
status: AVAILABLE for new opportunities`,

  'ping samidha': `PING samidha (mumbai.dev) 56 bytes
64 bytes: icmp_seq=1 ttl=64 time=< 24h
64 bytes: icmp_seq=2 ttl=64 time=< 24h
64 bytes: icmp_seq=3 ttl=64 time=< 24h

--- samidha ping statistics ---
3 packets transmitted, 3 received, 0% packet loss
status: AVAILABLE for new opportunities`,

  'uname -a': `SamidhaOS 3.5.0 #1 SMP React+TypeScript
CPU:    caffeine-powered logic processor @ ∞Hz
Cores:  frontend · performance · compliance · mobile
RAM:    3.5 years experience + infinite curiosity
GPU:    pixel-perfect rendering engine v2.0
Kernel: accessibility-first, performance-obsessed
Shell:  /bin/zsh — Mumbai timezone`,

  date: `${new Date().toUTCString()}
timezone: Asia/Kolkata (IST, UTC+5:30)
current_status: actively building`,
};
