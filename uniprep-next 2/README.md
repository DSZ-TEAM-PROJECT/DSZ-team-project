# UniPrep AI

UniPrep AI is a student-learning and placement-preparation prototype built with Next.js. It combines a WebGL Temporal Loom landing screen, a 3D study journey, and demo learning, assessment, analytics, AI-study, coding, career, and placement pages.

> **Prototype notice:** Login and registration are browser-local demos. They are not production authentication and do not protect data on a server.

## Requirements

- Node.js 18.17 or later
- npm
- A WebGL-capable browser for the 3D Loom and book scenes

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The development and production start scripts explicitly use port 3000 and fail if it is already occupied rather than silently switching ports.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Next.js development server on port 3000 |
| `npm run build` | Create a production build |
| `npm start` | Start the production server on port 3000 |
| `npx tsc --noEmit` | Check TypeScript without emitting files |
| `npm run docs:refresh` | Refresh the generated project report |

## App flow

1. On a new tab session, `/` shows the loading animation once, then returns to the Loom landing screen.
2. **Enter UniPrep** opens `/explore`, the scroll-driven 3D book journey and capability links.
3. Sign-in and registration lead into the demo app. Other app routes require a browser-local demo session.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Temporal Loom landing screen |
| `/loading` | Startup loader; returns to `/` for the first-visit flow and otherwise continues to `/explore` |
| `/explore` | Scroll-driven book journey, readiness sample, capability links, and footer |
| `/login`, `/signup` | Browser-local demo account screens |
| `/dashboard` | Student overview |
| `/learning` | Course workspace |
| `/assessments` | Assessment and quiz screens |
| `/coding` | Coding practice screen |
| `/ai` | AI-study assistant prototype |
| `/careers` | Career and opportunity listings |
| `/companies` | Company placement preparation |
| `/analytics` | Progress analytics |
| `/profile` | Profile and local settings |

## Project documentation

- [Design](./design.md) — visual system, motion, and interaction patterns
- [Architecture](./architecture.md) — routes, components, state, and runtime boundaries
- [Project report](./project%20report.md) — generated inventory of routes, components, dependencies, and commands
- [Roadmap](./roadmap.md) — delivered capabilities and suggested next steps

Run `npm run docs:refresh` after changing routes, components, dependencies, or scripts to regenerate the project report. The design, architecture, and roadmap documents are maintained as human-readable guides and should be reviewed when their described behavior changes.
