import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { founder, site } from "@/content/site";
import "./globals.css";

const host = localFont({ src: "./fonts/host-grotesk.woff2", weight: "300 800", variable: "--font-host", display: "swap" });
const { GOOGLE_SITE_VERIFICATION: google, BING_SITE_VERIFICATION: bing, VERCEL_ENV } = process.env;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: founder.name, url: founder.linkedin }],
  creator: site.name,
  publisher: site.name,
  openGraph: { type: "website", siteName: site.name, locale: "en_US", url: "/", title: site.title, description: site.description },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  // Preview deployments must never be indexed.
  robots: VERCEL_ENV && VERCEL_ENV !== "production" ? { index: false, follow: false } : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  verification: { ...(google && { google }), ...(bing && { other: { "msvalidate.01": bing } }) },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#f2f4fc", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={host.variable} data-scroll-behavior="smooth">
      <body className="font-sans">
        <a href="#main" className="sr-only z-50 rounded-md bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
