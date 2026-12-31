/**
 * Opens a WhatsApp chat. Links on the site point here, so the number itself is never
 * in a page, in its source or in the scripts sent to the browser.
 */
const NUMBER = "923123337181";
const DEFAULT_MESSAGE = "Hello SochiX Team! I'm interested in your technology services. I'd like to discuss a project.";

export function GET(request: Request) {
  const text = new URL(request.url).searchParams.get("text")?.slice(0, 500) || DEFAULT_MESSAGE;
  return new Response(null, {
    status: 307,
    headers: { Location: `https://wa.me/${NUMBER}?text=${encodeURIComponent(text)}`, "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" },
  });
}
