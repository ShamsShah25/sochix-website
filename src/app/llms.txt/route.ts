import { services } from "@/content/services";
import { cofounder, founder, site } from "@/content/site";
import { serviceUrl } from "@/lib/structured-data";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${site.name}`, "", `> ${site.summary}`, "",
    `- Website: ${site.url}`, `- Founder: ${founder.name} (${founder.linkedin})`, `- Founder portfolio: ${founder.portfolio}`, `- Co-founder: ${cofounder.name} (${cofounder.linkedin})`, "- Based in: Pakistan", "- Works with: clients in Pakistan and internationally",
    ...(site.email ? [`- Email: ${site.email}`] : []), `- WhatsApp: +${site.whatsapp.number}`, `- Contact form: ${site.url}/contact`, `- About: ${site.url}/about`, "",
    "## Services", "", ...services.map((s) => `- [${s.title}](${serviceUrl(s.slug)}): ${s.description} Includes ${s.capabilities.map((c) => c.name).join(", ")}.`), "",
    "## Questions and answers", "", ...services.flatMap((s) => s.faq.flatMap((f) => [`### ${f.q}`, "", f.a, ""])),
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
