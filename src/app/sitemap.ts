import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** Add new public pages here, or map over content (services, case studies, posts) as the site grows. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${site.url}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];
}
