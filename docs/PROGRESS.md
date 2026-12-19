# Progress: SSOI website pitch

> **Read this whole file at the start of every session.** Keep it under 10 KB and true *now*:
> overwrite § Start here, delete done items (record them in `log/` or `decisions.md`). No dated session notes here.

## Start here

**16 Dec 2026: site LIVE on https://www.ssoi.co.in** (`ssoi-website/`, `main` at `a587a00` = live; on GitHub, D93). Old host died; owner + friend asked; zone on Amit's Cloudflare, apex → www, still noindex, sample items hidden, form sends via WhatsApp (D82). **Real content from the old site is live (D89):** 8 projects, 7 certificates with their years (ISO/NABL expired), photos, 30 client logos, logo loader, full company name.

**Deal:** client chose **Complete ₹19,999** (15 Dec). **No agreement now (D83):** the owner read it as distrust; deal is verbal via the friend, don't chase the 15 Dec email. Work first, then the friend helps get the ₹10,000 advance. **Unpaid.** Free Google Workspace setup offered (Base plan, client pays Google). **Their own Cloudflare account at the advance, code at full payment** (D85, stages + admin access in `commercial.md` § Accounts). Deck: `SSOI-Website-Proposal-Revised.pdf` (v14).

**Offer:** Website only ₹14,999 vs Complete ₹19,999; scope, after-launch prices (₹500 change, ₹1,500 new kind of page) and 🔒 floor/walk-away in `commercial.md` § Final offer (D75, D77–D80). 🔒 Later: ₹2,999/yr care plan in month 3 (D78). Don't name tools before the advance.

**Pending, in order:**
00. **Branch `client-feedback` (D90–D96, committed, 35 logos): friend's rounds, NABL, director + team, photos.** Merge into `main` + deploy only on Amit's word. Open: director photo + message, team names/roles/photos, OK for pump-operator photo (face).
000. **Branch `mixed-look` (D99, `c970f60`, preview `mixed-look`) = the friend's look, on `next` + `next-samples` (19 Dec).** Friend gets `next` (samples only to ask for photos); then merge into `client-feedback`. Motion ideas: log 19 Dec. `clean-look` stays for the owner.
0. **Polish the live site (`main`)**: it is the real site now, not a demo; owner back ~22–23 Dec. Ask the owner (via the friend): OK to show the NABL TC-16940 scan/symbol, renewed ISO 9001 scan (then swap scans + years in `certificates.json`), OK for client names/logos and project details (`client.md` § Old site database). Branch `real-content` is merged; new work goes on `main`. BPC look on branch `bpc-style` (`260941a`) **on hold, not shared**; show only if asked (`docs/howto.md`).
1. Visible work first (real logo, photos, service texts, 2–3 projects; no Complete extras), then ask for the ₹10,000 advance via the friend; if nothing after about a week, pause. Before it: moonlighting check (`litemind-business/checklists/before-yes.md`); add SSOI as a code to `litemind-business/pipeline.md`.
2. Assets from the friend (`proposal/msg-friend-assets.md`: logo, photos, certificate scans, founding year, OK for client names, real projects) and whose email their own Cloudflare sign-up uses. Answers → `docs/client.md`; untick `sample` on items once real.
3. Still open (`docs/review-2026-11-30.md`): original photos, 2–3 real projects, 1 unconfirmed About claim (in-house CAPWAP).
4. Site changes: skill `site-change` (live deploy only when Amit asks).
5. **Admin demo: decide after tonight's review** (D91); from `main` after the merge. Plan: `docs/website.md` § Admin demo mode. Also test the Test-groups dropdown there.

**At full payment (D86, not before):** live admin login (GitHub OAuth app + `sveltia-cms-auth` Worker; `repo`/`base_url` in `public/admin/config.yml`), training.

**After the advance (build phase):** real content (projects with photos, SSOI-reviewed service texts); Complete only: full About us (Shyam-style profile), Clients, Equipment pages, Google Sheet + Telegram alert, Search Console, Clarity in their login + report script (D78); both: Google Map on Contact (promised, not in deck; "Share → Embed a map" iframe, no API key; load lazily); **fresh client repo, one commit "Website v1.0"** (D53), README cut to client essentials (admin page, contact me; D84), Amit's until full payment; enquiry form (`ssoi-website/README.md` § Enquiry form; test one real enquiry); launch checklist in `ssoi-website/README.md`; company email (no MX on ssoi.co.in now).

## Open questions for Amit

None.
