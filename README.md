# Portfolio — Senior Frontend Engineer

> A sensational, performance-focused portfolio built with **Next.js 16**, **TypeScript 5**, **Tailwind CSS v4**, and **Framer Motion**. Designed from the ground up for AI-assisted maintenance.

---

## Tech Stack

| Layer      | Technology                                   |
| ---------- | -------------------------------------------- |
| Framework  | Next.js 16.2 (App Router, RSC-first)         |
| Language   | TypeScript 5 (strict mode)                   |
| Styling    | Tailwind CSS v4 (`@theme` CSS-native tokens) |
| Animation  | Framer Motion 12                             |
| Content    | Markdown (gray-matter + remark)              |
| Forms      | react-hook-form + Zod                        |
| E2E Tests  | Playwright                                   |
| Formatting | Prettier                                     |

---

## Getting Started

```bash
npm install
npm run dev       # http://localhost:3000
```

### Other Commands

```bash
npm run build         # Production build
npm run format        # Format all files with Prettier
npm run format:check  # CI format check
npm run test:e2e      # Run Playwright E2E tests
npm run test:e2e:ui   # Interactive Playwright test runner
```

---

## Project Structure

```
app/                    Pages & API routes (Next.js App Router)
components/
  layout/               Header, Footer, Navigation
  ui/                   Reusable UI primitives
  sections/             Page-specific composite sections
content/                Markdown content files (update to change page text)
lib/                    Constants, Markdown utils, Motion variants
types/                  Shared TypeScript types
tests/e2e/              Playwright E2E specs
documents/              Architecture, library rationale, security notes, self-evaluation
.cursor/rules/          Cursor AI persistent rules for maintenance
```

## Updating Content

- **Experience / Skills pages:** Edit `content/experience.md` or `content/skills.md`
- **Projects:** Edit the `PROJECTS` array in `lib/constants.ts`
- **Site metadata:** Edit `SITE_META` in `lib/constants.ts`

## Design System

All design tokens (colours, spacing, radii, z-index, animation durations) are defined in
`app/globals.css` under `@theme inline { }`. Never hardcode values in component files.

## Security

Security headers (CSP, HSTS, X-Frame-Options, etc.) are set in `next.config.ts`.
See `documents/security.md` for the full threat model and policy details.

## AI Maintenance

This project is optimised for AI-agent maintenance. See `.cursor/rules/` for:

- `coding-conventions.mdc` — TypeScript and component standards
- `directory-structure.mdc` — where new files go
- `styling.mdc` — CSS token system rules
- `agents.mdc` — AI role definitions (Content Updater, UI Dev, QA, Security, Performance)

---

_All company names and personal information have been anonymised for public sharing._
