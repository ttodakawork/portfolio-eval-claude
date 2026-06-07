"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { GradientText } from "@/components/ui/GradientText";
import { Button } from "@/components/ui/Button";
import { staggerContainer, staggerItem, fadeIn } from "@/lib/motion";

/** Typing effect hook — cycles through an array of strings */
function useTypingEffect(words: string[], speed = 90, pause = 1800) {
  const [displayed, setDisplayed] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          setDisplayed(current.slice(0, charIndex + 1));
          if (charIndex + 1 === current.length) {
            setTimeout(() => setDeleting(true), pause);
          } else {
            setCharIndex((c) => c + 1);
          }
        } else {
          setDisplayed(current.slice(0, charIndex - 1));
          if (charIndex - 1 === 0) {
            setDeleting(false);
            setCharIndex(0);
            setWordIndex((w) => (w + 1) % words.length);
          } else {
            setCharIndex((c) => c - 1);
          }
        }
      },
      deleting ? speed / 2 : speed,
    );
    return () => clearTimeout(timeout);
  }, [charIndex, deleting, wordIndex, words, speed, pause]);

  return displayed;
}

const TYPING_WORDS = [
  "Next.js Architect",
  "TypeScript Expert",
  "AI Integration Engineer",
  "Performance Obsessive",
  "UI/UX Craftsman",
];

/**
 * Full-viewport hero section with animated dot-grid background,
 * typing effect, and staggered content reveal.
 */
export function HeroSection() {
  const typedText = useTypingEffect(TYPING_WORDS);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  /* Animated particle grid drawn on canvas */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let t = 0;
    const COLS = 24;
    const ROWS = 14;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cellW = canvas.width / COLS;
      const cellH = canvas.height / ROWS;

      for (let col = 0; col <= COLS; col++) {
        for (let row = 0; row <= ROWS; row++) {
          const x = col * cellW;
          const y = row * cellH;
          const wave = Math.sin(t * 0.6 + col * 0.4 + row * 0.3);
          const alpha = (wave + 1) / 2;
          const radius = 1 + alpha * 1.5;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(34, 211, 238, ${alpha * 0.35})`;
          ctx.fill();
        }
      }

      t += 0.025;
      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      className="relative min-h-dvh flex items-center overflow-hidden"
      aria-label="Hero — introduction"
    >
      {/* Animated particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      />

      {/* Radial gradient vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, transparent 40%, var(--color-bg-base) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="container-page relative w-full pt-24 pb-16">
        <motion.div
          className="max-w-3xl"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow */}
          <motion.p
            variants={staggerItem}
            className="font-mono text-sm tracking-widest uppercase mb-6"
            style={{ color: "var(--color-primary)" }}
          >
            {"<"} Senior Frontend Engineer {"/>"}
          </motion.p>

          {/* Main heading */}
          <motion.h1
            variants={staggerItem}
            className="text-5xl font-extrabold leading-none tracking-tight sm:text-6xl lg:text-7xl mb-6"
            style={{ color: "var(--color-text)" }}
          >
            Crafting
            <br />
            <GradientText variant="primary" animate>
              Sensational
            </GradientText>
            <br />
            Web Experiences
          </motion.h1>

          {/* Typing effect sub-heading */}
          <motion.div
            variants={staggerItem}
            className="flex items-center gap-2 mb-8 font-mono text-lg"
            style={{ color: "var(--color-text-muted)" }}
            aria-live="polite"
            aria-atomic="true"
          >
            <span>{typedText}</span>
            <span
              className="inline-block w-0.5 h-5 animate-pulse"
              style={{ background: "var(--color-primary)" }}
              aria-hidden="true"
            />
          </motion.div>

          {/* Description */}
          <motion.p
            variants={staggerItem}
            className="max-w-xl text-base leading-relaxed mb-10"
            style={{ color: "var(--color-text-muted)" }}
          >
            Specialising in <strong style={{ color: "var(--color-text)" }}>Next.js</strong>,{" "}
            <strong style={{ color: "var(--color-text)" }}>TypeScript</strong>, and{" "}
            <strong style={{ color: "var(--color-text)" }}>AI integration</strong> — building
            high-performance, accessible, and beautifully crafted digital products.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={staggerItem} className="flex flex-wrap gap-4">
            <Button as="link" href="/projects" size="lg" variant="primary">
              View Projects
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Button>
            <Button as="link" href="/contact" size="lg" variant="outline">
              Get in Touch
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.5 }}
          aria-hidden="true"
        >
          <span
            className="font-mono text-xs tracking-widest uppercase"
            style={{ color: "var(--color-text-subtle)" }}
          >
            scroll
          </span>
          <motion.div
            className="w-px h-10"
            style={{ background: "linear-gradient(to bottom, var(--color-primary), transparent)" }}
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </section>
  );
}
