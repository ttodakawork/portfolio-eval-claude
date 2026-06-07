import type { Metadata } from "next";
import { getMarkdownDocument } from "@/lib/markdown";
import { MarkdownContent } from "@/components/sections/MarkdownContent";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Career history, roles, and key achievements across digital marketing, e-commerce, and interactive web production.",
};

/**
 * Experience page — server-rendered.
 * Reads and parses content/experience.md at build time.
 */
export default async function ExperiencePage() {
  const { contentHtml } = await getMarkdownDocument("experience");

  return (
    <div className="py-[var(--spacing-section-y)] pt-28">
      <div className="container-page flex flex-col gap-12">
        <SectionHeader
          eyebrow="01 / Career"
          title="Professional"
          titleHighlight="Experience"
          description="A decade of frontend engineering across global agencies, startups, and enterprise-scale product teams."
        />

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
