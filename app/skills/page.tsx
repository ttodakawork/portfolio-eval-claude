import type { Metadata } from "next";
import { getMarkdownDocument } from "@/lib/markdown";
import { MarkdownContent } from "@/components/sections/MarkdownContent";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlowCard } from "@/components/ui/GlowCard";
import { SkillBadge } from "@/components/ui/SkillBadge";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technical skill stack: Next.js, TypeScript, React, AI integrations, and developer tooling.",
};

const SKILL_HIGHLIGHTS = [
  { label: "Next.js 16", variant: "primary" as const },
  { label: "TypeScript 5.9", variant: "primary" as const },
  { label: "React 19", variant: "primary" as const },
  { label: "Tailwind CSS v4", variant: "secondary" as const },
  { label: "Framer Motion", variant: "secondary" as const },
  { label: "Playwright", variant: "accent" as const },
  { label: "OpenAI API", variant: "accent" as const },
  { label: "Anthropic Claude", variant: "accent" as const },
  { label: "Google Gemini", variant: "accent" as const },
  { label: "Zustand", variant: "secondary" as const },
  { label: "Redux Toolkit", variant: "secondary" as const },
  { label: "Turborepo", variant: "muted" as const },
  { label: "Vite", variant: "muted" as const },
  { label: "Node.js", variant: "muted" as const },
  { label: "PostgreSQL", variant: "muted" as const },
  { label: "Firebase", variant: "muted" as const },
];

/**
 * Skills page — server-rendered.
 * Reads and parses content/skills.md at build time.
 */
export default async function SkillsPage() {
  const { contentHtml } = await getMarkdownDocument("skills");

  return (
    <div className="py-[var(--spacing-section-y)] pt-28">
      <div className="container-page flex flex-col gap-12">
        <SectionHeader
          eyebrow="02 / Expertise"
          title="Technical"
          titleHighlight="Skills"
          description="Modern frontend-first, AI-integrated stack — from architecture and performance to beautiful UI."
        />

        {/* Visual badge cloud */}
        <GlowCard glowColor="primary" animate>
          <div className="flex flex-wrap gap-3">
            {SKILL_HIGHLIGHTS.map(({ label, variant }) => (
              <SkillBadge key={label} label={label} variant={variant} />
            ))}
          </div>
        </GlowCard>

        {/* Full Markdown content */}
        <div
          className="rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] p-8 sm:p-10"
          style={{ background: "var(--color-bg-surface)" }}
        >
          <MarkdownContent contentHtml={contentHtml} />
        </div>
      </div>
    </div>
  );
}
