# SochiX website

The landing page for [SochiX](https://sochix.vercel.app), a technology, AI and automation agency from Pakistan.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Lucide icons, Motion and three.js. Contact messages are stored in Postgres (Neon).

## Run it locally

You need Node.js 22 or later.

```bash
npm install
cp .env.example .env.local   # then fill in the values you need
npm run dev                  # http://localhost:3000
```

The page works without a database. Only sending the contact form needs one.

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
| Services | `src/content/services.ts` |
| Process steps | `src/content/approach.ts` |
| Questions and answers | `src/content/faq.ts` |
| Founder photo | Replace `public/founder.jpg` (portrait, about 1200 × 1500) |
| 3D artwork | `src/three`, then rebuild the images (see below) |
| Colours and type | `src/app/globals.css` |

These files also feed the structured data, sitemap and `llms.txt`, so the facts stay the same everywhere.

## Structure

```
src/app          Pages, contact API, sitemap, robots, llms.txt, share images
src/content      All text, as typed data
src/components   sections/ (page sections), brand/ (logo and weave), ui/ (shared parts)
src/lib          Form rules, structured data, weave geometry
src/three        3D logo, hero scene, materials and service objects
src/art          Finished 3D images
src/server       Database and email code. Never reaches the browser
db               Database setup
```

**To grow the site:** each service already has a `slug`, so `/services/[slug]` pages can read the same data. Add case studies or posts as new files in `src/content`, give them routes in `src/app`, and list them in `src/app/sitemap.ts`. Client dashboards will need sign-in, so give them their own route group and block it in `src/app/robots.ts`.

## Brand

The X is one solid bar (technology) crossed by a split bar (intelligence), with one strand over and one under. The hero shows the same logo as a 3D sculpture.

**How the 3D works:** visitors first get a finished image, so the page opens fast. When the browser is idle, a live version takes over in the hero, turns slowly and follows the mouse. People who ask for reduced motion or data saving, and devices without a graphics chip, keep the image. The service, process and contact artwork is always an image. To rebuild the images:

```bash
npx vite build -c scripts/art/vite.config.mts
python3 scripts/art/render.py
```

- Logo files: `public/brand` (SVG). Use `color` on light backgrounds and `on-dark` on dark ones.
- Browser tab icon: `src/app/icon.svg`, drawn with wider gaps so it stays clear at 16 pixels.
- Share image: run `scripts/brand-images.py` after changing the hero or logo.

## Maintenance

- Monthly: `npm outdated`, update, run the checks, push.
- Pushing to `main` deploys to production. Other branches get preview links, which search engines are told not to index.
- Search engine setup: [docs/INDEXING.md](docs/INDEXING.md).

The typeface is Host Grotesk, used under the SIL Open Font License (`src/app/fonts/OFL.txt`).
