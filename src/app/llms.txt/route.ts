import { services } from "@/content/services";
import { cofounder, founder, site } from "@/content/site";
import { posts } from "@/lib/blog";
import { postUrl, serviceUrl } from "@/lib/structured-data";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${site.name}`, "", `> ${site.summary}`, "",
    `- Website: ${site.url}`, `- Founder: ${founder.name} (${founder.linkedin})`, `- Founder portfolio: ${founder.portfolio}`, `- Co-founder: ${cofounder.name} (${cofounder.linkedin})`, "- Based in: Pakistan", "- Works with: clients in Pakistan and internationally",
    ...(site.email ? [`- Email: ${site.email}`] : []), `- WhatsApp: ${site.url}/chat`, `- Contact form: ${site.url}/contact`, `- About: ${site.url}/about`, `- Project planner: ${site.url}/start`, "",
    "## Services", "", ...services.map((s) => `- [${s.title}](${serviceUrl(s.slug)}): ${s.description} Includes ${s.capabilities.map((c) => c.name).join(", ")}.`), "",
    "## Articles", "", ...posts.map((p) => `- [${p.title}](${postUrl(p.slug)}): ${p.description}`), "",
    "## Questions and answers", "", ...services.flatMap((s) => s.faq.flatMap((f) => [`### ${f.q}`, "", f.a, ""])),
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
