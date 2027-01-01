import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/blog/post-card";
import { SharePost } from "@/components/blog/share-post";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button";
import { photos } from "@/content/photos";
import { getService } from "@/content/services";
import { getPost, posts, relatedPosts } from "@/lib/blog";
import { formatDate } from "@/lib/format-date";
import { pageMetadata } from "@/lib/page-metadata";
import { postData, postUrl } from "@/lib/structured-data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  const base = pageMetadata({ path: `/blog/${p.slug}`, title: p.title, description: p.description, image: p.service });
  return { ...base, openGraph: { ...base.openGraph, type: "article", publishedTime: p.date } };
}

export default async function PostPage({ params }: Props) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const service = getService(p.service)!;
  const photo = photos[p.photo];
  return (
    <>
      <JsonLd data={postData(p)} />
      <article className="shell pt-28 lg:pt-36">
        <header>
          <Breadcrumb trail={[{ name: "Blog", href: "/blog" }, { name: p.topic }]} />
          <h1 className="mt-5 max-w-[20ch] text-h1">{p.title}</h1>
          <p className="mt-6 max-w-[58ch] text-lead text-[#cdd4f6]">{p.description}</p>
          <p className="mt-5 text-soft">By SochiX, <time dateTime={p.date}>{formatDate(p.date)}</time>, {p.minutes} min read</p>
        </header>
        <figure className="mt-10"><div className="relative aspect-[16/10] overflow-hidden rounded-2xl sm:aspect-[21/9]"><Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 64rem) 80rem, 130vw" preload className="object-cover" /></div><figcaption className="mt-2 text-sm text-soft">Photo by <a href={photo.page} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-white">{photo.by} on Unsplash</a></figcaption></figure>
        <div className="grid gap-x-16 pb-16 pt-12 lg:grid-cols-[16rem_minmax(0,1fr)] lg:pb-24 lg:pt-16">
          <nav aria-labelledby="contents" className="mb-10 self-start border-l border-white/15 pl-5 lg:sticky lg:top-28">
            <h2 id="contents" className="font-semibold">In this article</h2>
            <ul className="mt-2">{p.headings.map((h) => <li key={h.id}><a href={`#${h.id}`} className="inline-block py-1.5 text-[0.9375rem] leading-snug text-soft underline-offset-4 hover:text-white hover:underline">{h.text}</a></li>)}</ul>
          </nav>
          <div className="max-w-[68ch]">
            {/* Our own Markdown files, rendered at build time. See src/lib/blog.ts. */}
            <div className="prose" dangerouslySetInnerHTML={{ __html: p.html }} />
            <div className="mt-12 border-t border-white/15 pt-6"><h2 className="mb-3 font-semibold">Share this article</h2><SharePost url={postUrl(p.slug)} title={p.title} /></div>
            <aside aria-labelledby="next-step" className="mt-10 rounded-2xl border border-white/10 bg-raise p-6 sm:p-8">
              <h2 id="next-step" className="text-h3">Want help with this?</h2>
              <p className="mt-2 text-soft">{service.description} Tell us what you have in mind and we&apos;ll suggest where to start.</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row"><ButtonLink href={`/start?service=${p.service}`}>Plan your project</ButtonLink><ButtonLink href={`/services/${p.service}`} variant="secondary">{service.title}</ButtonLink></div>
            </aside>
          </div>
        </div>
      </article>
      <section aria-labelledby="more" className="section border-t border-white/10">
        <div className="shell"><h2 id="more" className="text-h2">Keep reading</h2><ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{relatedPosts(p).map((r) => <li key={r.slug}><PostCard post={r} /></li>)}</ul></div>
      </section>
    </>
  );
}
