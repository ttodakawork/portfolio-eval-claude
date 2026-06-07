# Architecture Overview

## Project Structure

```
portfolio-eval-claude/
├── .cursor/rules/          Cursor AI persistent rules (4 rule files)
├── app/                    Next.js App Router
│   ├── layout.tsx          Root layout: metadata, fonts, Header/Footer
│   ├── page.tsx            Home — hero, skill strip, project grid, CTA
│   ├── experience/         Experience page (Markdown-driven)
│   ├── skills/             Skills page (Markdown-driven + badge cloud)
│   ├── projects/           Projects page (constants-driven)
│   ├── contact/            Contact page (form + info panel)
│   └── api/contact/        REST endpoint: POST validation + response
├── components/
│   ├── layout/             Header (sticky+scroll-aware), Footer, Navigation
│   ├── ui/                 Button, GlowCard, GradientText, SectionHeader, SkillBadge
│   └── sections/           HeroSection, MarkdownContent, ContactForm
├── content/                Markdown source files (update to change page content)
│   ├── experience.md
│   └── skills.md
├── lib/
│   ├── constants.ts        PROJECTS, NAV_ITEMS, SITE_META, SOCIAL_LINKS
│   ├── markdown.ts         getMarkdownDocument() / getContentSlugs()
│   └── motion.ts           Framer Motion shared variants
├── types/index.ts          All shared TypeScript types
├── tests/e2e/              Playwright E2E specs
└── documents/              Developer documentation (this directory)
```

## Data Flow

### Markdown Pages (Experience, Skills)

```
content/*.md
    └─→ lib/markdown.ts (Server-side: gray-matter + remark)
            └─→ { meta, contentHtml }
                    └─→ app/experience/page.tsx (Server Component)
                            └─→ <MarkdownContent contentHtml={...} /> (Server Component)
```

No client-side Markdown parsing. Zero parsing cost in the browser bundle.

### Projects Page

```
lib/constants.ts → PROJECTS[]
    └─→ app/projects/page.tsx (Server Component)
            └─→ <GlowCard>, <SkillBadge> (Client Components for animation)
```

### Contact Form

```
app/contact/page.tsx (Server Component shell)
    └─→ <ContactForm /> (Client Component)
            └─→ react-hook-form + Zod (client validation)
                    └─→ POST /api/contact
                            └─→ Zod schema re-validation (server)
                                    └─→ { success, message }
```

## Server / Client Component Split

| Component                                 | Type   | Reason                           |
| ----------------------------------------- | ------ | -------------------------------- |
| `app/layout.tsx`                          | Server | No browser APIs needed           |
| `app/page.tsx`                            | Server | Static data composition          |
| `app/experience/page.tsx`                 | Server | Async Markdown parsing           |
| `app/skills/page.tsx`                     | Server | Async Markdown parsing           |
| `app/projects/page.tsx`                   | Server | Static data                      |
| `app/contact/page.tsx`                    | Server | Shell only                       |
| `components/layout/Header.tsx`            | Client | Scroll event listener            |
| `components/layout/Navigation.tsx`        | Client | `usePathname()`                  |
| `components/layout/Footer.tsx`            | Server | Static links                     |
| `components/ui/GlowCard.tsx`              | Client | Framer Motion                    |
| `components/ui/Button.tsx`                | Client | Framer Motion                    |
| `components/ui/SectionHeader.tsx`         | Client | Framer Motion viewport detection |
| `components/ui/SkillBadge.tsx`            | Client | Framer Motion                    |
| `components/sections/HeroSection.tsx`     | Client | Canvas animation, typing effect  |
| `components/sections/MarkdownContent.tsx` | Server | Pure HTML rendering              |
| `components/sections/ContactForm.tsx`     | Client | Form state, API calls            |

## Performance Considerations

- **RSC-first**: ~65% of components are Server Components, minimising client JS bundle
- **Font optimization**: Geist fonts loaded via `next/font/google` with `display: swap`
- **Canvas animation**: HeroSection uses `requestAnimationFrame` with proper cleanup
- **Framer Motion**: `whileInView` with `once: true` prevents repeated layout triggers
- **Static generation**: All pages are statically generated at build time (no `revalidate` needed for portfolio content)
