# Sreerag Sasikumar — Portfolio

A high-end, responsive personal portfolio built with **React (Vite)** on the frontend and **Node.js (Express)** on the backend. Content is derived from the included résumé and centralized in one data file for easy editing.

## Features

- Premium dark UI with blue/violet accents, glassmorphism, bento skill grid, timelines and scroll animations
- Fully responsive with mobile navigation and accessible focus states
- Respects `prefers-reduced-motion`
- Featured project cards with expandable case-study details and custom SVG architecture illustrations
- Working contact form with validation, rate limiting and local persistence
- SEO/OG metadata, custom favicon and downloadable résumé
- Production-ready: Express serves the built React app

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, Vite 7, Tailwind CSS 3, Framer Motion, Lucide React |
| Backend | Node.js, Express 4, Zod, Helmet, CORS, express-rate-limit, Nodemailer |
| Storage | Local JSON file (`server/data/messages.json`) — no database setup needed |

## Quick start

```bash
npm install
npm run dev
```

- Frontend: <http://localhost:5173>
- Backend API: <http://localhost:5000/api/health>
- Vite proxies `/api` requests to Express automatically.

## Production

```bash
npm run build
npm start
```

The site and API are then served together at <http://localhost:5000>.

## Environment variables

Copy `.env.example` to `.env`. Email notifications are optional — the contact form still stores messages locally if SMTP is not configured.

| Variable | Purpose |
| --- | --- |
| `PORT` | API/production port (default `5000`) |
| `CLIENT_URL` | Allowed CORS origin in dev |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Optional email notifications |
| `CONTACT_EMAIL` | Address that receives contact notifications |

## Editing content

All portfolio text lives in **`src/data/portfolio.js`** — profile, stats, skills, experience, projects, education, certifications, languages and social links. Update it there and the UI follows.

The résumé PDF served for download is `public/Sreerag-Sasikumar-Resume.pdf`.

> **Before publishing:** replace the placeholder `#` LinkedIn and GitHub URLs in `src/data/portfolio.js`.

## API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `POST` | `/api/contact` | Validate + store a contact message |

Messages are appended to `server/data/messages.json` (gitignored). If SMTP variables are set, a notification email is also sent.

## Scripts

| Script | Action |
| --- | --- |
| `npm run dev` | Run Vite + Express together |
| `npm run dev:client` | Frontend only |
| `npm run dev:server` | Backend only (with watch) |
| `npm run build` | Production build into `dist/` |
| `npm start` | Serve the production build through Express |
