export type SearchItem = { title: string; text: string; href: string; kind: "Page" | "Service" | "Article" | "Answer" };

/** Every word must appear. Matches in the title come first. */
export function search(items: SearchItem[], query: string, limit = 8) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  return items
    .map((item, order) => {
      const title = item.title.toLowerCase(), all = `${title} ${item.text.toLowerCase()} ${item.kind.toLowerCase()}`;
      return { item, order, score: words.every((w) => all.includes(w)) ? 1 + words.reduce((n, w) => n + (title.startsWith(w) ? 4 : title.includes(w) ? 3 : 0), 0) : 0 };
    })
    .filter((r) => r.score > 0).sort((a, b) => b.score - a.score || a.order - b.order).slice(0, limit).map((r) => r.item);
}
