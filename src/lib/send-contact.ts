import type { ContactErrors, ContactInput } from "@/lib/contact";

export type SendResult = { ok: true } | { ok: false; errors?: ContactErrors; failure?: string };

/** Used by the contact form and the project planner. `openedAt` is when the form appeared, from performance.now(). */
export async function sendContact(values: ContactInput & { website?: string }, openedAt: number): Promise<SendResult> {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...values, elapsed: Math.round(performance.now() - openedAt) }),
      signal: AbortSignal.timeout(20_000),
    });
    const result = await response.json().catch(() => ({}));
    if (response.ok && result.ok) return { ok: true };
    return result.errors ? { ok: false, errors: result.errors } : { ok: false, failure: result.error ?? "Your message wasn't sent. Please try again in a minute." };
  } catch {
    return { ok: false, failure: "We couldn't confirm your message was sent. Check your connection and try again." };
  }
}
