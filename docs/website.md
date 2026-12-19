# Website code map (`ssoi-website/`)

> Read only for website tasks. Content wiring and commands for Amit are in `ssoi-website/README.md` (don't repeat them here).

## Stack

Astro 7.4.13 (static output) · Sveltia CMS 5.0.6 (`public/admin/`, pinned in `index.html`) · fonts `@fontsource/barlow-condensed` (500/600/700) + `@fontsource-variable/inter`, loaded via Astro's `fonts` setting in `astro.config.mjs` + `<Font>` in `Base.astro` (preload + size-matched fallback; don't import the fontsource CSS) · no UI framework, no CSS framework · Cloudflare Workers static assets (`wrangler.jsonc` serves `dist/`) · Node 22 on Cloudflare (`.node-version`), 24 locally.

## Files

```
src/
  layouts/Base.astro        <head>, JSON-LD, Header/Footer/ContactDock, imports scripts/site.ts
  components/               one file per home section: Hero, Clients, Services(+ServiceCard), Stats, About,
                            Certificates, Report, Process, Projects(+ProjectCard), Faq, Enquiry; Header, Footer,
                            ContactDock (WhatsApp float + phone dock), Icon (inline SVG icon set; add icons there),
                            Art (animated SVG test drawings, only where there is no photo; lib/art.ts picks one)
                            Ground (animated ground cutaway at the foot of the Process band, D72), Loader (page loader; site.logo embedded as a WebP data URL via sharp so it paints with the text; in Base),
                            Zoom (wrap an <Image> so a click opens it full size) + Lightbox (the one viewer, in Base)
  pages/                    index, services/index + [id], projects/index + [id], 404
  content/services|projects/*.md   collections; schema in src/content.config.ts (z from 'astro/zod')
  data/*.json               one file per home section (banners, clients, stats, about, certificates, report, process, faq),
                            contact (phones, email, address) and site (advanced); the admin page edits these (D70)
  lib/site.ts               merges site.json + contact.json; components import `site` from here, not from data/
  assets/uploads/           every image (admin uploads land here); src/lib/images.ts findImage() maps
                            "/src/assets/uploads/x.jpg" → optimised image; also telLink/waLink helpers
  styles/global.css         the whole design system (tokens at :root, sections in order, phone fixes at the end)
  scripts/site.ts           loader on link clicks + whenReady(), lightbox (a[data-zoom]), header shadow, mobile menu, hero slider (auto/arrows/dots/swipe), service filters
                            (home: Services limit={6} still renders every service, "All tests" hides the data-extra ones; phones: swipe row; home Projects also a phone swipe row, `projects-grid--row`),
                            counters, scroll reveal (fires when a block's top edge is on screen), enquiry form (demo message when formEndpoint is empty; else posts to apps-script/enquiries.gs → Google Sheet + email)
public/  admin/config.yml (must match content.config.ts + data JSON), _headers, robots.txt, favicon.png, og-image.jpg
```

## Design tokens (global.css)

Charcoal `--charcoal-900 #2a2a2f` (from the logo, replaced navy in D71; 950/800/700/600 variants; Ground and Art drawings use matching greys) · orange `--orange #f66f1e` (from the SSI logo; fills with charcoal text) · `--orange-text #c2490a` for orange text on white (contrast) · `--paper #f4f6f9`, `--line`, `--muted #5a6678`. Headings Barlow Condensed uppercase; body Inter (`main`, `client-feedback`) / IBM Plex Sans (`clean-look`, D98; `@fontsource-variable/ibm-plex-sans`, `--font-plex`). Section rhythm (home): photo hero (no drawing on it, D72), then mostly white / paper bands; only Process and the footer are dark (D66, D71; the numbers are a white strip under the hero since 17 Dec). Band padding `--section-y` (48–80 px, D69): change it there, not per section. Corners `--radius` 8px / `--radius-lg` 14px; cards rest on `--shadow-sm`. On `clean-look` (D98): `--radius-lg` 10px, `--shadow-sm` a hairline, no orange top/bottom edges on boxes; FAQ, contact details and About facts are ruled lists, not cards. Orange is for buttons, step/data markers and short rules only; no glows, glass blur or decorative gradient fills (D54, D66).

