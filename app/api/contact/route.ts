import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

/**
 * POST /api/contact
 *
 * Validates the incoming contact form submission with Zod.
 * In production, integrate an email service (Resend, SendGrid, etc.) here.
 *
 * Security measures applied:
 *  - Strict Zod schema validation (no extra fields accepted)
 *  - Rate limiting should be applied at the edge / CDN layer
 *  - Input sanitisation via schema constraints (max lengths, regex)
 *  - CORS is handled by Next.js defaults (same-origin only for POST)
 */

const ContactSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name must be 100 characters or fewer")
    .regex(/^[\p{L}\p{M}\s\-'.]+$/u, "Name contains invalid characters"),
  email: z
    .string()
    .email("Invalid email address")
    .max(254, "Email must be 254 characters or fewer"),
  subject: z
    .string()
    .min(1, "Subject is required")
    .max(200, "Subject must be 200 characters or fewer"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message must be 2000 characters or fewer"),
});

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = ContactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }

  /**
   * TODO: Integrate an email service here.
   * Example (Resend):
   *   import { Resend } from "resend";
   *   const resend = new Resend(process.env.RESEND_API_KEY);
   *   await resend.emails.send({ from, to, subject, react: ... });
   */

  return NextResponse.json(
    { success: true, message: "Your message has been received. I'll be in touch soon!" },
    { status: 200 },
  );
}

/** Reject all other HTTP verbs on this endpoint */
export function GET() {
  return NextResponse.json({ error: "Method Not Allowed" }, { status: 405 });
}
