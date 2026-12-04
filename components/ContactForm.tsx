"use client";

import { useState } from "react";
import Script from "next/script";
import { CONTACT_EMAIL, PHONE } from "@/lib/content";

export type Audience = "founder" | "board" | "resident" | "other";

// One-question triage so replies reach the right founder. The stored values
// (founder, board, resident, other) match the leads table; only labels change.
const AUDIENCES: { value: Audience; label: string }[] = [
  { value: "founder", label: "Firm Owner" },
  { value: "board", label: "Board Member" },
  { value: "resident", label: "Resident" },
  { value: "other", label: "Other" },
];

type Status = "idle" | "submitting" | "success" | "error";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

/**
 * Contact form (§5A). Posts to the edge API route /api/contact.
 * - Honeypot field ("company_url") — hidden from humans, silently drops bots.
 * - Cloudflare Turnstile injects a `cf-turnstile-response` token into the form.
 * - On any failure we surface the leadership@wameir.com mailto so no inquiry is lost.
 * The page is readable without JS; this form's submit needs JS + Turnstile, and
 * the mailto is always shown alongside as the graceful fallback.
 */
export default function ContactForm({
  defaultAudience = "other",
  source = "/",
}: {
  defaultAudience?: Audience;
  source?: string;
}) {
  const [audience, setAudience] = useState<Audience>(defaultAudience);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");
  const showsCompany = audience === "founder" || audience === "board";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      audience,
      name: String(fd.get("name") || ""),
      company: showsCompany ? String(fd.get("company") || "") : "",
      email: String(fd.get("email") || ""),
      phone: String(fd.get("phone") || ""),
      message: String(fd.get("message") || ""),
      source,
      // Honeypot — must stay empty.
      company_url: String(fd.get("company_url") || ""),
      // Turnstile token (auto-injected into the form by the widget).
      turnstileToken: String(fd.get("cf-turnstile-response") || ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        // Keep the server's message only when the visitor can act on it
        // (a missing field, the spam check, too many attempts); anything else
        // gets the general error line.
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(res.status === 400 || res.status === 429 ? data.error || "" : "");
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "");
    }
  }

  if (status === "success") {
    return (
      <div className="form" id="contact-form" data-status={status} role="status">
        <p className="form__success-title">Submission Received</p>
        <p className="form__success-body">
          A principal will review your inquiry and respond within one business day.
          For immediate assistance, please contact{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </div>
    );
  }

  return (
    <form
      className="form"
      id="contact-form"
      data-status={status}
      onSubmit={onSubmit}
      noValidate
    >
      {SITE_KEY && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js"
          async
          defer
        />
      )}

      <div className="form__audience" role="group" aria-label="Who is writing">
        {AUDIENCES.map((a) => (
          <button
            key={a.value}
            type="button"
            className={`form__seg${audience === a.value ? " is-active" : ""}`}
            aria-pressed={audience === a.value}
            onClick={() => setAudience(a.value)}
          >
            {a.label}
          </button>
        ))}
      </div>

      <div className="form__row">
        <label className="form__field">
          <span>Full name</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        {showsCompany && (
          <label className="form__field">
            <span>Firm or Association name</span>
            <input name="company" type="text" autoComplete="organization" />
          </label>
        )}
      </div>

      <div className="form__row">
        <label className="form__field">
          <span>Email address</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label className="form__field">
          <span>
            Phone number <em>(optional)</em>
          </span>
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
      </div>

      <label className="form__field">
        <span>Inquiry details</span>
        <textarea name="message" rows={4} required aria-describedby="message-hint" />
        <small className="form__hint" id="message-hint">
          A brief overview is sufficient. No financial data required at this stage.
        </small>
      </label>

      {/* Honeypot — visually hidden, off the tab order. Bots fill it; humans don't. */}
      <div aria-hidden="true" className="form__hp">
        <label>
          Company website
          <input name="company_url" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {SITE_KEY ? (
        <div className="cf-turnstile" data-sitekey={SITE_KEY} data-theme="light" />
      ) : (
        <p className="form__note">
          {/* Turnstile site key not configured yet (blocking #4). */}
          Spam protection activates once the Turnstile key is set in the environment.
        </p>
      )}

      {status === "error" && (
        <p className="form__error" role="alert">
          {error
            ? `${error} You can also contact us directly at`
            : "We encountered an error processing your submission. Please try again, or contact us directly at"}{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      )}

      <div className="form__actions">
        <button
          type="submit"
          className="btn btn--gold"
          data-cta="contact-submit"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Submitting..." : "Submit Securely"}
        </button>
        {/* The phone number joins this line once PHONE in lib/content is set. */}
        <span className="form__fallback">
          Direct contact:{" "}
          {PHONE && (
            <>
              <a href={`tel:${PHONE.replace(/[^\d+]/g, "")}`}>{PHONE}</a> /{" "}
            </>
          )}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </span>
      </div>
      <p className="form__trust">
        Submissions are confidential and reviewed exclusively by our principals.
      </p>
    </form>
  );
}
