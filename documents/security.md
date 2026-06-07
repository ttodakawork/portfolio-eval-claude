# Security Measures

## HTTP Security Headers (next.config.ts)

| Header                      | Value                                          | Purpose                         |
| --------------------------- | ---------------------------------------------- | ------------------------------- |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` | Force HTTPS for 2 years         |
| `X-Content-Type-Options`    | `nosniff`                                      | Prevent MIME-type sniffing      |
| `X-Frame-Options`           | `SAMEORIGIN`                                   | Clickjacking protection         |
| `X-XSS-Protection`          | `1; mode=block`                                | Legacy XSS filter               |
| `Referrer-Policy`           | `strict-origin-when-cross-origin`              | Limit referer leakage           |
| `Permissions-Policy`        | Blocks camera, mic, geolocation, FLoC          | Restrict browser feature access |
| `Content-Security-Policy`   | See below                                      | XSS/injection mitigation        |

### CSP Policy Details

```
default-src 'self'
script-src 'self' 'unsafe-eval'   ← unsafe-eval for Next.js HMR; remove in static deploy
style-src 'self' 'unsafe-inline' https://fonts.googleapis.com
font-src 'self' https://fonts.gstatic.com
img-src 'self' data: blob:
connect-src 'self'
media-src 'none'
object-src 'none'
frame-src 'none'
base-uri 'self'
form-action 'self'
```

**Note for production:** When deploying to a CDN (Vercel/Netlify), replace `unsafe-eval` with a nonce-based approach or remove it if HMR is not needed. Vercel automatically injects nonces via the `@next/csp` integration.

---

## API Route Security (/api/contact)

- **Input validation:** Zod schema with strict constraints (max lengths, regex for name)
- **No extra fields accepted:** `z.object(...)` rejects unknown keys by default
- **HTTP verb restriction:** `GET` returns 405; only `POST` is handled
- **No data persistence:** The endpoint is stateless (no DB writes, no file writes)
- **Rate limiting:** Not implemented in-code; delegate to edge layer (Vercel rate limiting, Cloudflare rules, or `@upstash/ratelimit`)

---

## Markdown Rendering (XSS Prevention)

The only place `dangerouslySetInnerHTML` is used is `components/sections/MarkdownContent.tsx`.

The HTML string passed to it goes through this pipeline:

1. `gray-matter` — parses frontmatter, returns raw Markdown body
2. `remark().use(remarkHtml, { sanitize: true })` — converts Markdown to HTML with built-in sanitisation that strips `<script>`, inline event handlers (`onclick`, etc.), and dangerous `href` values

This is appropriate for **controlled content** (our own `content/*.md` files). If user-supplied Markdown is ever added (e.g. blog comments), switch to `rehype-sanitize` with a strict allowlist.

---

## Form Security

- `noValidate` on form elements prevents browser's built-in validation from bypassing Zod
- Email field uses `type="email"` for mobile UX only; real validation is in Zod
- ARIA attributes (`aria-invalid`, `aria-describedby`) are set dynamically, not hardcoded
- No `autocomplete="off"` — password managers and autofill are intentionally allowed for accessibility

---

## Dependency Security

Run `npm audit` regularly. The 2 moderate vulnerabilities present at project creation are in dev dependencies and do not affect the production bundle. Address with `npm audit fix` as updates become available.

---

## Privacy

- No analytics, tracking pixels, or third-party scripts are included
- No cookies are set
- No personal data is collected (contact form submissions are not persisted)
- Social links open in a new tab with `rel="noopener noreferrer"` to prevent opener access
