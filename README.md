# SochiX website

The website of [SochiX](https://sochix.vercel.app), a technology, AI and automation agency from Pakistan.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Three.js with React Three Fiber and Drei, Lucide icons and Motion. Contact messages are stored in Postgres (Neon).

## Run it locally

You need Node.js 22 or later.

```bash
npm install
cp .env.example .env.local   # then fill in the values you need
npm run dev                  # http://localhost:3000
```

The site works without a database. Only sending the contact form needs one.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` / `npm run typecheck` / `npm test` | Checks. GitHub Actions runs all of them on every push |

## Settings

Set these in Vercel under Project, Settings, Environment Variables, then redeploy. Never commit real values.

| Name | Needed | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | With a custom domain | Public address, such as `https://sochix.com`. Without it, the Vercel production domain is used |
| `DATABASE_URL` | For the form | Postgres connection for the restricted `sochix_web` role |
| `IP_HASH_SECRET` | For the form | Long random string used to hash visitor addresses |
| `CONTACT_EMAIL` | No | Address shown on the page. Hidden when empty |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | No | Email alert for each message, through [Resend](https://resend.com). All three are needed |
| `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` | No | Search engine verification codes |

## Contact form

1. The browser and the server apply the same rules (`src/lib/contact.ts`). The server's result counts.
2. `POST /api/contact` refuses other websites, oversized requests, bots that fill the hidden field, and forms sent within 2.5 seconds.
3. The message is saved by the database function `submit_contact`, which allows 5 messages an hour per visitor and 200 a day in total.
4. If Resend is set up, an email alert goes out after the message is saved.

The website's database role can only call that function. It can't read, change or delete messages.

**Set up a new database:** run `db/001_contact.sql`, then `db/002_website_role.sql` with your own password, as the database owner.

**Read messages:** open the project in the [Neon console](https://console.neon.tech), choose Tables, then `contact_messages`. Or run:

```sql
select created_at, name, email, company, service, message from contact_messages where status = 'new' order by created_at desc;
```

## Change the content

| To change | Edit |
| --- | --- |
| Company description, founder bio, social links | `src/content/site.ts` |
| Menu | `src/content/site-nav.ts` |
| Services: cards, pages, questions and search texts | `src/content/services.ts` |
| About page | `src/content/about.ts` |
| Blog posts | `content/blog`, one Markdown file each. See below |
| Photographs | `src/content/photos.ts` |
| Process steps | `src/content/approach.ts` |
| WhatsApp number | `whatsapp` in `src/content/site.ts` |
| WhatsApp message | `src/lib/whatsapp.ts` |
| Privacy Policy and Terms | `src/app/privacy-policy/page.tsx`, `src/app/terms/page.tsx` |
| Founder photo | `src/art/founder-cutout.webp` (transparent background) on the pages, `public/founder.jpg` for search data |
| 3D visuals | `src/art`, `public/orbit`. See `scripts/render/README.md` |
| Images for shared links | `public/og`, made by `scripts/render/share-images.py` |
| Colours and type | `src/app/globals.css` |

These files also feed the structured data, sitemap and `llms.txt`, so the facts stay the same everywhere.

## Write a blog post

Add a file to `content/blog`, such as `my-new-post.md`. The file name becomes the address: `/blog/my-new-post`.

```markdown
---
title: A clear title, up to about 55 characters
description: One or two sentences for search results, 110 to 160 characters.
date: 2027-01-15
service: web-development
photo: desk
---

The first paragraph.

## A heading
```

`service` is a slug from `src/content/service-links.ts` and sets the topic. `photo` is a name from `src/content/photos.ts`. The blog, home page, search, sitemap, RSS feed (`/blog/rss.xml`) and `llms.txt` update by themselves. A post with a missing detail stops the build, so it can't go live broken.

## Project planner and search

- `/start` turns a visitor's answers into a plan and sends it through the same `/api/contact` route as the contact form. `/start?service=agentic-ai` opens it with that service chosen.
- Search (the icon in the header, or Ctrl/Command + K) runs in the browser on `/search.json`, which is made at build time.

## 3D on the site

- **Home hero:** a finished render shows first, on every device. When the page is idle, `src/components/three` loads a live WebGL version in the same pose. It turns with the mouse and opens as you scroll. The still stays in place for reduced motion, data saving, low memory, no graphics chip, or when the live version runs too slowly.
- **Services:** each object is rendered from 11 camera angles. `src/components/orbit.tsx` blends between them, so it turns with the mouse or a finger without needing WebGL. The angles load only when someone points at the object, or when the page is idle on service pages.
- **WhatsApp card:** opens by itself once per browsing session, on large screens only.

## Structure

```
src/app          Pages, contact API, sitemap, robots, llms.txt
src/content      All text, as typed data
src/components   sections/ (page sections), service/ (examples on service pages), three/ (live 3D), brand/, ui/
src/art          Rendered images
src/lib          Form rules, structured data, page metadata, WhatsApp link
src/server       Database and email code. Never reaches the browser
scripts/render   Blender scenes behind the images
db               Database setup
```

**To add a service:** add it to `src/content/service-links.ts` and `src/content/services.ts`, its images to `src/content/art.ts`, `public/orbit` and `public/og`, and an example to `src/components/service/demos.tsx`. Its page, menu entry, sitemap entry and structured data follow. `npm test` tells you if something is missing.
