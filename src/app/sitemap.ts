import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { founder, site } from "@/content/site";
import { posts } from "@/lib/blog";
import { postUrl } from "@/lib/structured-data";

/** Change this date when the text of these pages changes. Search engines ignore dates that move on every build. */
const UPDATED = "2027-01-01";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, image?: string) => ({ url: site.url + path, lastModified: UPDATED, ...(image && { images: [site.url + image] }) });
  return [
    page("/", "/og/home.jpg"), page("/about", founder.photo), page("/services", "/og/services.jpg"),
    ...services.map((s) => page(`/services/${s.slug}`, `/og/${s.slug}.jpg`)),
    page("/start"), page("/blog", "/og/blog.jpg"), ...posts.map((p) => ({ url: postUrl(p.slug), lastModified: p.date })),
    page("/contact"), page("/privacy-policy"), page("/terms"),
  ];
}
