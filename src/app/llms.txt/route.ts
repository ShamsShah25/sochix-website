import { faq } from "@/content/faq";
import { services } from "@/content/services";
import { founder, site } from "@/content/site";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${site.name}`, "", `> ${site.summary}`, "",
    `- Website: ${site.url}`, `- Founder: ${founder.name} (${founder.linkedin})`, `- Based in: Pakistan`, `- Works with: clients in Pakistan and internationally`,
    ...(site.email ? [`- Email: ${site.email}`] : []), `- Contact form: ${site.url}/#contact`, "",
    "## Services", "", ...services.map((s) => `- [${s.title}](${site.url}/#${s.slug}): ${s.description} Includes ${s.capabilities.join(", ")}.`), "",
    "## Questions and answers", "", ...faq.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
