import { photos } from "@/content/photos";
import { services, type Service } from "@/content/services";
import { founder, site } from "@/content/site";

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
  founder: { "@id": id("founder") },
  address: { "@type": "PostalAddress", addressCountry: "PK" },
  areaServed,
  knowsAbout: services.map((s) => s.title),
  ...(site.email && { email: site.email, contactPoint: { "@type": "ContactPoint", contactType: "sales", email: site.email, areaServed: "Worldwide" } }),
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
  sameAs: [founder.linkedin],
};
const website = { "@type": "WebSite", "@id": id("website"), url: site.url, name: site.name, description: site.description, inLanguage: "en", publisher: { "@id": id("organization") } };

const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });

export const homeData = () => graph(organization, person, website, {
  "@type": "ItemList",
  "@id": id("services"),
  name: "SochiX services",
  itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: serviceUrl(s.slug) })),
});

export function serviceData(s: Service) {
  const url = serviceUrl(s.slug);
  return graph(organization, person, website,
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: s.title,
      serviceType: s.title,
      description: s.metaDescription,
      url,
      image: photos[s.slug].src,
      provider: { "@id": id("organization") },
      areaServed,
      hasOfferCatalog: { "@type": "OfferCatalog", name: s.title, itemListElement: s.capabilities.map((c) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: c.name, description: c.detail } })) },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` }, { "@type": "ListItem", position: 2, name: s.title, item: url }],
    },
    { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  );
}

/** "<" is escaped so no text can close the script tag. */
export const toJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
