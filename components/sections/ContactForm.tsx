"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { CONTACT_API_ENDPOINT } from "@/lib/constants";
import type { ContactFormStatus } from "@/types";

const FormSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Max 100 characters"),
  email: z.string().email("Enter a valid email address").max(254, "Max 254 characters"),
  subject: z.string().min(1, "Subject is required").max(200, "Max 200 characters"),
  message: z.string().min(10, "Minimum 10 characters").max(2000, "Max 2000 characters"),
});

type FormValues = z.infer<typeof FormSchema>;

interface FieldProps {
  label: string;
  id: string;
  error?: string;
  children: React.ReactNode;
}

function Field({ label, id, error, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-sm font-medium"
        style={{ color: "var(--color-text-muted)" }}
      >
        {label}
      </label>
      {children}
      <AnimatePresence mode="wait">
        {error && (
          <motion.p
            key="error"
            id={`${id}-error`}
            role="alert"
            className="text-xs"
            style={{ color: "var(--color-danger)" }}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const inputBase =
  "w-full rounded-[var(--radius-card)] px-4 py-3 text-sm transition-all border focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]";

function inputStyle(hasError: boolean): React.CSSProperties {
  return {
    background: "var(--color-bg-elevated)",
    color: "var(--color-text)",
    borderColor: hasError ? "var(--color-danger)" : "var(--color-border-subtle)",
  };
}

/**
 * Client-side contact form with react-hook-form + Zod validation.
 * Submits to the /api/contact endpoint and shows success/error feedback.
 */
export function ContactForm() {
  const [status, setStatus] = useState<ContactFormStatus>("idle");
  const [serverMessage, setServerMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
  });

  const onSubmit = async (data: FormValues) => {
    setStatus("submitting");
    setServerMessage("");

    try {
      const res = await fetch(CONTACT_API_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = (await res.json()) as { success: boolean; message?: string; error?: string };

      if (res.ok && json.success) {
        setStatus("success");
        setServerMessage(json.message ?? "Message sent!");
        reset();
      } else {
        setStatus("error");
        setServerMessage(json.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setServerMessage("Network error. Please check your connection and try again.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Contact form"
      className="flex flex-col gap-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" id="name" error={errors.name?.message}>
          <input
            id="name"
            type="text"
            autoComplete="name"
            className={inputBase}
            style={inputStyle(!!errors.name)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
        </Field>

        <Field label="Email" id="email" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={inputBase}
            style={inputStyle(!!errors.email)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
        </Field>
      </div>

      <Field label="Subject" id="subject" error={errors.subject?.message}>
        <input
          id="subject"
          type="text"
          className={inputBase}
          style={inputStyle(!!errors.subject)}
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? "subject-error" : undefined}
          {...register("subject")}
        />
      </Field>

      <Field label="Message" id="message" error={errors.message?.message}>
        <textarea
          id="message"
          rows={6}
          className={`${inputBase} resize-y`}
          style={inputStyle(!!errors.message)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
      </Field>

      {/* Status feedback */}
      <AnimatePresence mode="wait">
        {status === "success" && (
          <motion.div
            key="success"
            role="status"
            aria-live="polite"
            className="rounded-[var(--radius-card)] px-4 py-3 text-sm border"
            style={{
              background: "var(--color-glow-accent)",
              borderColor: "var(--color-accent)",
              color: "var(--color-accent)",
            }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            ✓ {serverMessage}
          </motion.div>
        )}
        {status === "error" && (
          <motion.div
            key="error"
            role="alert"
            className="rounded-[var(--radius-card)] px-4 py-3 text-sm border"
            style={{
              background: "rgba(248,113,113,0.08)",
              borderColor: "var(--color-danger)",
              color: "var(--color-danger)",
            }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            ✕ {serverMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}