**Branch `bpc-style` (16 Dec, not merged):** `--radius` 2px / `--radius-lg` 3px, `body::before` column lines (`--col-line`), light hero (greyscale photo, pale wash, charcoal title, `--card-overlap` 96px), `.hero-cards` from `banners.json` `cards` (admin: "Three boxes under the banner"), `components/TwoTone.astro` (`.tt`) in section h2s, Stats tiles charcoal / grey / orange + photo tile. Main still has the dark hero described above.

**Admin demo mode (checked 16 Dec, not built):** Sveltia's Test backend (`backend: name: test-repo`) runs the admin page with no login and no repo; entries live only in the visitor's browser (OPFS). A seed manifest (`<link rel="cms-seed-url" href="/seed/manifest.json">` in the admin page `<head>`, JSON `{"files": [paths from repo root]}`, each fetched from the same path under `/seed/`) preloads content; the button then reads "Start Demo". Both strings are in the pinned 5.0.6 bundle (and 5.9.0). Docs: sveltiacms.app/docs/backends/test. Plan (D86-safe): branch `admin-demo` (from `main` after `client-feedback` is merged; `bpc-style` is on hold), seed = `src/data/*.json`, `src/content/**/*.md`, `src/assets/uploads/*`; upload only with `--preview-alias admin-demo`; never merge. Copy the seed at build time (no committed copies), so after a site change it only needs `main` merged in + re-upload. Edits never reach the site; tell them Publish on the real admin updates the site in a minute or two.

## Rules for code changes

- Field names in `public/admin/config.yml`, `src/content.config.ts` and `src/data/*.json` must match. Change all three together.
- New image → `src/assets/uploads/`, reference as `/src/assets/uploads/name.jpg`, render with `astro:assets` `<Image>` via `findImage()`.
- Admin uploads (`config.yml` `media_libraries.all`): converted to WebP q85 and shrunk to ≤ 2400 px in the browser before saving; `max_file_size` 15 MB applies after that. Every image field has a size hint. Tested 3 Dec on 5.0.6 (headless Chrome + OPFS copy, like `proposal/admin-shot.mjs`): 7.9 MB 4000×3000 JPG → 2400×1800 WebP. Sveltia 5.2.0 exists; not upgraded.
- Unconfirmed client facts carry `sample: true`. `site.json` `showSampleTags` = demo mode: true shows them with a tag; **false (live since 16 Dec, D82) hides them**: stats, certificates (section gone if none left), projects via `src/lib/projects.ts` `getProjects()` (home section, `/projects/` shows a "coming soon" line, no sample project pages, menu + footer link hidden). Grep `docs/client.md` before adding any fact.
- Enquiry form with empty `formEndpoint`: one button, "Send enquiry on WhatsApp" (opens wa.me with the details); with an endpoint: Send + WhatsApp buttons as before.
- Keep JS in `scripts/site.ts` (no libraries). Respect `prefers-reduced-motion` (already handled in CSS/JS).
- Inner pages (services, projects, 404): light `.page-hero` with text left and a `.page-hero__media` card right (photo via `<Zoom>`, else `<Art>`); stacks on phones.
- Page loader: an inline script in `Base.astro` adds `is-loading` to `<html>` and removes it on `load` (5 s max), then fires `site:ready`. Anything that animates on open must wait for it (`whenReady()` in site.ts; CSS pauses hero animations under `.is-loading`). The Ground drawing starts when its `[data-ground]` band is first seen and pauses off screen. Without JS the loader never shows.
- Live on www.ssoi.co.in since 16 Dec but still noindex (`_headers`, `robots.txt`); launch steps in the README.
- Deploy: `npx wrangler deploy`. Keep **Preview URLs switched on** in the Cloudflare dashboard (Worker → Settings → Domains): with it off, deploy failed with code 10013 / 500 on `/deployments` (16 Dec). Fallback: `npx wrangler versions list`, then `npx wrangler versions deploy <newest id>@100% -y`.

## Verify after a change

