# Open items and things to verify

Start here in Claude Code. Top items first. Tick them off as you go.

## A. Re-verify (top priority)

- [ ] **1. Re-audit ssoi.co.in in a real browser.** Run `claude --chrome` (Chrome open, Claude extension signed in). Read only: no forms, no logins. Check home and every inner page: hero text, counters, projects, testimonials, typos, Contact button target, menu, slider, alt text, mobile zoom, footer, social links. Write a fresh `research/site-audit-v2.md` with screenshots. The old `research/site-audit-UNVERIFIED.md` is invalid.
- [ ] **2. Fix or remove deck slide 2 ("A few quick fixes")** based on item 1. Every quoted line on it came from the invalid audit. Update PPTX and PDF together.
- [ ] **3. Confirm the client's real details** used in `code/ssoi-demo/src/data/site.json`: company name, phones and names, WhatsApp, email, address, tagline, "36 years", motto, office hours. Ask the friend where the site is unclear.
- [ ] **4. Re-check the reference sites in Chrome** (sarathygeotech.com first, then shyamgeopile.com, geodynamics.net): sections, slider style, colours, fonts, what to borrow. Compare with the demo and adjust.
- [ ] **5. Re-check deck claims about providers** before sending: Cloudflare Pages free limits (unlimited bandwidth, builds per month), Hostinger renewal prices (₹449, ₹999 + GST), and recompute the 3-year chart if they changed.
- [ ] **6. Re-run PageSpeed** on ssoi.co.in and litemindstudio.com close to the send date; update slide 3 if numbers moved a lot.
- [ ] **7. Re-read the whole deck as the client would** (`docs/05-proposal-deck-text.md`). Check the "Fully yours / Everything in your name, no lock-in" lines (slides 7 and 10) don't clash with "stays on my accounts until full payment" (slide 13). Suggest wording like "becomes fully yours after the final payment".

## B. Demo, before showing the client

- [ ] Replace SVG banner art with real photos if the friend can share some (photo field per slide in the CMS).
- [ ] Decide what to do with "Sample" items (counters, 3 projects, 8 client logos, 4 certificates); keep the tags visible in the demo.
- [ ] Read all "Draft text" service descriptions; make them sound like Amit.
- [ ] Add the client logo (`logo` in site.json is empty).
- [ ] Push to a private GitHub repo (litemindstudio@gmail.com), deploy on Cloudflare Pages, share only the `*.pages.dev` link.
- [ ] Set `repo:` in `public/admin/config.yml`; set up the `sveltia-cms-auth` Worker + GitHub OAuth app for live CMS login (README has steps).
- [ ] Re-run Lighthouse/PageSpeed on the live link.
- [ ] Add `CLAUDE.md` and `.claude/` to `.gitignore` before the first commit (`gitignore-additions.txt`). Turn off AI co-author lines.

## C. Proposal and agreement

- [ ] Fill agreement blanks: date, Amit's surname, client signatory, proposal date, total price.
- [ ] Optional: a CA or lawyer friend looks over the agreement.
- [ ] Decide whether to keep the Enterprise tier (only if Amit is willing to build it if picked).
- [ ] Be ready to defend the struck-out regular prices, the 15 Dec deadline and the ₹4,999 / ₹9,999 starting prices (sales choices).
- [ ] Rewrite the WhatsApp message to the friend with current facts (old one is in the superseded strategy doc).
- [ ] Send test mail to amit@litemindstudio.com to confirm it lands.
- [ ] Recharge the +91-9205142770 number once the project is confirmed.

## D. Pending decisions / learning

- [ ] Form endpoint: n8n webhook on the Oracle VM (lead-alert upsell) or Web3Forms for launch.
- [ ] Google Business Profile for the client: only if they ask; learn the flow first (claim if exists, create on their Google account, add Amit as Manager, verification by video/postcard at their office).
- [ ] Astro 7 upgrade: postponed; decide before the real build starts.
- [ ] Google Workspace INR price: check on the sign-up screen if the client asks (Business Starter).

## E. Done (for reference)

- Proposal deck v9 (16 slides) + agreement ready, nothing sent.
- Homepage demo built (`code/ssoi-demo`).
- Stack tested locally by Amit and working.
