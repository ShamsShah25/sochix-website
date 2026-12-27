import type { MetadataRoute } from "next";
import { photos } from "@/content/photos";
import { services } from "@/content/services";
import { founder, site } from "@/content/site";

/** Change this date when the text of these pages changes. Search engines ignore dates that move on every build. */
const UPDATED = "2026-12-27";
/** The sitemap is XML, so "&" in photo addresses has to be escaped. */
const image = (src: string) => src.replace(/&/g, "&amp;");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, lastModified: UPDATED, images: [site.url + founder.photo] },
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, lastModified: UPDATED, images: [image(photos[s.slug].src)] })),
    { url: `${site.url}/privacy`, lastModified: UPDATED },
  ];
}
