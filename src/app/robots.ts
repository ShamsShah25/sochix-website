import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  const { VERCEL_ENV } = process.env;
  if (VERCEL_ENV && VERCEL_ENV !== "production") return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/chat"] }, sitemap: `${site.url}/sitemap.xml` };
}
