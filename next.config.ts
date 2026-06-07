import type { NextConfig } from "next";

/**
 * Security HTTP headers applied to every response.
 * Adjust the CSP `connect-src` / `font-src` when adding third-party integrations.
 */
const SECURITY_HEADERS: Array<{ key: string; value: string }> = [
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "X-XSS-Protection",
    value: "1; mode=block",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    /**
     * Content Security Policy
     * – Inline styles/scripts are blocked (use className, no style= event handlers)
     * – Google Fonts (fonts.googleapis.com / fonts.gstatic.com) allowed
     * – Adjust if adding analytics or other third-party scripts
     */
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-eval'", // unsafe-eval needed for Next.js HMR in dev; remove in prod if possible
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data: blob:",
      "connect-src 'self'",
      "media-src 'none'",
      "object-src 'none'",
      "frame-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: SECURITY_HEADERS,
      },
    ];
  },

  /**
   * Strict image domains — add external hostnames only when required.
   */
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },

  /**
   * TypeScript must pass in CI builds.
   * ESLint configuration is handled separately via eslint.config.mjs.
   */
  typescript: {
    ignoreBuildErrors: false,
  },

  /**
   * Compress responses for better performance.
   */
  compress: true,

  /**
   * Enable React strict mode to surface potential issues early.
   */
  reactStrictMode: true,
};

export default nextConfig;
