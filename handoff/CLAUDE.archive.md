# CLAUDE.md — SSOI website revamp (LiteMind Studio)

This file is the working context for Claude Code. It is private to Amit. **Never commit it, never send it to the client.**

Put it in the workspace folder (suggested `D:\Dev\Personal\LiteMind_Studio\SSOI\`), one level above the website repo. Claude Code also reads CLAUDE.md files from parent folders, so it applies inside the repo too, without ever being inside git.

Last updated: 29 Nov 2026 (handoff from the claude.ai project "SSI").

---

## 1. Who and what

- **Me:** Amit, solo developer, brand **LiteMind Studio** (litemindstudio.com), Kolkata. No GST registration.
- **Client:** AD Structural Solutions (OPC) Private Limited, Kolkata. Formerly "Structural Solutions of India" (SSOI). Pile and foundation testing firm: HSDPT, CAPWAP, static load tests, pile integrity (PIT), cross-hole sonic logging (CSL), NDT, third-party inspection. About 36 years in business (to be confirmed).
- **Current site:** https://www.ssoi.co.in (domain on GoDaddy, no domain email yet, they use Gmail).
- **How the lead came:** a friend of Amit works there and got his boss's permission. The friend knows some React/HTML/CSS.
- **Client mindset:** cost-sensitive. Earlier they declined a ₹10–15k Google Sheets attendance app. So: win the small website job first, upsell later.
- **Goal:** an attractive revamp with a CMS so their office can edit content, a free homepage demo first, then proposal, build and launch.
- **Design references from client:** sarathygeotech.com (their favourite), shyamgeopile.com/about-us/, geodynamics.net (near-direct competitor, same services).

## 2. Status on 29 Nov 2026

- Proposal deck v9 (16 slides, PPTX + PDF) and a 2-page agreement (DOCX + PDF) are ready in `proposal/`. **Nothing has been sent to the client. No price has been shared yet.**
- Homepage demo is built (Astro + Sveltia) in `code/ssoi-demo/`. Not deployed anywhere yet.
- The old audit of ssoi.co.in is **INVALID** (Amit's call). It is kept only as `research/site-audit-UNVERIFIED.md`. Re-audit in Chrome is the first job. The real contact details used in the demo came from the same fetch, so they also need checking.

## 3. Stack (decided)

- **Astro** static site (demo is on Astro 5.18.2; Astro 7 exists but the upgrade is postponed) + **Sveltia CMS** at `/admin` (pinned 0.262.4 in the demo).
- **Hosting: Cloudflare Pages only.** Not Netlify (new Netlify free plans charge credits per build; Amit's own site stays on his legacy Netlify free plan, leave that alone).
- Node 22 on Cloudflare via `.node-version`. Amit runs Node 24 locally. He is new to Node and dislikes npm noise; keep commands simple and explain them. Don't run `npm audit fix --force`. If npm blocks install scripts: `npm approve-scripts esbuild sharp` then `npm rebuild esbuild sharp`.
- Sveltia local mode needs the folder to be a git repo (`git init` first) and Chrome/Edge (not Incognito). On the Astro dev server open `/admin/index.html`, not `/admin/`.
- CMS login on the live site: Sveltia GitHub OAuth through the free `sveltia-cms-auth` Cloudflare Worker. Editors need a GitHub account with write access to the repo (so they can technically see code; protection is the agreement, not secrecy).
- Enquiry form posts to `formEndpoint` in `src/data/site.json` (empty = demo message). Later: n8n webhook on Amit's Oracle VM (this is the lead-alert upsell) or Web3Forms.
- Hugo was discussed as a no-npm option and rejected. Astro stays.

## 4. Accounts and code handling

- **GitHub:** private repo on Amit's account registered with **litemindstudio@gmail.com**. **Cloudflare** account on the same Gmail, 2FA on.
- During build and demo, everything stays on Amit's accounts. Demo is shown on a `*.pages.dev` link. No code or files to the client before the advance.
- **Handover only after full payment:** client creates GitHub + Cloudflare accounts on their company email, Amit transfers the repo, creates the Pages project in their account, points ssoi.co.in from GoDaddy. Amit stays as collaborator if they take AMC.
- From the first commit, `.gitignore` must contain `CLAUDE.md` and `.claude/` (see `gitignore-additions.txt`). No AI co-author lines in commits for this repo: turn them off in Claude Code's settings.json for this project (ask Claude Code to set it up; the setting name has changed across versions, so check the current docs).
- Don't name Astro/Sveltia in client documents. If asked directly, tell the truth ("Astro").

## 5. Pricing

**Quoted in the deck (15% "launch discount", regular price struck out):**

| Package | Regular (struck out) | Quoted | What it is |
|---|---|---|---|
| Starter | ₹19,999 | ₹16,999 | Ready-made WordPress theme, up to 6 pages, 1 round of changes, client pays hosting (~₹5,400 + GST/yr) |
| **Growth (MOST POPULAR, the target)** | ₹32,999 | **₹27,999** | Custom Astro site + admin page, up to 15 pages, 2 rounds, ₹0 hosting |
| Enterprise | ₹64,999 | ₹54,999 | Custom site + software: up to 25 pages, client login for reports, WhatsApp alerts, AI chat, 3 rounds, server ~₹12,000 + GST/yr |

- 3-year cost shown: Starter ₹33,163 / Growth ₹27,999 / Enterprise ₹90,963 (Hostinger renewal prices seen 28 Nov 2026: Premium ₹449/mo, VPS KVM 1 ₹999/mo, +18% GST).
- Growth payment example: ₹11,200 + ₹11,200 + ₹5,599. Offer valid till **15 Dec 2026**. "No GST applicable" on everything.
- Headline selling point: **"Pay once. ₹0 server cost every year."** (domain renewal and email fees continue, paid by client; AMC optional).

> 🔒 **PRIVATE — NEVER IN ANY CLIENT DOCUMENT, EMAIL, COMMIT OR DEMO**
> - Target close for Growth: **₹24,999**, offered as a "friend's referral rate" (about 11% off ₹27,999).
> - Floor: **₹22,000**. Below that, cut scope (e.g. drop the projects section), never price alone. Don't go to ₹20k.
> - Negotiation order: hold at ₹27,999 ("already the launch price") → non-cash give first (3 months free AMC or one extra page) → one cash drop to ₹24,999 → scope cut for ₹22k.

**AMC (optional):** ₹600/month (= ₹7,200/yr) or ₹6,000/yr prepaid ("2 months free"). Covers up to 2 hrs changes/month, security/updates, monthly backup, fixes, staff help. Ad-hoc without AMC: ₹500/hour (min 1 hr). Extra page text writing ₹500/page.

**Future upsells (deck slide 15, "all under one roof"):** enquiry alerts from ₹4,999 → AI chat assistant from ₹9,999 → their own ERP (price after a free discussion). Never mention the attendance system.

## 6. Terms (in deck "Key terms" + agreement)

1. Payment **40 / 40 / 20**: 40% advance after demo approval and signing, 40% after full-site review, 20% at launch.
2. **2 rounds of changes** in Growth (Starter 1, Enterprise 3). Extra rounds, new pages or features quoted separately.
3. Website, code and content become the client's **after full payment**. Until then they stay on Amit's accounts.
4. AMC covers only code Amit delivered. If someone else changes code, fixing it is charged.
5. **Footer credit** "Designed by LiteMind Studio" by default, stated plainly. Removal = one-time ₹1,500. Never trade it for a discount.
6. **Client provides all content** (text, photos, logos, certificates, project details) and is responsible for its accuracy. Late content moves the launch date. No drone or photography work.
7. Quote valid till 15 Dec 2026. A simple written agreement is signed before the advance. Digital acceptance (signed scan, or "Agreed" by email from a company ID) is fine; paper is optional.
- Agreement extras: advance non-refundable once work starts, portfolio rights, liability capped at amount paid, Kolkata jurisdiction, content due within 7 days. Blanks still to fill: date, Amit's surname, client signatory, proposal date, total price.

## 7. Free extras with Growth

- Google Search Console setup (Amit already knows it).
- 3 months free support after launch.
- **Google Workspace** email setup (e.g. info@ssoi.co.in); mailbox fee paid by client directly to Google. Not Zoho. INR price not verified, so not quoted.
- **Google Maps / Business Profile: only "available on request", no price.** Amit has not done it before; verification needs the client's office (video/postcard). Amit does not need a profile for himself now.

## 8. Writing rules (deck, emails, WhatsApp, site copy)

- Plain, simple **Indian English**, human-sounding, no jargon (no "CMS", "SEO", "staging" in client docs; say "admin page", "Google search", "test link").
- First person **"I"** (Amit works alone and the client knows it). No mention of games/apps from LiteMind.
- Kind and factual about their current site; the friend works there. Don't mock. Show issues live on a call rather than as screenshots in the PDF.
- Every cost must be checked against the real provider, with date and source. No guessed numbers. Mark anything made up as a sales choice.
- Branding: LiteMind navy #16163F, orange #EE6C2A, rust #B64A14. Contact on docs: WhatsApp +91-9205142770 (label "WhatsApp", not "Phone"), amit@litemindstudio.com, litemindstudio.com.
- Logos live in `E:\Personal\LiteMindStudio\litemind-site\branding` (and `design-assets/brand`) — **read-only, never modify that repo**. Copies are in `proposal/brand/`.
- **Always update both PPTX and PDF together** (Amit edits the PPTX himself). Rebuild with `proposal/build.js` (pptxgenjs) and `proposal/agreement.py` (python-docx).

## 9. Sales approach

- Show the demo first (call or in person, on the boss's phone), then send the PDF the same day.
- Use the PageSpeed comparison (deck slide 3): ssoi.co.in mobile 57/79/88/62, desktop 56/79/92/62 vs litemindstudio.com 99–100. Run pagespeed.web.dev live on the call; don't send saved report links.
- If the friend asks about language/stack: "The final site is plain HTML and CSS, no server. Python comes in later for automation or ERP, that's my strong area."

## 10. Where things are (in this handoff folder)

- `docs/01-decisions-log.md` — every decision with date and reason.
- `docs/02-findings-research.md` — what was checked, what is verified and what is not.
- `docs/03-open-items.md` — **start here**: what to re-verify and what is pending.
- `docs/04-demo-notes.md` — how the demo is built and what is placeholder.
- `docs/05-proposal-deck-text.md` — the deck as plain text.
- `research/site-audit-UNVERIFIED.md` — old audit, invalid.
- `proposal/`, `code/ssoi-demo/`, `code/astro-sveltia-test/`, `screenshots/`.
