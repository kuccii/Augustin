# Augustin Kimonyo — portfolio site

Personal site for Augustin Kimonyo, gender and social inclusion expert and Master Trainer. Built with [TanStack Start](https://tanstack.com/start) (React 19, plain JavaScript), Tailwind CSS and shadcn/ui, server-rendered with [Nitro](https://nitro.build) and deployed on [Vercel](https://vercel.com).

## Run locally

```bash
npm install
npm run dev      # dev server
npm run lint
```

## Build and deploy

```bash
npm run build    # on Vercel: .vercel/output; elsewhere: a Node server in .output
node .output/server/index.mjs   # run the non-Vercel build locally
```

**Vercel:** import the repository in the Vercel dashboard (or run `vercel`). The framework is detected as TanStack Start, so the default build settings work; no `vercel.json` is needed. Runs on Node 22 (pinned in `package.json`).

There is no `index.html`: the document is rendered from `src/routes/__root.jsx`.

## Contact form

The form in the Contact section posts to a server function (`src/lib/contact.js`) that emails the message to **akimonyo1@gmail.com** through [Resend](https://resend.com), with the visitor's address as Reply-To. Fields are validated and length-limited, and a hidden honeypot field drops most bot submissions. If sending fails, the form shows the direct `mailto:` address instead.

Set these in the Vercel project (Settings > Environment Variables), then redeploy:

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | yes | API key from your Resend account. Without it the form reports that it is unavailable. |
| `CONTACT_FROM` | no | Sender, e.g. `Augustin Kimonyo <contact@yourdomain.com>`. Needs a domain verified in Resend. |
| `CONTACT_TO_EMAIL` | no | Recipient. Defaults to `akimonyo1@gmail.com`. |

Without `CONTACT_FROM`, mail is sent from Resend's shared test address, which only delivers to the email the Resend account was created with. So either create the Resend account with akimonyo1@gmail.com, or verify a domain and set `CONTACT_FROM`.

## Content and assets

- Pages (`src/routes/_site/`): `/` home, `/about`, `/experience` (shown as "Work"), `/experience/{policy,strategy,audits,evaluation,research}`, `/training`, `/contact`. `src/routes/_site.jsx` is the shared layout (header, footer).
- All content lives in `src/lib/cv-data.js`. To add an assignment, add a `[year, title, client, role]` row to the matching group in `WORKSTREAMS` (or `TRAINING_GROUPS`); every page, the counts update automatically. To add a new group, add an object with a unique `slug`.
- Page SEO comes from `src/lib/seo.js`; helpers for counts and year spans are in `src/lib/work.js`.
- The hero image and the three featured images are loaded from the original site's media host (`media.base44.com`). If an image fails to load, the page switches to the local illustration in `public/images/`. To stop depending on that host, download the originals into `public/images/` and update the paths in `src/lib/cv-data.js`.
- The CV button serves `public/files/Augustin_Kimonyo_CV.pdf`, a CV generated from the content in `src/lib/cv-data.js`. Regenerate it with `python3 scripts/make-cv.py` (needs `reportlab`) after changing the content.

## Search and sharing

- `SITE_URL` in `src/lib/cv-data.js` is the public address used for canonical links, the social preview image (`public/images/og.png`) and `public/sitemap.xml`. Update all three if the domain changes.
- `TESTIMONIALS` in `src/lib/cv-data.js` is empty. Add real quotes (`{ quote, name, role, org }`) and a "What partners say" section appears on the home page.
- Fonts (Inter Tight) are bundled via `@fontsource-variable/inter-tight`; nothing loads from Google.
