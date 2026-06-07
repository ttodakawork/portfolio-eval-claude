"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Navigation, MobileDrawer } from "./Navigation";
import { SITE_META } from "@/lib/constants";

/**
 * Sticky site header with scroll-aware glass blur and mobile hamburger menu.
 * Renders with the highest z-index to float above page content.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        className="fixed top-0 inset-x-0 transition-all duration-[var(--duration-slow)]"
        style={{ zIndex: "var(--z-header)" }}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div
          className={`transition-all duration-[var(--duration-slow)] ${
            scrolled ? "glass border-b border-[var(--color-border-subtle)]" : "bg-transparent"
          }`}
        >
          <div className="container-page flex items-center justify-between h-16">
            {/* Logo / wordmark */}
            <Link
              href="/"
              className="font-mono font-bold text-lg tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded"
              aria-label={`${SITE_META.name} — Home`}
            >
              <span style={{ color: "var(--color-primary)" }}>{"{"}</span>
              <span style={{ color: "var(--color-text)" }}>dev</span>
              <span style={{ color: "var(--color-primary)" }}>{"}"}</span>
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:block">
              <Navigation variant="desktop" />
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 rounded-[var(--radius-badge)] transition-colors hover:bg-[var(--color-bg-elevated)]"
              style={{ color: "var(--color-text-muted)" }}
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-haspopup="dialog"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 22 22"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M3 6h16M3 11h16M3 16h16" />
              </svg>
            </button>
          </div>
        </div>
      </motion.header>

      <MobileDrawer isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
