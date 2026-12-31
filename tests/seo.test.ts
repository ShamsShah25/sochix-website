import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { services } from "@/content/services";
import { founder, site } from "@/content/site";
import { homeData, pageData, serviceData, servicesData, toJsonLd } from "@/lib/structured-data";
import { GET } from "@/app/chat/route";
import { whatsappUrl } from "@/lib/whatsapp";
import { ORBIT_FRAMES } from "@/content/art";
import { serviceLinks } from "@/content/service-links";

type Node = { "@type": string; "@id": string; [key: string]: unknown };
const pages = [homeData(), ...services.map(serviceData), servicesData("x"), pageData("AboutPage", "/about", "About", "x")].map((d) => d["@graph"] as Node[]);

describe("structured data", () => {
  it("only references nodes that exist on the same page", () => {
    for (const graph of pages) {
      const ids = new Set(graph.map((n) => n["@id"]));
      for (const [, id] of JSON.stringify(graph).matchAll(/\{"@id":"([^"]+)"\}/g)) expect(ids.has(id), id).toBe(true);
    }
  });
  it("lists every service on the home page and describes each on its own page", () => {
    expect((pages[0].find((n) => n["@type"] === "ItemList")!.itemListElement as unknown[]).length).toBe(7);
    for (const graph of pages.slice(1, 8)) for (const type of ["Service", "BreadcrumbList", "FAQPage"]) expect(graph.filter((n) => n["@type"] === type).length).toBe(1);
  });
  it("can't close its script tag", () => expect(toJsonLd({ a: "</script>" })).not.toContain("</script>"));
  it("keeps the phone number out", () => expect(JSON.stringify(pages)).not.toMatch(/telephone|3337181/));
  it("contains no ratings, reviews or prices", () => expect(JSON.stringify(pages)).not.toMatch(/aggregateRating|"Review"|"price"/));
});

describe("WhatsApp link", () => {
  it("opens the business number with the message typed in", () => {
    const url = new URL(GET(new Request(site.url + whatsappUrl())).headers.get("location")!);
    expect(url.origin + url.pathname).toBe("https://wa.me/923123337181");
    expect(url.searchParams.get("text")).toBe("Hello SochiX Team! I'm interested in your technology services. I'd like to discuss a project.");
  });
});

describe("page texts", () => {
  const all = [{ title: site.title, description: site.description }, ...services.map((s) => ({ title: `${s.metaTitle} | SochiX`, description: s.metaDescription }))];
  it("fit search results and are unique", () => {
    for (const p of all) { expect(p.title.length, p.title).toBeLessThanOrEqual(60); expect(p.description.length, p.description).toBeLessThanOrEqual(160); expect(p.description.length, p.description).toBeGreaterThan(110); }
    expect(new Set(all.map((p) => p.title)).size).toBe(all.length);
    expect(new Set(all.map((p) => p.description)).size).toBe(all.length);
  });
  it("related services exist and never point to themselves", () => {
    for (const s of services) for (const r of s.related) { expect(r).not.toBe(s.slug); expect(services.some((x) => x.slug === r)).toBe(true); }
  });
  it("menus list the same services as the pages", () => expect(serviceLinks.map((s) => [s.slug, s.title])).toEqual(services.map((s) => [s.slug, s.title])));
  it("every service has its share image and all of its camera angles", () => {
    for (const { slug } of services) {
      expect(existsSync(`public/og/${slug}.jpg`), slug).toBe(true);
      for (let i = 0; i < ORBIT_FRAMES; i++) expect(existsSync(`public/orbit/${slug}/${String(i).padStart(2, "0")}.webp`), `${slug} ${i}`).toBe(true);
    }
  });
  it("the founder photo exists", () => expect(existsSync(`public${founder.photo}`)).toBe(true));
});
