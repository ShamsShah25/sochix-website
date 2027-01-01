import { describe, expect, it } from "vitest";
import { parsePost, posts } from "@/lib/blog";
import { briefText } from "@/lib/brief";
import { LIMITS, validateContact } from "@/lib/contact";
import { search, type SearchItem } from "@/lib/search";
import { GET } from "@/app/search.json/route";
import { postData } from "@/lib/structured-data";

const head = "---\ntitle: A title\ndescription: Some text\ndate: 2027-01-01\nservice: agentic-ai\nphoto: desk\n---\n";

describe("blog", () => {
  it("has posts that fit search results", () => {
    expect(posts.length).toBeGreaterThan(0);
    for (const p of posts) { expect(`${p.title} | SochiX`.length, p.slug).toBeLessThanOrEqual(65); expect(p.description.length, p.slug).toBeGreaterThan(110); expect(p.description.length, p.slug).toBeLessThanOrEqual(160); }
  });
  it("links each heading to an anchor in the text", () => { for (const p of posts) { expect(new Set(p.headings.map((h) => h.id)).size).toBe(p.headings.length); for (const h of p.headings) expect(p.html).toContain(`id="${h.id}"`); } });
  it("only references structured data that exists", () => {
    for (const p of posts) { const graph = postData(p)["@graph"] as { "@id": string }[]; const ids = new Set(graph.map((n) => n["@id"])); for (const [, id] of JSON.stringify(graph).matchAll(/\{"@id":"([^"]+)"\}/g)) expect(ids.has(id), id).toBe(true); }
  });
  it("shows HTML as text", () => expect(parsePost("x", `${head}<script>alert(1)</script>`).html).not.toContain("<script>"));
  it("refuses a post with missing or wrong details", () => {
    expect(() => parsePost("x", "no details")).toThrow();
    for (const [a, b] of [["title: A title\n", ""], ["2027-01-01", "1 Jan"], ["agentic-ai", "magic"], ["desk", "nothing"]]) expect(() => parsePost("x", `${head.replace(a, b)}Text`)).toThrow();
  });
});

describe("site search", () => {
  it("finds services, articles and answers", async () => {
    const items: SearchItem[] = await GET().json();
    expect(search(items, "chatbot")[0].kind).toMatch(/Article|Answer/);
    expect(search(items, "cybersecurity")[0].href).toBe("/services/cybersecurity");
    expect(search(items, "zzzz")).toEqual([]);
    expect(search(items, "  ")).toEqual([]);
  });
});

describe("project planner", () => {
  const person = { name: "Ayesha", email: "a@example.com", company: "", service: "not-sure" };
  it("makes a message the contact rules accept, even when everything is skipped", () => expect(validateContact({ ...person, message: briefText({ services: [], needs: [], stage: "", time: "", notes: "" }) }).ok).toBe(true));
  it("never goes over the limit", () => expect(briefText({ services: ["A"], needs: [], stage: "", time: "", notes: "x".repeat(9000) }).length).toBeLessThanOrEqual(LIMITS.message));
});
