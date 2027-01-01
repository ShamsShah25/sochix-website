import { services } from "@/content/services";
import { posts } from "@/lib/blog";
import type { SearchItem } from "@/lib/search";

export const dynamic = "force-static";

export function GET() {
  const items: SearchItem[] = [
    { kind: "Page", title: "Plan your project", text: "Start, quote, price, brief, hire, four steps", href: "/start" },
    { kind: "Page", title: "About SochiX", text: "Company, team, founder, co-founder, vision, mission", href: "/about" },
    { kind: "Page", title: "All services", text: "What we do", href: "/services" },
    { kind: "Page", title: "Blog", text: "Articles and advice", href: "/blog" },
    { kind: "Page", title: "Contact", text: "Email, WhatsApp, message, form", href: "/contact" },
    ...services.map((s): SearchItem => ({ kind: "Service", title: s.title, text: `${s.description} ${s.capabilities.map((c) => c.name).join(", ")} ${s.stack.join(", ")}`, href: `/services/${s.slug}` })),
    ...posts.map((p): SearchItem => ({ kind: "Article", title: p.title, text: `${p.description} ${p.headings.map((h) => h.text).join(", ")}`, href: `/blog/${p.slug}` })),
    ...services.flatMap((s) => s.faq.map((f): SearchItem => ({ kind: "Answer", title: f.q, text: f.a, href: `/services/${s.slug}#questions` }))),
    { kind: "Page", title: "Privacy Policy", text: "Data, cookies", href: "/privacy-policy" },
    { kind: "Page", title: "Terms & Conditions", text: "Legal", href: "/terms" },
  ];
  return Response.json(items, { headers: { "X-Robots-Tag": "noindex" } });
}
