# Deck v10: changes from v9

Built 30 Nov 2026 from `proposal/build.js`. Files: `SSOI-Website-Proposal.pptx` and `.pdf` (v10); v9 kept as `SSOI-Website-Proposal-v9.pptx` / `.pdf`. The agreement was also updated (see the end of this file). Full text of v10 is in `deck-text-v10.md`.

## Before editing
- The text of the v9 PPTX, `handoff/docs/05-proposal-deck-text.md` and a fresh build of the v9 `build.js` all matched line for line. So there were no hand edits in the PPTX to carry over.

## Build setup (no change to the slides)
- `build.js` no longer needs the cloud-only `/root/.claude/skills/.../apply_theme.js`. A small local `applyTheme()` now writes the same colours (navy title text etc.) and fonts (Cambria/Calibri) into the theme. Uses `jszip`.
- The folder has its own `package.json` and `node_modules` (pptxgenjs, react, react-dom, sharp, react-icons, jszip) and a `.gitignore` with `node_modules/`.
- To rebuild: `node build.js` in this folder, then export the PDF from PowerPoint (File > Export > PDF, or the PowerShell COM script).
- `npm audit` reports 2 "high" warnings in `image-size`, a library used inside pptxgenjs. They only matter when reading untrusted image files, which doesn't happen here (we only use our own logos). Not fixed on purpose: `npm audit fix --force` would downgrade pptxgenjs.

## Slide 2: "A few quick fixes your website needs" (rewritten from `research/site-audit-v2.md`)
- New intro: "These are common on unfinished template websites, and all are easy to fix. What a visitor sees today:"
- New lead item, in a wide navy box: **Only the home page opens.** "About, Services, each test page, Projects, Contact: all show the home page again". "So visitors can't reach a contact page, and Google sees only one page."
- Four smaller boxes (same style as before: grey label, quote box, orange-red result line):
  - Template sample text: "There are many variations of passages orem psum..." / "Also 8 sample reviews and an empty “Our Best Work”"
  - Small spelling slips: "Bolgs" · "The Leader in The Architectura!" / "In the main menu and headings"
  - Social media icons: "5 icons in the top bar" / "Clicking them goes nowhere"
  - Logo popup: "A popup with your logo on every visit" / "Visitors have to close it first"
- New positive box at the bottom: **Your real strengths are hidden today.** "Your own site photos, your client logos, and your work for NTPC, BHEL, RVNL, IRCON and others. The new site puts them first, where builders and consultants will see them."
- Removed: "Counters show zero" (wrong: the counters animate to non-zero numbers), the separate "Projects section: Cat-1..." and "Reviews" boxes (now merged into "Template sample text"), "Contact button opens the About Us page" (now covered by the lead item), and the old closing line about builders checking websites (merged into the positive box).

## Slide 3: "Speed and Google score"
- Column label "Google search (SEO)" → "Google search" (no "SEO" in client documents). Nothing else on slide 3 changed.

## Slide 7: "How it's built, and why it saves money"
- "hosted on Cloudflare Pages" → "hosted on Cloudflare".
- "Fully yours" card: "The domain, website files and accounts stay in your company's name." → "After the final payment, the website, files and logins move to your company's name." (now matches slide 13, Ownership).
- Source line: was cloudflare.com/products/pages, checked 28 Nov 2026. Now: "Source: developers.cloudflare.com/workers/static-assets/billing-and-limitations (static website requests are "free and unlimited"), checked 29 Nov 2026." (from `research/stack-and-costs.md`). Font of the source line 10 → 9.5 pt so it stays on one line.

## Slide 8: "Choose your package"
- Starter: regular price ₹19,999 → **₹22,499** (struck out), price ₹16,999 → **₹18,999**. "15% launch discount" label kept. ₹18,999 is 15.6% off ₹22,499, close to the other two tiers (Growth 15.2%, Enterprise 15.4%). (A first draft used ₹21,999, which was only 13.6% off, so it was raised.)
- Growth and Enterprise unchanged.

## Slide 9: "What you really pay over 3 years"
- v9 totals left out the 18% GST that the footnote mentions. Totals now include it:
  - Starter: ₹18,999 + (₹449 × 36 × 1.18 = ₹19,074) = **₹38,073** (was ₹33,163)
  - Growth: **₹27,999** (unchanged)
  - Enterprise: ₹54,999 + (₹999 × 36 × 1.18 = ₹42,438) = **₹97,437** (was ₹90,963)
- Bar lengths are now worked out from these numbers in `build.js` (no hard-coded totals).
- Legend: "3 years of hosting" → "3 years of hosting, with GST". Legend and footnote moved up slightly so the footnote doesn't crowd the slide footer.
- Footnote: "seen on 28 Nov 2026" → "seen on 28–29 Nov 2026", and added "(GST included in the totals above)". Rest unchanged.

## Slide 10: "You see it first, then you decide"
- Third card: "Everything in your name / Domain, website files and logins belong to your company. No lock-in." → "**Yours after final payment** / Website files and logins move to your company's name at handover. Your domain is already yours. No lock-in after that." (Wording adjusted from the brief: ssoi.co.in is already registered to them at GoDaddy, so saying the domain "moves" to them would be inaccurate.)
- Bio: "with 10+ years of building business software, automation and websites. You deal with one person from start to finish." → "Built personally by Amit (LiteMind Studio): 11 years in business systems and automation, and 10+ web applications built and in daily use at companies. One person, start to finish." No employer named. Font 11 → 10.5 pt to fit.

## Not changed
- Slides 1, 4–6, 11–16 are word-for-word as in v9, and slide 3 has only the label change above (slide 3 PageSpeed numbers, payment example ₹11,200 + ₹11,200 + ₹5,599, 15 Dec 2026 validity).

## For Amit to check
- **CLAUDE.md pricing table** still shows Starter ₹19,999 / ₹16,999 and the old 3-year totals. Needs updating to ₹22,499 / ₹18,999 and ₹38,073 / ₹27,999 / ₹97,437.
- **Slide 2 client names** (NTPC, BHEL, RVNL, IRCON) come from their IndiaMART page, not their own website. Confirm with your friend that they are happy to have these named.
- **Slide 7** still says "Its free plan includes unlimited visitors." That is backed by the new source ("free and unlimited" static requests).

## Agreement (`SSOI-Website-Agreement.docx` / `.pdf`, 2 pages)
- `agreement.py` copied from `handoff/proposal/` into this folder (the handoff copy is untouched).
- Section 1, "Package chosen": Starter ₹16,999 → **₹18,999**. The agreement has no regular (struck-out) prices, so nothing else changed. All blanks (date, surname, signatory, proposal date, total price) are left as they were.
- Rebuilt with python-docx 1.2.0, then the PDF was exported from Word.
- Setup note: this PC has Python 3.15. `pip install python-docx` failed at first because lxml tried to build from source. Fixed by installing the ready-made lxml 6.2.0 wheel first (`python -m pip install --user --only-binary=:all: lxml==6.2.0`), then python-docx.
- Section 1 table, Growth hosting cell: "Cloudflare Pages free plan" → "Cloudflare free plan" (matches deck slide 7).
