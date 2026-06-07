import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlowCard } from "@/components/ui/GlowCard";
import { SkillBadge } from "@/components/ui/SkillBadge";
import { PROJECTS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Portfolio of selected projects: global EC platforms, AI dashboards, campaign microsites, and Next.js migrations.",
};

const GLOW_CYCLE: Array<"primary" | "secondary" | "accent"> = [
  "primary",
  "secondary",
  "accent",
  "primary",
];

/**
 * Projects page — server-rendered.
 * Project data is managed in lib/constants.ts for easy AI-assisted updates.
 */
export default function ProjectsPage() {
  return (
    <div className="py-[var(--spacing-section-y)] pt-28">
      <div className="container-page flex flex-col gap-12">
        <SectionHeader
          eyebrow="03 / Portfolio"
          title="Selected"
          titleHighlight="Projects"
          description="A curated selection of client and personal projects. Company names have been anonymised."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <GlowCard
              key={project.id}
              glowColor={GLOW_CYCLE[i % GLOW_CYCLE.length]}
              delay={i * 0.1}
            >
              <article className="flex flex-col gap-5 h-full">
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <SkillBadge key={tag} label={tag} variant="primary" />
                  ))}
                </div>

                {/* Title */}
                <h2
                  className="text-xl font-bold leading-snug"
                  style={{ color: "var(--color-text)" }}
                >
                  {project.title}
                </h2>

                {/* Role label */}
                <p
                  className="text-xs font-mono tracking-wide uppercase"
                  style={{ color: "var(--color-primary)" }}
                >
                  {project.role}
                </p>

                {/* Description */}
                <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-muted)" }}>
                  {project.description}
                </p>

                {/* Highlights */}
                <ul
                  className="flex flex-col gap-2 mt-auto"
                  aria-label={`${project.title} highlights`}
                >
                  {project.highlights.map((highlight, hi) => (
                    <li
                      key={hi}
                      className="flex items-start gap-2 text-sm"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      <span
                        className="mt-1 shrink-0 w-1.5 h-1.5 rounded-full"
                        style={{ background: "var(--color-primary)" }}
                        aria-hidden="true"
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </article>
            </GlowCard>
          ))}
        </div>
      </div>
    </div>
  );
}
