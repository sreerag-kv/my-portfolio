# Portfolio Build Plan — Sreerag Sasikumar

## 1. Goal

Build a **high-end, professional personal portfolio** for Sreerag Sasikumar that presents his cloud computing, infrastructure, and IT support background with an enterprise-grade, trustworthy, modern UI/UX.

- **Frontend:** React JS (Vite)
- **Backend:** Node.js (Express)
- **Design:** Custom-built (no third-party template), dark "cloud infrastructure" aesthetic
- **Content:** Derived entirely from the uploaded resume (`SREERAG SASIKUMAR (1).pdf`)

> Flow agreed: this plan is presented first; implementation begins after approval.

---

## 2. Profile summary (from resume)

| Field | Detail |
| --- | --- |
| Name | Sreerag Sasikumar |
| Contact | +91 7994248627 · imsreerag2004@gmail.com |
| Location | Kannur, Kerala, India |
| Positioning | Cloud & Infrastructure Engineer · IT Support Specialist |
| Education | B.Com, Mahatma Gandhi Arts and Science College (Kannur University), 2022–2025 |
| Certification | Jetking Certified Cloud Computing Professional with AI, 2025–2026 |
| Experience | Desktop Support Engineer, Magnus Data Labs, Kochi (2025–2026) |
| Key projects | Windows Server Failover Cluster; Hybrid Enterprise Network (AWS 3-tier) |
| Languages | English, Malayalam, Hindi |

**Skill groups to display:** Operating Systems · Networking & Infrastructure · Windows Server Administration · Cloud (AWS/Azure) · Technical Support & Hardware · Remote Support · Soft Skills.

---

## 3. Tech stack

### Frontend
- **React 18/19** with **Vite** (fast dev server, optimized production build)
- **React Router** — lightweight routing (single-page anchors + optional dedicated pages)
- **Tailwind CSS** — consistent, maintainable design tokens and responsive layout
- **Framer Motion** — scroll reveals, hover interactions, page transitions
- **Lucide React** — crisp, consistent icon set
- **Custom fonts** (Google Fonts): `Sora` (display), `Inter` (body), `JetBrains Mono` (technical labels)

### Backend
- **Node.js + Express** — REST API and static production hosting
- **Zod** — request validation for the contact form
- **SQLite (`better-sqlite3`)** — persistent contact-message storage with zero external setup
- **Nodemailer** — optional email notifications via environment variables (gracefully skipped if unconfigured)
- **express-rate-limit** + **helmet** + **cors** — basic API hardening
- **dotenv** — environment configuration

### Tooling
- **concurrently** — run Vite + Express together in dev
- Single root `package.json` to keep install/run simple (clear `client/` and `server/` source folders)

---

## 4. Design system

### Visual direction
Premium, technical, calm — inspired by cloud consoles and enterprise dashboards rather than flashy creative portfolios. Deep dark canvas, precise spacing, restrained glow, monospace micro-labels.

### Palette
| Token | Value | Use |
| --- | --- | --- |
| `bg` | `#080B14` | Page background |
| `surface` | `#0F1422` | Cards / panels |
| `surface-2` | `#151B2D` | Hover / elevated |
| `border` | `rgba(255,255,255,0.08)` | Hairline borders |
| `accent` | `#4F8CFF` | Primary blue |
| `accent-2` | `#7C5CFF` | Violet gradient partner |
| `cyan` | `#22D3EE` | Secondary highlight |
| `text` | `#E6EDF7` | Primary text |
| `muted` | `#8A97AE` | Secondary text |

### Typography & motion
- Display: `Sora` — large, tight tracking, gradient emphasis on key words
- Body: `Inter` — 15–17px, relaxed line height
- Micro-labels: `JetBrains Mono` — uppercase, tracked out, for section numbers and tech tags
- Motion: staggered fade-up reveals on scroll, subtle card lift/glow on hover, animated counters, scroll-progress bar, `prefers-reduced-motion` respected throughout

### Signature elements
- Sticky glassmorphism navbar with active-section indicator
- Hero with animated network/grid backdrop and availability pill ("Open to Cloud / IT Support roles")
- **Bento-grid skills section** with varied card sizes
- **Timeline** for work experience and education
- Project cards with tech badges and expandable "case study" detail
- Custom illustrated visuals for the two projects (generated during build)

---

## 5. Site map (content mapped to resume)

