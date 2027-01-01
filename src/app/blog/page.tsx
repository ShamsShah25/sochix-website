import { PostBrowser } from "@/components/blog/post-browser";
import { JsonLd } from "@/components/json-ld";
import { Cta } from "@/components/sections/cta";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { posts, summary } from "@/lib/blog";
import { pageMetadata } from "@/lib/page-metadata";
import { blogData } from "@/lib/structured-data";

const description = "Plain advice from SochiX on websites, apps, AI agents, automation and security, written for business owners who have to make the decision.";
const base = pageMetadata({ path: "/blog", title: "Blog: Practical Technology Advice", description, image: "blog" });
export const metadata = { ...base, alternates: { ...base.alternates, types: { "application/rss+xml": "/blog/rss.xml" } } };

export default function BlogPage() {
  return (
    <>
      <JsonLd data={blogData(description, posts)} />
      <div className="shell pb-10 pt-28 lg:pb-14 lg:pt-40">
        <Breadcrumb trail={[{ name: "Blog" }]} />
        <h1 className="rise mt-5 max-w-[17ch] text-h1">Technology advice you can use</h1>
        <p className="rise mt-6 max-w-[52ch] text-lead text-soft">Short guides on websites, apps, AI and automation, for people who run a business and have to choose.</p>
      </div>
      <div className="shell pb-20 lg:pb-32"><PostBrowser posts={posts.map(summary)} /></div>
      <Cta title="Have a question we haven't answered?" text="Send it to us. If it helps others too, it may become the next article." />
    </>
  );
}
