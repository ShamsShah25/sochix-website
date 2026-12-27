import { describe, expect, it } from "vitest";
import { faq } from "@/content/faq";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { structuredData, toJsonLd } from "@/lib/structured-data";

type Node = { "@type": string; "@id": string; [key: string]: unknown };

describe("structured data", () => {
  const graph = structuredData()["@graph"] as unknown as Node[];
  it("describes the company, founder, site, every service and the FAQ", () => {
    const count = (t: string) => graph.filter((n) => n["@type"] === t).length;
    expect([count("Organization"), count("Person"), count("WebSite"), count("Service"), count("FAQPage")]).toEqual([1, 1, 1, services.length, 1]);
  });
  it("only references nodes that exist", () => {
    const ids = new Set(graph.map((n) => n["@id"]));
    for (const [, id] of JSON.stringify(graph).matchAll(/\{"@id":"([^"]+)"\}/g)) expect(ids.has(id), id).toBe(true);
  });
  it("can't close its script tag", () => expect(toJsonLd({ a: "</script>" })).not.toContain("</script>"));
  it("contains no ratings, reviews or prices", () => expect(JSON.stringify(graph)).not.toMatch(/aggregateRating|"Review"|"price"/));
});

it("title and description fit search results", () => {
  expect(site.title.length).toBeLessThanOrEqual(60);
  expect(site.description.length).toBeLessThanOrEqual(160);
  expect(new Set(faq.map((f) => f.q)).size).toBe(faq.length);
});
