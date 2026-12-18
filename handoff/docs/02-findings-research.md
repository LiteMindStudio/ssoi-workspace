# Findings and research summary

What was checked in the claude.ai project, and how much each finding can be trusted. Re-verify anything marked ❌ or ⚠️ before it goes to the client.

Legend: ✅ verified from a primary source or by Amit · ⚠️ partly checked / secondary source · ❌ unverified or declared invalid

## 1. Current site, ssoi.co.in

| Finding | Status | Note |
|---|---|---|
| Whole audit in `research/site-audit-UNVERIFIED.md` (lorem ipsum hero, counters at 0, dummy testimonials, "Cat-1/Cat-3" projects, typos "Bolgs"/"Architectura!", Contact button to About page, empty alt text, pinch-zoom disabled, Gmail addresses, custom template not WordPress) | ❌ INVALID | Amit says the report is wrong. It was read as text via a fetch tool on 28 Nov; the cloud and the laptop VM could not load the site directly; inner pages returned the home page. **Deck slide 2 is built from this.** |
| Contact details used in the demo: phones +91 90880 56301 (Dipankar Modak), +91 93161 07737 (Ravi Saini), WhatsApp +91 90734 72445, email structuralsolutionsofindia@gmail.com, address GC-10 Rabindra Pally, Jyangra, Baguihati, Kolkata 700059, tagline "Strength in Every Structure", "36 years", motto quote | ❌ | Same source as the invalid audit. Confirm each one on the live site and with the friend. |
| PageSpeed Insights, 29 Nov 2026: ssoi.co.in mobile 57/79/88/62, desktop 56/79/92/62 (Performance/Accessibility/Best Practices/SEO) | ✅ | Amit ran it himself; screenshots in `research/pagespeed-screenshots/`. Scores move a few points per run. |
| PageSpeed: litemindstudio.com mobile 99/100/100/100, desktop 100×4 | ✅ | Amit's run, same folder. |
| Domain is on GoDaddy; no domain email; client interested in Google Workspace | ✅ | From Amit (via his friend). |

## 2. Reference sites

| Site | Takeaway | Status |
|---|---|---|
| sarathygeotech.com (client's favourite) | Trust strip (ISO/NABL), service-led hero, stat counters, client logo wall, certificates/approval letters, sticky WhatsApp/Call/Enquire, FAQ + CTA band. No real case studies, which we can beat. PHP custom | ❌ text fetch only; check visuals, slider, colours, fonts in Chrome |
| shyamgeopile.com | 5-step process, sector table, "Get a Quote" popup. WordPress + Elementor | ❌ |
| geodynamics.net | Near-direct competitor (CAPWAP, GRLWEAP, HSDPT). Deep service list, downloads. WordPress + Elementor | ❌ |

## 3. Costs and providers (used in the deck)

| Fact | Status | Source / date |
|---|---|---|
| Cloudflare Pages free plan: unlimited sites, seats, requests and bandwidth | ✅ | cloudflare.com/products/pages, 28 Nov 2026 |
| Cloudflare Pages free: 500 builds/month | ⚠️ | Stated in the stack-test thread; re-check on Cloudflare's limits page |
| Netlify new free plans are credit-based, each deploy uses credits | ⚠️ | Not confirmed against Amit's account; reason we chose Cloudflare |
| Hostinger web hosting Premium renews ₹449/month + 18% GST | ⚠️ | Two review/affiliate sites, Hostinger's own page didn't open, 28 Nov |
| Hostinger VPS KVM 1 ₹999/month + 18% GST | ✅ | Hostinger official page, 28 Nov |
| .co.in renewal ~₹670–820 + GST at GoDaddy/Hostinger/BigRock | ⚠️ | Not in the deck (client already pays it) |
| Google Workspace Business Starter INR price | ❌ | Google's India page showed no INR price; deliberately not quoted |
| Zoho Mail free plan (5 users, one domain, select data centres) | ⚠️ | Dropped anyway in favour of Workspace |
| "Regular" struck-out prices, 15 Dec deadline, ₹4,999 / ₹9,999 starting prices | n/a | Sales choices, not market facts. Amit should be comfortable defending them |

## 4. Stack test (Astro + Sveltia)

- ✅ Amit ran `code/astro-sveltia-test` on his laptop (Node 24.19, Astro 5.18.2) on 29 Nov. Issues hit and solved: npm blocked install scripts (`npm approve-scripts esbuild sharp` + `npm rebuild esbuild sharp`), dev server 404 on `/admin/` (use `/admin/index.html`), Sveltia "folder not supported" (needs `git init` first). CMS editing then worked. Screenshots in `research/stack-test-screenshots/`.
- `npm install` shows "5 vulnerabilities" in build tools only; they don't reach the live static site. Don't run `audit fix --force`.
- The test project still has `netlify.toml` and a README that talks about Netlify. That is outdated; the demo (`code/ssoi-demo`) is Cloudflare-only.
- Admin page edits content only (text, photos, lists like services/projects/banners). Layout, colours and new page types stay in code. A block-based "Pages" builder was suggested as an Enterprise add-on only.

## 5. Homepage demo

- Built in the cloud on 29 Nov; details in `docs/04-demo-notes.md`. Lighthouse 100 on all four, mobile and desktop, measured locally in the cloud (⚠️ re-run on the live `pages.dev` link).
- Stock photos could not be downloaded (Unsplash blocked from the cloud and from the laptop VM), so banners use custom SVG engineering drawings.

## 6. Earlier strategy doc (superseded)

The first pricing and win-strategy doc is at https://claude.ai/artifact/QH5dNLGdAyfCg3NU3cbiE4 (28 Nov). Its prices (₹14,999 / ₹24,999 / ₹39,999), Netlify mentions and attendance-app upsell are **out of date**. Still useful: the upsell idea of showing a small number first ("you got 14 enquiries, 3 came after office hours") and the draft WhatsApp message to the friend (rewrite it with current facts before using).

## 7. Things learned about tools

- The claude.ai cloud could not reach ssoi.co.in, the reference sites or Unsplash (proxy). The Claude in Chrome extension could not be connected to the cloud project.
- In Claude Code CLI, start with `claude --chrome` (or `/chrome` in a session), with Chrome open and the extension signed in to the same account.
