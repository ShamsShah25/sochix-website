import "server-only";
import { SERVICE_OPTIONS, type ContactInput } from "@/lib/contact";

/** Optional email alert through Resend. The message is already saved, so a failure here is logged and never shown to the visitor. */
export async function notify(m: ContactInput, id: string) {
  const { RESEND_API_KEY: key, CONTACT_TO_EMAIL: to, CONTACT_FROM_EMAIL: from } = process.env;
  if (!key || !to || !from) return;
  const service = SERVICE_OPTIONS.find((o) => o.value === m.service)?.label ?? m.service;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json", "idempotency-key": `contact-${id}` },
      body: JSON.stringify({
        from, to: [to], reply_to: m.email,
        subject: `New enquiry: ${service} from ${m.name}`,
        text: `Name: ${m.name}\nEmail: ${m.email}\nCompany: ${m.company || "Not given"}\nService: ${service}\n\n${m.message}\n\nMessage ${id}, sent from the SochiX website.`,
      }),
      signal: AbortSignal.timeout(8_000),
    });
    if (!response.ok) console.error(`Email alert for message ${id} failed with status ${response.status}`);
  } catch (e) {
    console.error(`Email alert for message ${id} failed:`, e instanceof Error ? e.message : "unknown error");
  }
}
