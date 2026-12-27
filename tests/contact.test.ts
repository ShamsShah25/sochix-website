import { describe, expect, it } from "vitest";
import { clean, validateContact } from "@/lib/contact";

const good = { name: "Ayesha Khan", email: "ayesha@example.com", company: "", service: "web-development", message: "We need a new website for our shop." };

describe("contact rules", () => {
  it("accepts a normal message and trims it", () => {
    const r = validateContact({ ...good, name: "  Ayesha   Khan " });
    expect(r.ok).toBe(true);
    expect(r.data.name).toBe("Ayesha Khan");
  });
  it("accepts names and messages in Urdu", () => expect(validateContact({ ...good, name: "عائشہ خان", message: "ہمیں اپنی دکان کے لیے ایک ویب سائٹ چاہیے" }).ok).toBe(true));
  it("reports every missing field", () => expect(Object.keys(validateContact({}).errors).sort()).toEqual(["email", "message", "name", "service"]));
  it.each(["plain", "a@b", "a b@c.com", "x@y.com\nBcc: z@z.com", "<a@b.com>"])("rejects the email %j", (email) => expect(validateContact({ ...good, email }).errors.email).toBeTruthy());
  it("rejects unknown services, long and short messages", () => {
    expect(validateContact({ ...good, service: "hacking" }).errors.service).toBeTruthy();
    expect(validateContact({ ...good, message: "x".repeat(4001) }).errors.message).toBeTruthy();
    expect(validateContact({ ...good, message: "hi" }).errors.message).toBeTruthy();
  });
  it("strips line breaks from single-line fields and control characters from messages", () => {
    expect(clean("A\r\nBcc: x")).toBe("A Bcc: x");
    expect(clean("a\u0000b\nc", true)).toBe("ab\nc");
  });
  it("survives input that isn't an object", () => { for (const v of [null, 5, "x", [], { name: { a: 1 } }]) expect(validateContact(v).ok).toBe(false); });
});
