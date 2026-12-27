import type { Metadata } from "next";
import { site } from "@/content/site";

/** Everything a page needs for search results and shared links. `image` is a file name in public/og. */
export function pageMetadata({ path, title, description, image }: { path: string; title: string; description: string; image: string }): Metadata {
  const shared = { title: `${title} | ${site.name}`, description };
  const images = [{ url: `/og/${image}.jpg`, width: 1200, height: 630, alt: `${title} at SochiX` }];
  return {
    title, description, alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, locale: "en_US", url: path, ...shared, images },
    twitter: { card: "summary_large_image", ...shared, images },
  };
}
