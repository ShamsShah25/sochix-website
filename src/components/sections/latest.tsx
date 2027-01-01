import { PostCard } from "@/components/blog/post-card";
import { ButtonLink } from "@/components/ui/button";
import { posts } from "@/lib/blog";

export function Latest() {
  return (
    <section aria-labelledby="latest-title" className="section border-t border-white/10">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-5"><h2 id="latest-title" className="text-h2">From the blog</h2><ButtonLink href="/blog" variant="secondary" className="!min-h-11 !px-5 text-[0.9375rem]">All articles</ButtonLink></div>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{posts.slice(0, 3).map((p, i) => <li key={p.slug} className={i === 2 ? "sm:max-lg:hidden" : ""}><PostCard post={p} /></li>)}</ul>
      </div>
    </section>
  );
}
