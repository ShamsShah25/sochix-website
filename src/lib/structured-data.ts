import { services, type Service } from "@/content/services";
import { cofounder, founder, site } from "@/content/site";

const id = (name: string) => `${site.url}/#${name}`;
const areaServed = [{ "@type": "Country", name: "Pakistan" }, "Worldwide"];
export const serviceUrl = (slug: string) => `${site.url}/services/${slug}`;

const organization = {
  "@type": "Organization",
  "@id": id("organization"),
  name: site.name,
  url: site.url,
  logo: { "@type": "ImageObject", url: `${site.url}/logo.png`, width: 512, height: 512 },
  slogan: site.tagline,
  description: site.summary,
  founder: [{ "@id": id("founder") }, { "@id": id("cofounder") }],
  address: { "@type": "PostalAddress", addressCountry: "PK" },
  areaServed,
  knowsAbout: services.map((s) => s.title),
  telephone: `+${site.whatsapp.number}`,
  contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: `+${site.whatsapp.number}`, url: `${site.url}/contact`, ...(site.email && { email: site.email }), areaServed: "Worldwide" },
  ...(site.email && { email: site.email }),
  ...(site.social.length > 0 && { sameAs: site.social.map((s) => s.href) }),
};
const person = {
  "@type": "Person",
  "@id": id("founder"),
  name: founder.name,
  jobTitle: "Founder",
  description: founder.bio,
  image: site.url + founder.photo,
  worksFor: { "@id": id("organization") },
  url: founder.portfolio,
  sameAs: [founder.linkedin, founder.portfolio],
};
const partner = {
  "@type": "Person",
  "@id": id("cofounder"),
  name: cofounder.name,
  jobTitle: "Co-founder",
  description: cofounder.bio,
  image: site.url + cofounder.photo,
  worksFor: { "@id": id("organization") },
  url: cofounder.portfolio,
  sameAs: [cofounder.linkedin, cofounder.portfolio],
};
const website = { "@type": "WebSite", "@id": id("website"), url: site.url, name: site.name, description: site.description, inLanguage: "en", publisher: { "@id": id("organization") } };

const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });

const list = {
  "@type": "ItemList",
  "@id": id("services"),
  name: "SochiX services",
  itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: serviceUrl(s.slug) })),
};
const breadcrumb = (url: string, trail: [name: string, url: string][]) => ({
  "@type": "BreadcrumbList",
  "@id": `${url}#breadcrumb`,
  itemListElement: [["Home", `${site.url}/`], ...trail].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
});

export const homeData = () => graph(organization, person, partner, website, list);

export function pageData(type: "AboutPage" | "ContactPage" | "WebPage" | "CollectionPage", path: string, name: string, description: string, ...extra: object[]) {
  const url = site.url + path;
  return graph(organization, person, partner, website,
    { "@type": type, "@id": `${url}#page`, url, name, description, inLanguage: "en", isPartOf: { "@id": id("website") }, about: { "@id": id("organization") }, breadcrumb: { "@id": `${url}#breadcrumb` } },
    breadcrumb(url, [[name, url]]), ...extra);
}
export const servicesData = (description: string) => pageData("CollectionPage", "/services", "Services", description, list);

export function serviceData(s: Service) {
  const url = serviceUrl(s.slug);
  return graph(organization, person, partner, website,
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: s.title,
      serviceType: s.title,
      description: s.metaDescription,
      url,
      image: `${site.url}/og/${s.slug}.jpg`,
      provider: { "@id": id("organization") },
      areaServed,
      hasOfferCatalog: { "@type": "OfferCatalog", name: s.title, itemListElement: s.capabilities.map((c) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: c.name, description: c.detail } })) },
    },
    breadcrumb(url, [["Services", `${site.url}/services`], [s.title, url]]),
    { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  );
}

/** "<" is escaped so no text can close the script tag. */
export const toJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
