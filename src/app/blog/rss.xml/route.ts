import { site } from "@/content/site";
import { posts } from "@/lib/blog";
import { postUrl } from "@/lib/structured-data";

export const dynamic = "force-static";
const xml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = posts.map((p) => `<item><title>${xml(p.title)}</title><link>${postUrl(p.slug)}</link><guid>${postUrl(p.slug)}</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><category>${xml(p.topic)}</category><description>${xml(p.description)}</description></item>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${site.name} blog</title><link>${site.url}/blog</link><atom:link href="${site.url}/blog/rss.xml" rel="self" type="application/rss+xml"/><description>Practical technology advice from ${site.name}</description><language>en</language>${items}</channel></rss>`, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
