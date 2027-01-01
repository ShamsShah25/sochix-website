"use client";

import { useRef, useState } from "react";
import { DemoView, demoText } from "@/components/service/demos";
import { ButtonLink } from "@/components/ui/button";

const tabs = [
  { slug: "agentic-ai", label: "AI agent" },
  { slug: "web-development", label: "Website" },
  { slug: "software-development", label: "Software" },
  { slug: "cybersecurity", label: "Security report" },
] as const;

/** Working examples from the service pages, side by side on the home page. */
export function TryIt() {
  const [at, setAt] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const { slug } = tabs[at];
  const [title, text] = demoText(slug);
  const move = (to: number) => { const next = (to + tabs.length) % tabs.length; setAt(next); list.current?.querySelectorAll<HTMLButtonElement>("button")[next].focus(); };
  return (
    <section aria-labelledby="try-title" className="section border-y border-white/10 bg-deep">
      <div className="shell">
        <h2 id="try-title" className="text-h2">Try what we build</h2>
        <p className="mt-4 max-w-[52ch] text-lead text-soft">Small working examples with made-up data. Click around.</p>
        <div ref={list} role="tablist" aria-label="Examples" className="mt-8 flex gap-6 overflow-x-auto border-b border-white/15"
          onKeyDown={(e) => { if (e.key === "ArrowRight") move(at + 1); else if (e.key === "ArrowLeft") move(at - 1); }}>
          {tabs.map((t, i) => <button key={t.slug} id={`try-${t.slug}`} type="button" role="tab" aria-selected={i === at} aria-controls="try-panel" tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)} className={`-mb-px min-h-12 shrink-0 border-b-2 font-semibold transition-colors ${i === at ? "border-ice" : "border-transparent text-soft hover:text-white"}`}>{t.label}</button>)}
        </div>
        <div id="try-panel" role="tabpanel" aria-labelledby={`try-${slug}`} className="pt-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><h3 className="text-h3">{title}</h3><p className="mt-1 text-soft">{text}</p></div><ButtonLink href={`/services/${slug}`} variant="secondary" className="!min-h-11 !px-5 text-[0.9375rem]">See the service</ButtonLink></div>
          <DemoView key={slug} slug={slug} />
        </div>
      </div>
    </section>
  );
}