1. **Hero** — Name, role title, one-line summary, CTAs (`View Projects`, `Contact Me`), downloadable résumé link
2. **About** — Professional summary, 3–4 stat counters (experience, projects, certifications, core domains)
3. **Skills** — Six categorized bento cards with icon + keyword chips
4. **Experience** — Magnus Data Labs timeline with the four resume bullets, polished
5. **Projects** — Two featured cards:
   - *Windows Server Failover Cluster* — VMware, cluster validation, quorum, failover testing
   - *Hybrid Enterprise Network with Multi-Tier Web Architecture* — VPC, ASG, ALB, RDS MySQL, NAT/IGW, Site-to-Site VPN, CloudWatch/SNS
6. **Education & Certifications** — B.Com details + Jetking certification card
7. **Contact** — Form (name, email, subject, message) with validation and success/error states; direct email, phone, location; social links (LinkedIn/GitHub placeholders to be confirmed)
8. **Footer** — Copyright, quick links, back-to-top

---

## 6. File structure (planned)

```
my-portfolio/
├── PLAN.md
├── package.json                 # scripts: dev, build, start, server
├── .env.example
├── .gitignore
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   ├── favicon.svg
│   ├── og-preview.png
│   └── Sreerag-Sasikumar-Resume.pdf
├── src/                         # React frontend
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── data/
│   │   └── portfolio.js         # ALL resume content, single source of truth
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── ProjectCard.jsx
│   │   └── ScrollProgress.jsx
│   ├── hooks/
│   │   └── useReveal.js
│   └── assets/                  # generated project visuals
└── server/                      # Node backend
    ├── index.js                 # Express app + static hosting
    ├── routes/
    │   └── contact.js
    ├── middleware/
    │   └── validate.js
    └── db.js                    # SQLite setup
```

---

## 7. Backend API design

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `POST` | `/api/contact` | Validate + store contact message; optional email notification |

**Behaviour:** Zod validation → rate-limit check → SQLite insert → JSON success response. If Nodemailer env vars exist, send notification; otherwise still succeed and log. Clear error responses for invalid input. In production, Express serves `dist/` and falls back to `index.html` for client-side routes.

**Environment variables (` .env.example `):** `PORT`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_EMAIL`.

---

## 8. Build phases

1. **Foundation** — scaffold Vite/React, install dependencies, configure Tailwind, fonts, design tokens, global styles
2. **Content layer** — create `src/data/portfolio.js` from resume; copy resume PDF into `public/`
3. **UI sections** — build all components with responsive layouts, motion, and interactions
4. **Visuals** — generate two project illustrations + favicon/OG image; wire them in
5. **Backend** — implement Express API, validation, SQLite storage, optional email, production static serving
6. **Polish & verify** — responsive check, accessibility, SEO meta tags, reduced-motion, production build, smoke-test API + pages

---

## 9. Verification checklist

- `npm run dev` starts both frontend and backend; site renders at the Vite URL
- `npm run build` succeeds; `npm start` serves the built site through Express
- `POST /api/contact` works with valid data and rejects invalid data
- Layout is clean on mobile, tablet, and desktop
- No console errors; keyboard navigation and focus states work
- All content matches the resume; placeholders clearly marked for social links

---

## 10. Assumptions & open items

- Social/profile URLs (LinkedIn, GitHub) aren't in the resume — I'll use clearly marked placeholders unless you provide them.
- "Open to opportunities" availability pill reflects the resume's "seeking an entry-level role" statement.
- The generated project visuals will be abstract technical illustrations, not literal screenshots.
- Phone/email are displayed as provided; obfuscation can be added on request.

---

**Ready to build after your confirmation.**

---

## 11. Implementation notes (completed build)

The plan was approved and implemented. A few deliberate, practical adjustments were made during the build:

- **Storage:** contact messages are persisted in a local JSON file (`server/data/messages.json`) behind the same `saveMessage()` abstraction rather than SQLite. This avoids native-module compilation and keeps the project runnable with a single `npm install`. Swapping in SQLite later only requires replacing `server/db.js`.
- **Project visuals:** the image-generation service returned an invalid-credential error, so the two architecture illustrations and the social preview were hand-built as SVGs (`public/assets/*.svg`, `public/og-preview.svg`). They are crisp at any size and dependency-free.
- **Verified:** production build succeeds; `npm run dev` serves the site at `:5173` and proxies `/api` to Express at `:5000`; `npm start` serves the built app and API from `:5000`; `GET /api/health`, valid `POST /api/contact` (201) and invalid `POST /api/contact` (400) all pass.
- **Still to personalize:** replace the placeholder LinkedIn/GitHub `#` URLs in `src/data/portfolio.js` before publishing.
