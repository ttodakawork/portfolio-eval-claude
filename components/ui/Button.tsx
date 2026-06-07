"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonBaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  disabled?: boolean;
}

interface ButtonAsButtonProps extends ButtonBaseProps {
  as?: "button";
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
}

interface ButtonAsLinkProps extends ButtonBaseProps {
  as: "link";
  href: string;
}

type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-4 py-1.5 text-sm",
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-3 text-base",
};

function getVariantStyle(variant: ButtonVariant): React.CSSProperties {
  switch (variant) {
    case "primary":
      return {
        background: "linear-gradient(135deg, var(--color-primary), var(--color-secondary))",
        color: "var(--color-text-invert)",
        border: "none",
      };
    case "outline":
      return {
        background: "transparent",
        color: "var(--color-primary)",
        border: `1px solid var(--color-primary)`,
      };
    case "ghost":
      return {
        background: "transparent",
        color: "var(--color-text-muted)",
        border: "none",
      };
  }
}

const baseClass =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius-card)] font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] disabled:opacity-50 disabled:pointer-events-none";

/**
 * Polymorphic button component — renders as <button> or Next.js <Link>.
 */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className = "", children } = props;
  const variantStyle = getVariantStyle(variant);
  const classes = `${baseClass} ${SIZE_CLASSES[size]} ${className}`;

  if (props.as === "link") {
    return (
      <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
        <Link href={props.href} className={classes} style={variantStyle}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={(props as ButtonAsButtonProps).type ?? "button"}
      className={classes}
      style={variantStyle}
      onClick={(props as ButtonAsButtonProps).onClick}
      disabled={props.disabled}
      whileHover={props.disabled ? undefined : { scale: 1.03 }}
      whileTap={props.disabled ? undefined : { scale: 0.97 }}
    >
      {children}
    </motion.button>
  );
}
