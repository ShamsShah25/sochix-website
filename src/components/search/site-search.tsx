"use client";

import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { search, type SearchItem } from "@/lib/search";

/** Searches the whole site in the browser. The list loads the first time it is opened. Ctrl or Command and K opens it too. */
export function SiteSearch() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const [items, setItems] = useState<SearchItem[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [at, setAt] = useState(0);
  const loading = useRef(false);

  async function open() {
    if (dialog.current?.open) return;
    dialog.current?.showModal(); field.current?.select();
    if (items || loading.current) return;
    loading.current = true; setFailed(false);
    try { const r = await fetch("/search.json"); if (!r.ok) throw new Error(); setItems(await r.json()); } catch { setFailed(true); } finally { loading.current = false; }
  }
  const opener = useRef(open);
  useEffect(() => { opener.current = open; });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); opener.current(); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const suggestions = items?.filter((i) => ["/start", "/services", "/blog", "/contact"].includes(i.href)) ?? [];
  const typed = query.trim() !== "";
  const results = typed && items ? search(items, query) : suggestions;
  const close = () => dialog.current?.close();
  const visit = (href: string) => { close(); setQuery(""); setAt(0); router.push(href); };

  return (
    <>
      <button type="button" onClick={open} aria-keyshortcuts="Control+K Meta+K" className="grid size-11 place-items-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white"><Search className="size-5" aria-hidden="true" /><span className="sr-only">Search the site</span></button>
      <dialog ref={dialog} aria-label="Search the site" onClick={(e) => { if (e.target === e.currentTarget) close(); }} className="mx-auto mt-[12vh] w-[min(40rem,calc(100vw-2rem))] max-w-none overflow-hidden rounded-2xl border border-white/20 bg-raise p-0 text-white shadow-2xl shadow-black/70 backdrop:bg-night/80">
        <div className="flex items-center gap-3 border-b border-white/12 pl-5 pr-3">
          <Search className="size-5 shrink-0 text-soft" aria-hidden="true" />
          <input ref={field} type="text" role="combobox" aria-expanded={results.length > 0} aria-controls="search-results" aria-activedescendant={results[at] ? `result-${at}` : undefined} aria-label="Search" autoComplete="off" placeholder="Search services, articles and answers" value={query}
            onChange={(e) => { setQuery(e.target.value); setAt(0); }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (results.length) setAt((at + (e.key === "ArrowDown" ? 1 : results.length - 1)) % results.length); }
              else if (e.key === "Enter" && results[at]) { e.preventDefault(); visit(results[at].href); }
            }}
            className="min-h-16 w-full bg-transparent text-lg outline-none placeholder:text-soft" />
          <button type="button" onClick={close} className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-white/10"><X className="size-5" aria-hidden="true" /><span className="sr-only">Close search</span></button>
        </div>
        <div className="max-h-[55vh] overflow-y-auto p-2">
          <ul id="search-results" role="listbox" aria-label="Results">
            {results.map((r, i) => (
              <li key={r.href + r.title} id={`result-${i}`} role="option" aria-selected={i === at} onPointerMove={() => setAt(i)} onClick={() => visit(r.href)} className={`flex cursor-pointer items-baseline justify-between gap-5 rounded-xl px-4 py-3 ${i === at ? "bg-white/10" : ""}`}>
                <span className="min-w-0"><span className="block font-medium">{r.title}</span>{typed && <span className="block truncate text-[0.9375rem] text-soft">{r.text}</span>}</span><span className="shrink-0 text-sm text-soft">{r.kind}</span>
              </li>
            ))}
          </ul>
          <p role="status" className="px-4 py-5 text-soft empty:hidden">{failed ? "Search couldn't load. Close it and try again." : !items ? "Loading…" : typed && results.length === 0 ? "Nothing found. Try a shorter or different word." : ""}</p>
        </div>
      </dialog>
    </>
  );
}
