"use client";

import { Check, Link2 } from "lucide-react";
import { useState } from "react";

export function SharePost({ url, title }: { url: string; title: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const style = "inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-[0.9375rem] font-medium transition-colors hover:bg-white/10";
  async function copy() {
    try { await navigator.clipboard.writeText(url); setState("copied"); } catch { setState("failed"); }
    window.setTimeout(() => setState("idle"), 2_500);
  }
  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" onClick={copy} className={style}>{state === "copied" ? <Check className="size-4.5" aria-hidden="true" /> : <Link2 className="size-4.5" aria-hidden="true" />}<span aria-live="polite">{{ idle: "Copy link", copied: "Link copied", failed: "Couldn't copy" }[state]}</span></button>
      <a className={style} href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener">Share on LinkedIn</a>
      <a className={style} href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`} target="_blank" rel="noopener">Share on WhatsApp</a>
    </div>
  );
}
