/**
 * Application-wide constants.
 * Change values here and they propagate everywhere — never hardcode strings inline.
 */

import type { NavItem, Project } from "@/types";

/* ─────────────────────────────────────────────
   Site Metadata
   ───────────────────────────────────────────── */

export const SITE_META = {
  name: "Dev Portfolio",
  title: "Takeshi T. | Senior Frontend Engineer",
  description:
    "Senior Frontend Engineer specialising in Next.js, TypeScript, and AI-integrated development. Building performant, accessible, and sensational web experiences.",
  url: "https://portfolio.example.com",
  twitterHandle: "@dev_portfolio",
} as const;

/* ─────────────────────────────────────────────
   Navigation
   ───────────────────────────────────────────── */

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Experience", href: "/experience" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

/* ─────────────────────────────────────────────
   Projects (managed here for easy AI updates)
   ───────────────────────────────────────────── */

export const PROJECTS: Project[] = [
  {
    id: "project-a",
    title: "Project A — Global EC Frontend Platform",
    description:
      "Greenfield frontend rebuild for a high-traffic e-commerce platform serving millions of monthly active users across multiple regions.",
    role: "Full-Stack Engineer (Frontend Lead)",
    tags: ["Next.js", "TypeScript", "Performance"],
    highlights: [
      "Achieved Lighthouse Performance ≥ 95 through aggressive code-splitting and image optimisation",
      "Implemented Next.js App Router with granular ISR caching strategy",
      "Stripe payment integration with PCI-DSS-compliant token handling",
      "Reduced Time-to-Interactive by 40% vs the legacy implementation",
    ],
  },
  {
    id: "project-b",
    title: "Project B — AI-Powered Content Dashboard",
    description:
      "Internal dashboard enabling non-technical marketing teams to manage content with AI-assisted copy generation and real-time preview.",
    role: "Frontend Lead Engineer",
    tags: ["React", "TypeScript", "AI", "Next.js"],
    highlights: [
      "Integrated OpenAI GPT-4o and Anthropic Claude APIs with streaming UI responses",
      "Built multi-agent orchestration layer for automated content review and SEO scoring",
      "Implemented role-based access control (RBAC) with Supabase RLS policies",
      "Deployed Playwright E2E suite covering 80+ critical user flows",
    ],
  },
  {
    id: "project-c",
    title: "Project C — Interactive Campaign Microsite",
    description:
      "Award-winning campaign microsite with immersive 3D and particle-driven animations, built for a global consumer-goods brand launch.",
    role: "Frontend Engineer",
    tags: ["WebGL", "React", "TypeScript"],
    highlights: [
      "WebGL scene rendered via Three.js with custom GLSL shader effects",
      "GSAP ScrollTrigger orchestrated multi-layer parallax and reveal sequences",
      "Headless CMS integration (WordPress REST API) for fully editable hero content",
      "Delivered sub-2s FCP on mobile 4G through aggressive asset prioritisation",
    ],
  },
  {
    id: "project-d",
    title: "Project D — Next.js 15 → 16 Migration",
    description:
      "Major version migration of a large-scale monorepo serving global brand frontends, modernising the App Router architecture and type layer.",
    role: "Frontend Lead Engineer",
    tags: ["Next.js", "TypeScript", "Performance", "E2E"],
    highlights: [
      "Zero-downtime migration strategy with feature-flag gating for incremental rollout",
      "TypeScript v5.9.3 strict-mode adoption: eliminated 400+ implicit `any` occurrences",
      "Playwright regression suite prevented 12 breaking changes from reaching production",
      "Bundle size reduced by 18 % through React Server Component migration",
    ],
  },
];

/* ─────────────────────────────────────────────
   Social / External Links
   ───────────────────────────────────────────── */

export const SOCIAL_LINKS = {
  github: "https://github.com/",
  linkedin: "https://linkedin.com/in/",
} as const;

/* ─────────────────────────────────────────────
   Contact API
   ───────────────────────────────────────────── */

export const CONTACT_API_ENDPOINT = "/api/contact";
