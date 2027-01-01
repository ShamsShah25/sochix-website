import Image from "next/image";
import Link from "next/link";
import { photos } from "@/content/photos";
import type { PostSummary } from "@/lib/blog";
import { formatDate } from "@/lib/format-date";

export function PostCard({ post: p, featured = false, heading: H = "h3" }: { post: PostSummary; featured?: boolean; heading?: "h2" | "h3" }) {
  return (
    <article className={`group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-deep transition-colors hover:border-white/25 hover:bg-raise ${featured ? "grid lg:grid-cols-[1.25fr_1fr]" : "flex flex-col"}`}>
      <div className={`relative overflow-hidden ${featured ? "aspect-[16/10] lg:aspect-auto lg:min-h-[26rem]" : "aspect-[16/10]"}`}>
        <Image src={photos[p.photo].src} alt="" fill sizes={featured ? "(min-width: 64rem) 50rem, 120vw" : "(min-width: 64rem) 32rem, 120vw"} preload={featured} className="object-cover" />
      </div>
      <div className={`flex grow flex-col p-6 ${featured ? "justify-center lg:p-12" : ""}`}>
        <p className="text-[0.9375rem] font-medium text-ice">{p.topic}</p>
        <H className={`mt-2 ${featured ? "text-h2" : "text-h3"}`}><Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">{p.title}</Link></H>
        <p className={`mt-3 text-soft ${featured ? "text-lead" : ""}`}>{p.description}</p>
        <p className={`text-[0.9375rem] text-soft ${featured ? "mt-6" : "mt-auto pt-6"}`}><time dateTime={p.date}>{formatDate(p.date)}</time>, {p.minutes} min read</p>
      </div>
    </article>
  );
}
