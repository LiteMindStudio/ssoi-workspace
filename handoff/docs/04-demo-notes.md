# Homepage demo notes (`code/ssoi-demo`)

Built 29 Nov 2026 in the cloud. Full how-to (run, CMS, deploy, CMS login, form) is in `code/ssoi-demo/README.md`. Screenshots in `screenshots/`.

## What it is

- Astro 5.18.2 + Sveltia CMS 0.262.4 (pinned in `public/admin/index.html`), Manrope variable font, plain CSS (`src/styles/global.css`), one small script (`src/scripts/site.ts`, menu, slider, counters, form).
- Cloudflare Pages ready: `public/_headers` (caching + security headers), `.node-version` = 22. No `netlify.toml`.
- Home page order: 3-slide hero banner → certificates strip → 12 services grid → animated counters → About → 5-step process → 3 project case cards → scrolling client logos → FAQ → enquiry form + contact details. Sticky Call / WhatsApp / Quote bar on mobile. Each service and project has its own page.
- Lighthouse (local, cloud): 100/100/100/100 mobile and desktop.

## Content status

- **Real (but unverified, see open item 3):** phones, WhatsApp, email, address, tagline, 36 years, motto, all from the invalid ssoi.co.in fetch.
- **Placeholder, shown with a "Sample" tag:** counters (except 36 years), 3 projects, 8 client logos, 4 certificates, office hours ("to be confirmed"). Switch all tags off in Site settings → Show Sample tags.
- **Draft text:** all 12 service descriptions, marked "Draft text".
- **Art instead of photos:** banners and project covers are custom SVG engineering drawings (pile test rig, CAPWAP chart, load test set-up) in `src/components/Art.astro`. Each slide/project has a photo field; a photo replaces the art with no code change.
- Logo field empty; a text logo is used.

## How content is wired

| CMS menu | File |
|---|---|
| Home page → Banner slides | `src/data/banners.json` |
| Home page → Counters, about, process, FAQ | `src/data/home.json` |
| Home page → Certificates | `src/data/certificates.json` |
| Home page → Client logos | `src/data/clients.json` |
| Services | `src/content/services/*.md` |
| Projects | `src/content/projects/*.md` |
| Site settings | `src/data/site.json` |

- CMS uploads go to `src/assets/uploads/` (stored as `/src/assets/uploads/x.jpg`) so Astro can resize and convert them; `src/lib/images.ts` maps the path to the image.
- Form posts to `formEndpoint` in site.json; empty = demo thank-you message, nothing sent.

## Run

```
npm install
npm approve-scripts esbuild sharp   # only if npm asks
npm run dev
```
Site: http://localhost:4321 · CMS locally: http://localhost:4321/admin/index.html → "Work with Local Repository" (folder must be a git repo; Chrome or Edge, not Incognito).

## Older test project (`code/astro-sveltia-test`)

The small test site Amit ran on 29 Nov. Kept for reference only. It still mentions Netlify (`netlify.toml`, README); ignore that, hosting is Cloudflare Pages.