1. `npm run build` (in `ssoi-website/`) must end with "Complete!" and no errors.
2. Preview: `preview_start` name `ssoi-dev` (from `ssoi/.claude/launch.json`, port 4321). Check desktop 1440 wide and `preset: mobile`; no horizontal scroll (`document.documentElement.scrollWidth === document.documentElement.clientWidth`). Reset the viewport afterwards.
3. Lighthouse when layout/images/fonts change: `preview_start` name `ssoi-built` (serves `dist/` on 4322) then `npx -y lighthouse@12 http://localhost:4322/ --chrome-flags="--headless=new"` (mobile, and `--preset=desktop`; add `--throttling-method=devtools` to see font/layout shifts). Last result 30 Nov: mobile 94–98, desktop 100, others 100.

- Company name: `site.json` `company` (full) and `shortName`; `legalSuffix` (lib/site.ts) is the rest of the full name, shown as a second line in header, footer and loader. Page titles are `<title> | shortName` (Google shows ~60 characters); the home title is `site.json` `metaTitle`.
- Google search (18 Dec): `@astrojs/sitemap` in `astro.config.mjs` writes `sitemap-index.xml` (sample projects are not built, so not listed). Services have optional `seoTitle` / `seoDescription` (admin: "Title/Description in Google results"), falling back to `title` / `summary`. Wording from Google autocomplete (gl=in, 18 Dec): "pile load test is code / IS 2911", "PDA test", "pile testing agency/lab", "NABL testing lab Kolkata", "NDT test of building". Say "NABL accredited" only on tests with `nabl` set.
- Share image `public/og-image.jpg` (1200×630) is made by `ssoi/tools/og-image.py` (outside the repo): `py -I ../tools/og-image.py src/assets/uploads/svc-vertical-kentledge.jpg src/assets/uploads/logo-wide.png public/og-image.jpg`. Remake it when the name, logo or photo changes.
- Hover effects (17 Dec, friend: "like Sarathy"): one block "Hover effects" near the end of `global.css`, only under `(hover: hover) and (pointer: fine)`; cards fill charcoal (`.svc__body::before`, `.proj__body::before`), phones get an `:active` flash. Lifts use `translate` (lessons).
- Certificates (D90, redesigned 18 Dec, D92): items with `featured: true` (NABL) render as the wide `.accred` panel (`details` = "Label: value" facts, `link` button, scan on the right once uploaded); the rest are plain `.cert` cards in `.certs`, up to 4 across (6 → 3+3), a swipe row ≤600 px. No scan → issuer `logo` with "Scan to be added", else the sheet drawing. `hidden: true` always hides one; `sample` as before. `<Zoom group="certificates">` = one gallery. The scan link sits absolutely inside the 4:3 `.cert__paper`, so a portrait scan can't make its card taller. PDFs visitors can open live in `public/files/` (NABL scope). PDF page → PNG: `powershell -File ../tools/pdf-pages.ps1 -Pdf <abs path> -OutPrefix <abs path> -Width 1600` (built-in Windows renderer, no install). AnimIcon line draws use dasharray `1 3` + offset 1.01 (dasharray 1 left stray round-cap dots before drawing).
- Lightbox `figure` uses `100dvh`, not `100%` (tall scans overflowed). Mobile menu top = header bottom via `--nav-top` (site.ts), since the top bar shows up to 860 px.
- NABL tag (D96): a service's optional `nabl` (the accredited method from the TC-16940 scope) shows an orange "NABL" tag on its card (`.svc__nabl`, top right), a dark first fact on its page (`.fact--nabl`) and a line + verify link under "Standards we follow". Set on 8 services; empty = no tag. Only tests in the scope get one.
- Service filter buttons follow `src/data/groups.json` ("Test groups" in admin; a service's `category` is a relation to it); a used group missing from the list still gets a button. `Services.astro` without `limit` (Services page, D101) = one `.svc-group` block per group (id = slugged name, used by `public/_redirects`), `ServiceCard compact` (no photo, 3 across); a filter hides whole blocks. With `limit` (home) = photo cards, "All tests" shows the first test of each group in turn. Card drawing comes from the service's `icon`. Moved/removed page → a line in `public/_redirects`. `site.json` `labStandard` (ISO/IEC 17025:2017) feeds the top strip and the NABL tile. Reviews: `Testimonials.astro` + `testimonials.json` (Google box from `googleRating`/`googleCount` + `mapLink`). Map: `contact.json` `mapEmbed` (Google's embed code or link; only `google.com/maps/embed?` used). Icons: `public/favicon*.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `site.webmanifest`, made from `src/assets/uploads/logo-mark-hd.png` by `node ../tools/favicons.cjs` (outside the repo).

- Proof strip (17 Dec): `Stats` sits right after `Hero` as a white card pulled up by `--proof-overlap` (the hero adds the same to its bottom padding, controls and caption); Google rating (testimonials.json) first, then stats.json. Contact (`Enquiry`): `.enquiry__side` / `.enquiry__main` columns; ≤920 px they are `display:contents` and `order` sets heading, form, cards, map.
- Design quick fixes (17 Dec, `docs/design-review-2026-12-17.md`): Footer uses `<logo>-dark.png` when it exists (else the logo on a white chip); phone menu ends with `.mobile-nav__contact`; project titles go through `titleParts()` so "NH-19" stays on one line. `Icon` SVGs are block by default: set `display:inline-block` when one sits inside text.

- Logo (17 Dec): `site.logo` = `logo-mark-hd.png` (466 px transparent mark from the friend's 500 px Canva logo; made by `py -I ../tools/logo-mark.py <src> <out> <out-dark>`; site photos cleaned by `../tools/site-photos.py`) + `logo-mark-hd-dark.png` for the footer. Header 52 px tall (42 on phones), loader 72 px (any logo shape).
- Accreditation: `site.json` `accreditation` + `accreditationLink` show as a third line under the company name in the sticky header (`.brand__nabl`, stays on screen and on phones) and as a proof-strip tile (links to NABL's own page for TC-16940). Branch `clean-look` (D97) dropped the top-bar and hero-chip copies: don't add NABL to more places on one screen. Links go to NABL's own page for TC-16940 (`client.md`; NABL's search page can't be pre-filled by URL). Certificates can carry `link`/`linkLabel`; the featured panel shows it as a dark "Verify on NABL's website" button with a one-line note (`.accred__verify`) and, if `searchLink`/`searchLabel` are set, a second link under it (NABL's lab search). Text only: no NABL symbol without the owner's OK.
- `Reception.astro` (enquiry receptionist drawing, D92): still on `client-feedback`, deleted on `clean-look` (D97). Source copy: `research/client-assets/2026-12-17-friend/reception-illustration.svg`.
- Motion on `clean-look` (D97): hero slides cross-fade, numbers count, line icons draw once, the five steps run once. `[data-reveal]` no longer fades/moves anything (site.ts still adds `.is-visible`, which starts icon drawing and the counters). Don't add looping or scroll-entrance animations back: they were the main "template" tell.
- Section headings on `clean-look`: plain labels ("Our services", "About us", "Contact us"); the small label above (`eyebrow`) is optional in the admin and left empty; only the hero slides use it.
- Branch `mixed-look` (D99): `clean-look`'s components/data/font with `client-feedback`'s motion, `Reception`, shadows, radius and card lists (About facts: icon list, one column). Hover timing tokens `--ease-soft` + `--hover-t` (.75s) at `:root`; card text colour follows the fill .15s later. Service cards end in `.svc__foot` with an AnimIcon test drawing (`static`/`dynamic`/`integrity`/`inspect`, picked from the group name in `ServiceCard.astro`); its rules use `.svc .svc__draw` so the later "Animated icons" block doesn't override them.
- `AnimIcon.astro`: line icons (shield, report, check, phone, mail, pin, team; test drawings on `mixed-look`) that draw when their `[data-reveal]` parent gets `.is-visible` (or `.form.is-done`); CSS block "Animated icons". `Avatar.astro`: photo, else initials, else an outline (samples); never a stock face. On `clean-look`, team, director and review entries without a photo show text only (no avatar box). Used by the director/team block (`about.json` `leader`, `team*`; `#team` under About) and reviews (`photo` field).

## Known limits

- Client photos are only 760×470 (from their site). The hero shows them full width behind a dark tint (`.hero__bg::after`), which hides the softness; lighten the tint once originals arrive.
- `hsdpt-crane.jpg` was cropped to remove a phone watermark.
- Some optimised WebP files are larger than the source JPGs (low-quality originals); fine for now.
