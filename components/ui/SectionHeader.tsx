"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import { GradientText } from "./GradientText";

interface SectionHeaderProps {
  /** Small label rendered above the title (e.g. "01 / About") */
  eyebrow?: string;
  title: string;
  /** Highlighted portion of the title rendered with gradient */
  titleHighlight?: string;
  description?: string;
  centered?: boolean;
}

/**
 * Reusable section heading with eyebrow label, title, optional gradient highlight,
 * and decorative line. Scroll-triggered animation via Framer Motion.
 */
export function SectionHeader({
  eyebrow,
  title,
  titleHighlight,
  description,
  centered = false,
}: SectionHeaderProps) {
  const alignClass = centered ? "text-center items-center" : "items-start";

  return (
    <motion.div
      className={`flex flex-col gap-3 ${alignClass}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
    >
      {eyebrow && (
        <span
          className="font-mono text-sm tracking-widest uppercase"
          style={{ color: "var(--color-primary)" }}
        >
          {eyebrow}
        </span>
      )}

      <h2
        className="text-3xl font-bold leading-tight sm:text-4xl"
        style={{ color: "var(--color-text)" }}
      >
        {title} {titleHighlight && <GradientText variant="primary">{titleHighlight}</GradientText>}
      </h2>

      {/* Decorative accent line */}
      <div
        className="h-px w-16"
        style={{
          background: "linear-gradient(90deg, var(--color-primary), transparent)",
        }}
        aria-hidden="true"
      />

      {description && (
        <p
          className="max-w-2xl text-base leading-relaxed"
          style={{ color: "var(--color-text-muted)" }}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
