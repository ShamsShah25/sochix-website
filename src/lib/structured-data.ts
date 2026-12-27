import { existsSync } from "node:fs";
import path from "node:path";
import { faq } from "@/content/faq";
import { services } from "@/content/services";
import { founder, site } from "@/content/site";

export const hasFounderPhoto = () => existsSync(path.join(process.cwd(), "public", founder.photo));

export function structuredData() {
  const id = (name: string) => `${site.url}/#${name}`;
  const areaServed = [{ "@type": "Country", name: "Pakistan" }, "Worldwide"];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": id("organization"),
        name: site.name,
        url: site.url,
        logo: { "@type": "ImageObject", url: `${site.url}/logo.png`, width: 512, height: 512 },
        slogan: site.tagline,
        description: site.summary,
        founder: { "@id": id("founder") },
        areaServed,
        knowsAbout: services.map((s) => s.title),
        ...(site.email && {
          email: site.email,
          contactPoint: { "@type": "ContactPoint", contactType: "sales", email: site.email, areaServed: "Worldwide" },
        }),
        ...(site.social.length > 0 && { sameAs: site.social.map((s) => s.href) }),
      },
      {
        "@type": "Person",
        "@id": id("founder"),
        name: founder.name,
        jobTitle: "Founder",
        description: founder.bio,
        worksFor: { "@id": id("organization") },
        sameAs: [founder.linkedin],
        ...(hasFounderPhoto() && { image: site.url + founder.photo }),
      },
      {
        "@type": "WebSite",
        "@id": id("website"),
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": id("organization") },
      },
      ...services.map((s) => ({
        "@type": "Service",
        "@id": id(s.slug),
        name: s.title,
        serviceType: s.title,
        description: s.description,
        url: `${site.url}/#${s.slug}`,
        provider: { "@id": id("organization") },
        areaServed,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: s.title,
          itemListElement: s.capabilities.map((c) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: c } })),
        },
      })),
      {
        "@type": "FAQPage",
        "@id": id("faq"),
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}

/** "<" is escaped so no text can close the script tag. */
export const toJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
