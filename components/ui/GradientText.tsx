"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface GradientTextProps {
  children: ReactNode;
  variant?: "primary" | "accent";
  className?: string;
  animate?: boolean;
}

/**
 * Renders text with a cyan→violet (primary) or emerald→cyan (accent) gradient.
 * Optionally animates opacity on mount.
 */
export function GradientText({
  children,
  variant = "primary",
  className = "",
  animate = false,
}: GradientTextProps) {
  const gradientClass = variant === "primary" ? "text-gradient-primary" : "text-gradient-accent";

  if (animate) {
    return (
      <motion.span
        className={`${gradientClass} ${className}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {children}
      </motion.span>
    );
  }

  return <span className={`${gradientClass} ${className}`}>{children}</span>;
}
