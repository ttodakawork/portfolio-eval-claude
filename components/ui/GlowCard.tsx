"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { scaleIn } from "@/lib/motion";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: "primary" | "secondary" | "accent";
  /** Enable viewport-triggered entrance animation */
  animate?: boolean;
  delay?: number;
}

const GLOW_VARS: Record<string, string> = {
  primary: "var(--color-glow-primary)",
  secondary: "var(--color-glow-secondary)",
  accent: "var(--color-glow-accent)",
};

/**
 * Glassmorphism card with a configurable glow halo.
 * Hover state amplifies the glow and lifts the card.
 */
export function GlowCard({
  children,
  className = "",
  glowColor = "primary",
  animate = true,
  delay = 0,
}: GlowCardProps) {
  const glow = GLOW_VARS[glowColor];

  const card = (
    <motion.div
      className={`glass rounded-[var(--radius-card)] p-[var(--spacing-card)] ${className}`}
      style={{
        boxShadow: `0 4px 24px color-mix(in srgb, black 40%, transparent)`,
      }}
      whileHover={{
        y: -4,
        boxShadow: `0 8px 32px ${glow}, 0 4px 24px color-mix(in srgb, black 40%, transparent)`,
        borderColor: glow,
        transition: { duration: 0.2 },
      }}
    >
      {children}
    </motion.div>
  );

  if (!animate) return card;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={{
        ...scaleIn,
        visible: {
          ...scaleIn.visible,
          transition: { ...(scaleIn.visible as { transition?: object }).transition, delay },
        },
      }}
    >
      {card}
    </motion.div>
  );
}
