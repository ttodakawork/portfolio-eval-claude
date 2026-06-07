"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/constants";

interface NavigationProps {
  /** When true, renders full horizontal nav (desktop). Otherwise mobile menu. */
  variant: "desktop" | "mobile";
  onItemClick?: () => void;
}

/**
 * Navigation link list shared between the desktop header and mobile drawer.
 */
export function Navigation({ variant, onItemClick }: NavigationProps) {
  const pathname = usePathname();

  if (variant === "desktop") {
    return (
      <nav aria-label="Main navigation">
        <ul className="flex items-center gap-1" role="list">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="relative px-4 py-2 text-sm font-medium rounded-[var(--radius-badge)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                  style={{
                    color: isActive ? "var(--color-primary)" : "var(--color-text-muted)",
                  }}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-0 rounded-[var(--radius-badge)]"
                      style={{ background: "var(--color-glow-primary)" }}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }

  return (
    <nav aria-label="Mobile navigation">
      <ul className="flex flex-col gap-2" role="list">
        {NAV_ITEMS.map((item, i) => {
          const isActive = pathname === item.href;
          return (
            <motion.li
              key={item.href}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06, duration: 0.3 }}
            >
              <Link
                href={item.href}
                onClick={onItemClick}
                className="block px-4 py-3 rounded-[var(--radius-card)] text-base font-medium transition-colors"
                style={{
                  color: isActive ? "var(--color-primary)" : "var(--color-text-muted)",
                  background: isActive ? "var(--color-glow-primary)" : "transparent",
                }}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            </motion.li>
          );
        })}
      </ul>
    </nav>
  );
}

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Full-height slide-in drawer for mobile navigation.
 */
export function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            style={{ zIndex: "var(--z-overlay)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Drawer panel */}
          <motion.aside
            className="fixed top-0 right-0 h-full w-72 glass border-l border-[var(--color-border-subtle)] p-8 flex flex-col gap-8"
            style={{ zIndex: "var(--z-modal)" }}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            aria-label="Mobile menu"
            role="dialog"
            aria-modal="true"
          >
            <button
              onClick={onClose}
              className="self-end p-2 rounded-[var(--radius-badge)] transition-colors hover:bg-[var(--color-bg-elevated)]"
              style={{ color: "var(--color-text-muted)" }}
              aria-label="Close menu"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 4l12 12M16 4L4 16" />
              </svg>
            </button>
            <Navigation variant="mobile" onItemClick={onClose} />
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
