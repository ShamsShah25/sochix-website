"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { PostCard } from "@/components/blog/post-card";
import type { PostSummary } from "@/lib/blog";

export function PostBrowser({ posts }: { posts: PostSummary[] }) {
  const [topic, setTopic] = useState("All");
  const [query, setQuery] = useState("");
  const topics = ["All", ...new Set(posts.map((p) => p.topic))];
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = posts.filter((p) => (topic === "All" || p.topic === topic) && words.every((w) => `${p.title} ${p.description} ${p.topic}`.toLowerCase().includes(w)));
  const filtered = topic !== "All" || words.length > 0;
  return (
    <>
      <div className="flex flex-col gap-4 border-y border-white/12 py-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Topic" className="flex flex-wrap gap-2">
          {topics.map((t) => <button key={t} type="button" aria-pressed={t === topic} onClick={() => setTopic(t)} className={`min-h-11 rounded-full px-4 text-[0.9375rem] font-medium transition-colors ${t === topic ? "bg-white text-night" : "bg-white/8 text-soft hover:bg-white/15 hover:text-white"}`}>{t}</button>)}
        </div>
        <label className="relative block lg:w-72">
          <span className="sr-only">Search articles</span><Search className="pointer-events-none absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-soft" aria-hidden="true" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search articles" className="min-h-11 w-full rounded-full border border-white/25 bg-night/70 pl-11 pr-4 placeholder:text-soft hover:border-white/50" />
        </label>
      </div>
      <p role="status" className="sr-only">{found.length === 1 ? "1 article" : `${found.length} articles`}</p>
      {found.length > 0
        ? <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">{found.map((p, i) => <li key={p.slug} className={!filtered && i === 0 ? "sm:col-span-2 lg:col-span-3" : ""}><PostCard post={p} featured={!filtered && i === 0} heading="h2" /></li>)}</ul>
        : <div className="py-20"><h2 className="text-h3">No articles match</h2><p className="mt-2 text-soft">Try another word or topic.</p><button type="button" onClick={() => { setQuery(""); setTopic("All"); }} className="mt-4 min-h-11 font-semibold text-ice underline underline-offset-4">Show all articles</button></div>}
    </>
  );
}
