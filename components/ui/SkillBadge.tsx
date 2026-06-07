"use client";

import { motion } from "framer-motion";

type BadgeVariant = "primary" | "secondary" | "accent" | "muted";

interface SkillBadgeProps {
  label: string;
  variant?: BadgeVariant;
}

const VARIANT_STYLES: Record<BadgeVariant, { border: string; text: string; bg: string }> = {
  primary: {
    border: "var(--color-primary)",
    text: "var(--color-primary)",
    bg: "var(--color-glow-primary)",
  },
  secondary: {
    border: "var(--color-secondary)",
    text: "var(--color-secondary)",
    bg: "var(--color-glow-secondary)",
  },
  accent: {
    border: "var(--color-accent)",
    text: "var(--color-accent)",
    bg: "var(--color-glow-accent)",
  },
  muted: {
    border: "var(--color-border)",
    text: "var(--color-text-muted)",
    bg: "transparent",
  },
};

/**
 * Animated pill badge for skill tags, technology labels, etc.
 */
export function SkillBadge({ label, variant = "primary" }: SkillBadgeProps) {
  const styles = VARIANT_STYLES[variant];

  return (
    <motion.span
      className="inline-flex items-center rounded-[var(--radius-pill)] px-3 py-1 text-xs font-medium font-mono tracking-wide border cursor-default select-none"
      style={{
        borderColor: styles.border,
        color: styles.text,
        backgroundColor: styles.bg,
      }}
      whileHover={{
        scale: 1.05,
        boxShadow: `0 0 12px ${styles.bg}`,
        transition: { duration: 0.15 },
      }}
      whileTap={{ scale: 0.97 }}
    >
      {label}
    </motion.span>
  );
}
