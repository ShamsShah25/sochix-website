import { after, NextResponse } from "next/server";
import { validateContact } from "@/lib/contact";
import { saveMessage } from "@/server/contact-store";
import { notify } from "@/server/notify";

const MAX_BYTES = 24_000;
const MIN_FILL_MS = 2_500;
const fail = (status: number, error: string) => NextResponse.json({ ok: false, error }, { status });

export async function POST(request: Request) {
  // Browsers always send Origin on a cross-site POST, so other websites can't submit this form.
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host) return fail(403, "This form can only be sent from the SochiX website.");
  if (!request.headers.get("content-type")?.startsWith("application/json")) return fail(415, "Unsupported format.");

  const text = await request.text();
  if (text.length > MAX_BYTES) return fail(413, "Your message is too long.");
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch { return fail(400, "We couldn't read that message."); }

  // A filled trap field is a bot. It gets a normal-looking answer so it doesn't learn to adapt.
  if (typeof body.website === "string" && body.website !== "") return NextResponse.json({ ok: true });

  const { data, errors, ok } = validateContact(body);
  if (!ok) return NextResponse.json({ ok: false, errors }, { status: 422 });
  if (typeof body.elapsed !== "number" || !(body.elapsed >= MIN_FILL_MS)) return fail(400, "That was very quick. Please wait a few seconds and send it again.");

  const ip = request.headers.get("x-vercel-forwarded-for") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  try {
    const id = await saveMessage(data, ip);
    if (id === null) return fail(429, "You've reached the limit for now. Please try again in an hour.");
    after(() => notify(data, id));
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Contact message was not saved:", e instanceof Error ? e.message : "unknown error");
    return fail(503, "Your message wasn't saved because of a problem on our side. Please try again in a few minutes.");
  }
}
