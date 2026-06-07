/**
 * Centralised type definitions for the portfolio application.
 * All shared types live here; feature-specific types may be
 * co-located with their respective modules.
 */

/* ─────────────────────────────────────────────
   Content / Markdown
   ───────────────────────────────────────────── */

export interface MarkdownDocument {
  /** Frontmatter extracted by gray-matter */
  meta: MarkdownMeta;
  /** Sanitised HTML string produced by remark + rehype-sanitize */
  contentHtml: string;
}

export interface MarkdownMeta {
  title: string;
  description?: string;
  [key: string]: string | undefined;
}

/* ─────────────────────────────────────────────
   Projects
   ───────────────────────────────────────────── */

export type ProjectTag =
  | "Next.js"
  | "React"
  | "TypeScript"
  | "Node.js"
  | "WebGL"
  | "AI"
  | "E2E"
  | "Performance";

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: ProjectTag[];
  role: string;
  highlights: string[];
  /** Optional URL — omit for private / NDA projects */
  href?: string;
}

/* ─────────────────────────────────────────────
   Contact Form
   ───────────────────────────────────────────── */

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFormStatus = "idle" | "submitting" | "success" | "error";

/* ─────────────────────────────────────────────
   Navigation
   ───────────────────────────────────────────── */

export interface NavItem {
  label: string;
  href: string;
}

/* ─────────────────────────────────────────────
   UI Utilities
   ───────────────────────────────────────────── */

export type AnimationVariant = "fadeUp" | "fadeIn" | "slideLeft" | "slideRight" | "scaleIn";
