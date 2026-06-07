# Library Selection Rationale

## Next.js 16 (App Router)

**Why:** Next.js 16 is the production-proven React meta-framework with the widest adoption for portfolio and product sites. The App Router enables fine-grained Server / Client Component splitting, resulting in smaller JS bundles and superior Core Web Vitals. Incremental Static Regeneration (ISR) and Server Actions reduce client-side complexity.

**Alternatives considered:**

- Remix — excellent DX but smaller ecosystem; less prevalent in the target tech narrative
- Astro — ideal for pure static content but lacks the "living codebase" feel that matches the engineer's background

---

## TypeScript 5 (strict mode)

**Why:** Strict TypeScript is a baseline expectation for senior-level frontend engineering. Catch class (template literal types, `const` generics, `satisfies` operator) significantly improves DX for large-scale applications. The portfolio itself serves as a demonstration of TypeScript proficiency.

---

## Tailwind CSS v4

**Why:** Tailwind v4 moves the configuration entirely to CSS (`@theme inline`), eliminating the JS config file and aligning with the modern CSS custom property ecosystem. All design tokens are defined once in `globals.css` and are accessible as both CSS vars and utility classes. This enforces the "no magic numbers" policy at the tool level, not just by convention.

**Alternatives considered:**

- CSS Modules — good for isolation but doesn't enforce a design system without additional tooling
- Styled Components — adds runtime overhead and requires careful SSR handling

---

## Framer Motion 12

**Why:** The de facto animation library for React. Spring physics, shared-layout animations (`layoutId`), and `AnimatePresence` cover every animation pattern needed: page transitions, micro-interactions, staggered list reveals, and modal drawers. Motion components are isolated to Client Components so they don't bloat the Server Component tree.

---

## gray-matter + remark + remark-html

**Why:** A lightweight, battle-tested pipeline for Markdown parsing. `gray-matter` extracts YAML frontmatter; `remark` produces a HAST AST; `remark-html` converts to HTML strings. Running this entirely on the server (Server Components) means zero Markdown parsing cost ships to the browser.

**Security:** `remark-html` ships with `sanitize: true` by default, stripping script tags and event handler attributes from the rendered HTML. This is appropriate for controlled content (our own Markdown files).

**Alternatives considered:**

- `next-mdx-remote` — ideal for user-generated MDX but overpowered for static content files
- `contentlayer` — elegant type generation but still in beta at the time of writing

---

## react-hook-form + Zod

**Why:** The industry-standard pairing for performant, type-safe form handling. `react-hook-form` avoids unnecessary re-renders; `Zod` provides a single schema that works for both client validation and the server API route, ensuring consistency and eliminating duplicated validation logic.

---

## Playwright

**Why:** The leading cross-browser E2E testing framework with native support for modern web features (shadow DOM, dynamic content, network mocking). Accessibility-first query API (`getByRole`, `getByLabel`) aligns with inclusive design goals. The mock-network capability in `page.route()` enables reliable contact form submission tests without real infrastructure.

---

## Prettier

**Why:** Zero-config, opinionated formatter. Consistent code style is essential for AI-assisted development (readability reduces LLM hallucination risk) and for team collaboration. Enforced via `npm run format:check` in CI.
