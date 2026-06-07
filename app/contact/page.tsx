import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlowCard } from "@/components/ui/GlowCard";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch to discuss projects, opportunities, or collaborations.",
};

/**
 * Contact page — the form itself is a Client Component;
 * the page shell is a Server Component for fast initial load.
 */
export default function ContactPage() {
  return (
    <div className="py-[var(--spacing-section-y)] pt-28">
      <div className="container-page flex flex-col gap-12">
        <SectionHeader
          eyebrow="05 / Contact"
          title="Let's"
          titleHighlight="Connect"
          description="Have a project in mind, a question, or just want to say hello? Fill out the form below and I'll get back to you promptly."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Info panel */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <GlowCard glowColor="secondary" animate delay={0}>
              <div className="flex flex-col gap-5">
                <h2 className="text-lg font-bold" style={{ color: "var(--color-text)" }}>
                  What I'm available for
                </h2>
                {[
                  {
                    title: "Frontend Architecture",
                    desc: "Next.js App Router design, performance audits, migration strategies",
                  },
                  {
                    title: "AI Integration",
                    desc: "LLM API wiring, streaming UI, agent architecture",
                  },
                  {
                    title: "Team Augmentation",
                    desc: "Joining your team as a contractor for sprints or longer engagements",
                  },
                  {
                    title: "Code Review & Consulting",
                    desc: "TypeScript type safety, test coverage strategy, DX improvements",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex flex-col gap-1">
                    <p className="text-sm font-semibold" style={{ color: "var(--color-primary)" }}>
                      {item.title}
                    </p>
                    <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </GlowCard>

            <GlowCard glowColor="accent" animate delay={0.1}>
              <div className="flex flex-col gap-3">
                <p className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>
                  Response time
                </p>
                <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
                  I typically respond within{" "}
                  <span style={{ color: "var(--color-accent)" }}>24–48 hours</span> on weekdays.
                </p>
              </div>
            </GlowCard>
          </div>

          {/* Form panel */}
          <div className="lg:col-span-3">
            <GlowCard glowColor="primary" animate delay={0.05}>
              <ContactForm />
            </GlowCard>
          </div>
        </div>
      </div>
    </div>
  );
}
