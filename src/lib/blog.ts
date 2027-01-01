import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { Marked } from "marked";
import { isPhoto, type PhotoName } from "@/content/photos";
import { serviceLinks, type ServiceSlug } from "@/content/service-links";

export type PostSummary = { slug: string; title: string; description: string; date: string; service: ServiceSlug; topic: string; photo: PhotoName; minutes: number };
export type Post = PostSummary & { html: string; headings: { id: string; text: string }[]; words: number };

const DIR = path.join(process.cwd(), "content/blog");
const WORDS_PER_MINUTE = 220;

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const toId = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");

/** Turns one Markdown file into a post. Throws on a mistake, so a broken post stops the build instead of going live. */
export function parsePost(slug: string, source: string): Post {
  const [, head, body] = source.replace(/\r\n/g, "\n").match(/^---\n([\s\S]+?)\n---\n([\s\S]+)$/) ?? [];
  if (!head) throw new Error(`${slug}.md must start with its details between two --- lines.`);
  const meta = Object.fromEntries(head.split("\n").filter(Boolean).map((line) => {
    const at = line.indexOf(":");
    return [line.slice(0, at).trim(), line.slice(at + 1).trim().replace(/^"(.*)"$/, "$1")];
  }));
  for (const key of ["title", "description", "date", "service", "photo"]) if (!meta[key]) throw new Error(`${slug}.md has no ${key}.`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date) || Number.isNaN(Date.parse(meta.date))) throw new Error(`${slug}.md needs a date like 2027-01-31.`);
  const service = serviceLinks.find((s) => s.slug === meta.service);
  if (!service) throw new Error(`${slug}.md names an unknown service: ${meta.service}.`);

  if (!isPhoto(meta.photo)) throw new Error(`${slug}.md names an unknown photo: ${meta.photo}. See src/content/photos.ts.`);

  const headings: Post["headings"] = [];
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth, text }) {
        const inner = this.parser.parseInline(tokens);
        if (depth !== 2) return `<h${depth}>${inner}</h${depth}>`;
        let id = toId(text);
        if (headings.some((h) => h.id === id)) id += `-${headings.length}`;
        headings.push({ id, text });
        return `<h2 id="${escape(id)}">${inner}</h2>`;
      },
      link({ href, tokens }) {
        const out = /^https?:/.test(href);
        return `<a href="${escape(href)}"${out ? ' target="_blank" rel="noopener"' : ""}>${this.parser.parseInline(tokens)}</a>`;
      },
      // Posts are Markdown only.
      html: ({ text }) => escape(text),
    },
  });
  const html = marked.parse(body, { async: false });
  const words = body.split(/\s+/).filter(Boolean).length;
  return { slug, title: meta.title, description: meta.description, date: meta.date, service: service.slug, topic: service.title, photo: meta.photo, words, minutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)), html, headings };
}

/** Newest first. Posts on the same day are in order of file name. */
export const posts: Post[] = readdirSync(DIR).filter((f) => f.endsWith(".md")).sort()
  .map((f) => parsePost(f.slice(0, -3), readFileSync(path.join(DIR, f), "utf8")))
  .sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const summary = ({ slug, title, description, date, service, topic, photo, minutes }: Post): PostSummary => ({ slug, title, description, date, service, topic, photo, minutes });
/** Same topic first, then the newest. */
export const relatedPosts = (post: Post, count = 3) => posts.filter((p) => p.slug !== post.slug).sort((a, b) => Number(b.service === post.service) - Number(a.service === post.service)).slice(0, count);
