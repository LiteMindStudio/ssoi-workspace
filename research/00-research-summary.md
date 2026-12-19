# Research summary, 29 Nov 2026

Everything here was checked in a real browser or from primary sources on 29 Nov 2026. Details live in the linked reports.

| Report | What |
|---|---|
| [site-audit-v2.md](site-audit-v2.md) | ssoi.co.in, verified, with screenshots in `ssoi-audit-screens/` |
| [ref-sarathygeotech.md](ref-sarathygeotech.md) | Client's favourite reference |
| [ref-shyamgeopile.md](ref-shyamgeopile.md) | Kolkata competitor (Dunlop), almost the same services |
| [ref-geodynamics.md](ref-geodynamics.md) | Vadodara competitor, Pile Dynamics (USA) representative |
| [stack-and-costs.md](stack-and-costs.md) | Stack verdict, CMS options, Cloudflare, prices, forms |

## 1. The client's current site

- **Only the home page works.** Every URL (About, Services, each service, Projects, Contact, Booking, robots.txt, made-up URLs) returns the same home page. No visitor can reach a contact or service page, and Google sees one page.
- Template leftovers that a visitor sees: placeholder banner paragraph, 8 sample reviews with stock photos, empty "Our Best Work", "BOLGS", "The Leader in The Architectura!", "Working Hours" with no hours, social icons that go nowhere, logo popup on every load.
- Counters do animate (1200 / 3560 / 198 / 4351), but they look like template defaults.
- Hidden assets: real site photos, 18 real client logos, and (on IndiaMART) clients like NTPC, BHEL, RVNL, IRCON, NHAI, DFCCIL, plus railway / BHEL / RVNL certificates and ISO.
- Owner: **D. Modak** (IndiaMART "Company CEO"), very likely Dipankar Modak, the first phone on the site. Confirm.

## 2. What the three references teach

| | Sarathy (favourite) | Shyam Geopile (Kolkata rival) | Geo Dynamics (national rival) |
|---|---|---|---|
| Look | Navy #102147 + engineering blue #015FC9, white/navy bands, Rajdhani + Roboto | Black/navy + orange #ff751f, warm cream cards, wave photo mask | Purple, dated (~2015) |
| Best idea | **Approval letters from metro bodies** (DMRC, BMRCL…) + accreditation strip + client wall + team + FAQ | **About page as a company profile**: values, who we work with, **equipment table**, company details table | **One page per test** with Method / Benefits / Precautions / **Code compliance** (ASTM, IRC), papers library, technical FAQ |
| Weak spots | 9.3 MB page, Contact page error, 23 H1s, 5 different phones, stale content, no case studies | Main "Get a Quote" button not a link, copy-paste errors, reused images, one giant services page | Empty pages, dead menu items, no projects page, no CTAs |

Common gap in all three: **no real project case studies, slow or broken contact paths, weak mobile CTAs.** That is exactly where SSOI can win.

## 3. Stack: is Astro + admin page the right pick?

**Yes, keep it**, with four updates (sources in `stack-and-costs.md`; versions re-checked on npm 29 Nov):

1. **Astro 7** (7.4.13), not 5. Astro 5 is already out of support. Cloudflare bought the Astro company in Jan 2026; it stays MIT open source, so risk is low.
2. **Sveltia CMS 5** (5.0.6, left beta 26 Nov 2026). One maintainer, so keep the content as plain Markdown/JSON files (any Git CMS can take over).
3. **Editor login:** start with free GitHub accounts for 1–2 office editors (proven). Optional pilot: "Sveltia CMS Additions" (username/password, no GitHub) once it matures; it is only days old. Fallbacks without GitHub at ₹0: Pages CMS, DecapBridge.
4. **Cloudflare Workers (static assets)** instead of Pages for new projects (Cloudflare's own docs now say so). Still free, unlimited static requests, free SSL. Deck wording "hosted on Cloudflare" stays true.

Runner-up is WordPress on Hostinger (about ₹7.9k for 3 years on a 48-month prepay, then ₹449/month + GST, plus plugin updates). Webflow / Framer cost ₹40k–1L+ over 3 years. Nothing else gives ₹0 hosting with this design freedom.

Deck price checks: Hostinger Premium ₹449/mo and KVM 1 ₹999/mo renewals confirmed (excl. GST). Google Workspace Business Starter ₹270/user/month (annual). GoDaddy .co.in renewal not confirmed (ask to see their account). Forms: Web3Forms free 250/month for launch.

## 4. Recommended demo approach

**New Astro 7 project, re-skinned from scratch, reusing the old demo's content model.**

- Fresh `npm create astro` on v7 (cleaner than jumping two majors), then copy over what already works: services/projects content schema, Sveltia config, `site.json` / `home.json` style data files, the service write-ups.
- **New visual design**, led by Sarathy (their favourite) but in SSI's own colours: deep navy + **SSI orange from their logo** as the accent, white/navy bands, a condensed technical heading font with a clean body font, generous real photography.
- **Use their own photos and logos from ssoi.co.in** for the private demo (it is their material and makes the demo feel like theirs instantly). Get originals and permission before launch.
- Home page order:
  1. Trust strip (ISO, railway / BHEL / RVNL certificates)
  2. Hero with 3–4 real photo slides, one CTA each
  3. Clients wall (PSU and infra names)
  4. Services grouped by stage (before / after concreting, static, dynamic, NDT)
  5. Approvals and certificates strip
  6. Counters (only confirmed numbers)
  7. 5-step process
  8. 3 project case cards
  9. FAQ
  10. Enquiry form
  11. Sticky Call / WhatsApp / Quote bar on mobile
- Inner demo pages: one service page in the Geo Dynamics format (method, when needed, standards IS 2911 / ASTM D4945, equipment, CTA) and one project case study, because none of the three references has real case studies.
- Polish that impresses on the owner's phone: smooth scroll reveals, counting numbers, Ken Burns hero, instant page loads. Target PageSpeed 95+ on mobile.
- Anything unconfirmed (numbers, years, certificates) stays tagged "Sample" in the demo.

## 5. Deck changes this research forces (done in deck v10, D48)

- **Slide 2:** rewrite around "only your home page opens" + visible sample text + hidden strengths. Drop "Counters show zero".
- **Slide 7:** say "Cloudflare" (not "Cloudflare Pages"); keep the source line.
- **Slide 10:** remove or correct "10+ years of building business software" (Amit says it's not accurate).
- **Slides 7 and 10 vs 13:** reword "Fully yours / no lock-in" to "becomes fully yours after the final payment".
- **Pricing:** Starter ₹16,999 is under the ₹18,000 website floor in `litemind-business/playbook/03-pricing.md`. Raise it or note the exception.

## 6. Later upsell: office workflow (19 Dec 2026)

- `office-workflow-upsell.md`: their work order → test → report → payment steps, what their Excel shows, Google Sheet vs web app, WhatsApp options, monthly pricing idea, questions for the friend. Pitch only after full payment.
