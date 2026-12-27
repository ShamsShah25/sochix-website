import { serviceLinks } from "@/content/service-links";

/** One set of rules for the browser and the server. The server's result is the one that counts. */
export const LIMITS = { name: 100, email: 254, company: 120, message: 4000, messageMin: 20 };

export const SERVICE_OPTIONS = [...serviceLinks.map((s) => ({ value: s.slug as string, label: s.title })), { value: "not-sure", label: "Not sure yet" }];

export type ContactInput = { name: string; email: string; company: string; service: string; message: string };
export type ContactField = keyof ContactInput;
export type ContactErrors = Partial<Record<ContactField, string>>;

const EMAIL = /^[^\s@<>()",;:\\]+@[^\s@<>()",;:\\]+\.[a-z]{2,}$/i;

/** Drops control characters. Single-line fields also lose line breaks, so nothing can be injected into an email header. */
export function clean(value: unknown, multiline = false) {
  if (typeof value !== "string") return "";
  const text = value.normalize("NFC").replace(/\r\n?/g, "\n");
  return multiline
    ? text.replace(/[^\P{Cc}\n\t]/gu, "").trim()
    : text.replace(/\p{Cc}+/gu, " ").replace(/ {2,}/g, " ").trim();
}

export function validateContact(raw: unknown): { data: ContactInput; errors: ContactErrors; ok: boolean } {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const data: ContactInput = {
    name: clean(r.name),
    email: clean(r.email),
    company: clean(r.company),
    service: clean(r.service),
    message: clean(r.message, true),
  };
  const errors: ContactErrors = {};
  if (!data.name) errors.name = "Enter your name.";
  else if (data.name.length > LIMITS.name) errors.name = `Keep your name under ${LIMITS.name} characters.`;
  if (!data.email) errors.email = "Enter your email address.";
  else if (data.email.length > LIMITS.email || !EMAIL.test(data.email)) errors.email = "Enter an email address like name@example.com.";
  if (data.company.length > LIMITS.company) errors.company = `Keep the company name under ${LIMITS.company} characters.`;
  if (!SERVICE_OPTIONS.some((o) => o.value === data.service)) errors.service = "Choose a service.";
  if (!data.message) errors.message = "Tell us about your project.";
  else if (data.message.length < LIMITS.messageMin) errors.message = `Add a little more detail (at least ${LIMITS.messageMin} characters).`;
  else if (data.message.length > LIMITS.message) errors.message = `Keep the description under ${LIMITS.message} characters.`;
  return { data, errors, ok: Object.keys(errors).length === 0 };
}
