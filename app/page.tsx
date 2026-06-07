import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlowCard } from "@/components/ui/GlowCard";
import { SkillBadge } from "@/components/ui/SkillBadge";
import { Button } from "@/components/ui/Button";
import { PROJECTS, SITE_META } from "@/lib/constants";

export const metadata: Metadata = {
  title: SITE_META.title,
  description: SITE_META.description,
};

const FEATURED_SKILLS = [
  "Next.js 16",
  "TypeScript 5.9",
  "React 19",
  "Tailwind CSS v4",
  "Framer Motion",
  "Playwright",
  "LLM APIs",
  "AI Agents",
];

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* ── Quick skills strip ── */}
      <section
        className="py-12 border-y border-[var(--color-border-subtle)]"
        style={{ background: "var(--color-bg-surface)" }}
        aria-label="Core technologies"
      >
        <div className="container-page">
          <div className="flex flex-wrap gap-3 justify-center">
            {FEATURED_SKILLS.map((skill) => (
              <SkillBadge key={skill} label={skill} variant="primary" />
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured projects ── */}
      <section className="py-[var(--spacing-section-y)]" aria-label="Featured projects">
        <div className="container-page flex flex-col gap-12">
          <SectionHeader
            eyebrow="02 / Work"
            title="Featured"
            titleHighlight="Projects"
            description="A selection of recent work spanning e-commerce platforms, AI tooling, and interactive campaigns."
          />

          <div className="grid gap-6 sm:grid-cols-2">
            {PROJECTS.slice(0, 4).map((project, i) => (
              <GlowCard
                key={project.id}
                glowColor={i % 2 === 0 ? "primary" : "secondary"}
                delay={i * 0.08}
              >
                <div className="flex flex-col gap-4 h-full">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <SkillBadge
                        key={tag}
                        label={tag}
                        variant={i % 2 === 0 ? "primary" : "secondary"}
                      />
                    ))}
                  </div>

                  <h3
                    className="text-lg font-bold leading-snug"
                    style={{ color: "var(--color-text)" }}
                  >
                    {project.title}
                  </h3>

                  <p
                    className="text-sm leading-relaxed flex-1"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {project.description}
                  </p>

                  <p className="text-xs font-mono" style={{ color: "var(--color-text-subtle)" }}>
                    Role: {project.role}
                  </p>
                </div>
              </GlowCard>
            ))}
          </div>

          <div className="flex justify-center">
            <Button as="link" href="/projects" variant="outline">
              View All Projects
            </Button>
          </div>
        </div>
      </section>

      {/* ── CTA banner ── */}
      <section
        className="py-[var(--spacing-section-y)]"
        style={{ background: "var(--color-bg-surface)" }}
        aria-label="Contact call to action"
      >
        <div className="container-page text-center flex flex-col items-center gap-6">
          <span
            className="font-mono text-sm tracking-widest uppercase"
            style={{ color: "var(--color-primary)" }}
          >
            {"< Let's build something />"}
          </span>
          <h2 className="text-3xl font-bold sm:text-4xl" style={{ color: "var(--color-text)" }}>
            Have a project in mind?
          </h2>
          <p className="max-w-lg text-base" style={{ color: "var(--color-text-muted)" }}>
            I'm available for freelance & contract work. Let's discuss how I can help bring your
            next idea to life.
          </p>
          <Button as="link" href="/contact" size="lg" variant="primary">
            Start a Conversation
          </Button>
        </div>
      </section>
    </>
  );
}
