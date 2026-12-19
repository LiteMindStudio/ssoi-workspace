# Office workflow upsell (work order → test → report → payment)

> 🔒 Private. Research only, 19 Dec 2026. **Pitch only after the website's full payment** (advance still unpaid). Source: friend's Excel screenshot + his verbal steps (18 Dec 2026). Nothing here is confirmed by the owner. Limits and prices marked "check" are from memory: verify on the official page before quoting.

## 1. What they do today (friend, 18 Dec)

1. Make a work order, email it to the client.
2. Site visit and testing.
3. For tests where the machine doesn't save values, staff note the values and send them to a fixed email id and WhatsApp.
4. Make the reports.
5. Send reports to the client by email and WhatsApp.
6. Track payments received and pending.

## 2. What the Excel shows (one tab per client)

Tabs: SAHIL PROJECT, RCL, ARCHITECHTUREAND CONSULTANT, chunni lal mardhya, Sures…, more.
Columns (headers not visible, read from the data):

| Col | Example | Likely meaning |
|---|---|---|
| B | 04.11.2026 | Test date |
| C | SAHIL PROJECT | Client / project |
| D | BANKRA NAYABAZ | Site |
| E | PIT-20, CSL-06 | Test type + count (piles?) — **ask** |
| F | 1264 | Report serial |
| G | SSI/NDT-PIT/SER-SPPPL/WBD-A2604 | Report reference |
| H | ADSS/26-27/242 | Invoice number (FY 26-27) |
| I | 06.11.2026 | Invoice date |

Pain points visible in the sheet (be factual, a friend works there):
- Dates are typed as text ("15.12.2026", format General), so they can't be sorted or filtered by month.
- One tab per client: no single list of "reports not yet sent" or "invoices not yet paid"; totals need manual adding.
- No payment columns on this tab: payment tracking lives somewhere else (or in someone's head).
- Numbers (report serial, reference, invoice) typed by hand: easy to repeat or skip one.
- Same test written two ways ("PIT- 21" / "PIT-21", "CSL-6" / "CSL-06").
- Rows 45–46 (15 Dec tests) have no report or invoice yet: the "pending" list is only visible by scrolling.
- One invoice (ADSS/26-27/284) covers two visits: the system must allow one invoice for many tests.

## 3. Proposed workflow ("one register, everything flows from it")

One Google Sheet = the master register. Every step adds to the same row, so status is always visible.

| Step | Today | With the system |
|---|---|---|
| Work order | Typed, emailed | Small form → WO number auto (e.g. SSI/WO/26-27/001) → PDF from their template → emailed to client, copy in Drive |
| Site test | Values on paper, sent to email + WhatsApp | Phone form for site staff: pick WO, pile no., values, photos → saved straight into the register; office gets an alert (email / Telegram) |
| Report | Made by hand, serial typed | Report serial + reference auto; cover page / summary filled from the data; PDF into a Drive folder per project. Machine software output (PIT/CSL analysis) stays as it is: **we only number, collect and send** — ask what the report really contains |
| Send report | Email + WhatsApp by hand | One button: email with PDF attached; WhatsApp message ready to send (free click-to-chat) or automatic (paid, see § 5) |
| Invoice | Number typed | Number auto (ADSS/26-27/xxx), one invoice can cover many tests, PDF from their format. **Ask** if they are GST registered and who makes invoices now (Tally?) — don't replace their accounts software |
| Payments | Tracked separately | Mark received (date, amount, mode); outstanding per client with age (0–30 / 31–60 / 60+ days); Monday email to the owner: "₹X pending from Y clients"; optional polite reminder to client |
| Owner view | Ask staff | One dashboard page: tests this month, reports pending, invoices unpaid, top clients |

Statuses per row: WO sent → Tested → Report ready → Report sent → Invoiced → Paid (part / full).

## 4. Two ways to build it

| | A. Google Sheet + Apps Script (start here) | B. Web application (later) |
|---|---|---|
| Feels like | Their Excel, on Google | A proper app with login |
| Runs in | **Their** Google account (Drive, Gmail, Sheet) | A small server or Cloudflare Workers + database |
| Running cost | ₹0 (Workspace optional, they may take it anyway, D83) | Low but not zero; Amit runs it |
| Build time | 1–2 weeks part time for v1 | 4–6 weeks |
| Phone entry | Google Form or Apps Script web page | Proper mobile page, offline possible |
| Good for | 1–10 staff, hundreds of rows a month | Many staff, roles, client portal ("download your reports") |
| Limits (check) | Daily email quota (consumer Gmail ~100 recipients/day, Workspace ~1,500), script run time 6 min per run | — |

~~Plan: build A first.~~ **Amit, 19 Dec: go with B (web app).** A Google Sheet reads as a one-time setup, so no monthly fee is possible; a web app on Amit's server justifies a small monthly fee. Hosting: see § 9 (Django on Amit's Oracle server preferred, 19 Dec). A stays the fallback if they refuse any monthly fee.

## 5. WhatsApp

- **Free:** "Send on WhatsApp" opens WhatsApp with the message typed (same as the website form, D62). Staff tap Send and attach the PDF (or the message carries a Drive link).
- **Automatic:** only Meta's official WhatsApp Business Platform on **their own** Meta business account, approved templates, separate number; per-message fee (utility ~₹0.12–0.15, third-party 2 Dec, check Meta's rate card). Never unofficial tools (number gets banned). Amit's own Facebook is restricted: never from his account.
- Start with free; offer automatic as a paid extra.

## 6. How to make them interested (owner has said no to automation before)

- **Don't say "automation", "software", "ERP".** Say what he gets: "see who owes you how much in one tap", "reports go out the same day the test is done", "no report number ever repeated".
- **Sell through the friend's pain first.** He does the data entry; he will push it inside.
- **Show, don't pitch:** a 5-minute phone demo with **sample** data copied from the shape of their sheet (made-up clients and amounts, never their real data without the owner's OK).
- **Start with the money part.** A payment-pending list is the easiest "yes" for a cost-shy owner: it pays for itself if one late payment comes in earlier.
- **Low-risk start (Amit, 19 Dec):** first month free on a small first part, then pay. "Stop any time, and you get all your data in Excel plus every report PDF."
- **Friend's advice (19 Dec):** first give them something useful so they get interested in going digital; they said no to the attendance app because of the ₹10k price. So: no big number at the start; value first, price later. Never mention the attendance app to the owner.
- **No "you are my first lab" line (Amit).** Referrals should come on their own: if they like it, they tell their clients; the client report page carries a small "Made by LiteMind Studio" line that their clients see.
- **Free quick win (optional):** turn their current Excel into one clean list with a pending view — only with the owner's OK to share the file.

## 7. Pricing (revised 19 Dec, web app model)

Amit, 19 Dec: market demand is low (AI); they won't pay ~₹24k a year; ₹15k setup is too much right after a ₹20k website. SSOI is worth more as a **reference** (showcase, referrals to other labs) than as revenue. Free Google Workspace setup already promised verbally (D83). Wants: small monthly maintenance fee, value shown first. Revised shape after the friend's advice (sales choice, not checked against the market):

| Step | Price |
|---|---|
| Part 1 (register + invoices + payments pending) | **Free for 1 month**, no setup fee |
| After the free month | ₹799/month shown → ₹499 settle (₹4,999 yearly prepaid) |
| Each later part (work orders + site entry, reports + client page, lab) | Monthly goes up a little per part (e.g. +₹200–300), or a small one-time fee if they prefer; price each before building |

- Build cost of part 1 (~1 week) is Amit's investment: keep it small, generic, reusable for other labs.
- **Case study only with their OK**, asked after they are happy (not as a condition of the price).
- **Phases:** see § 10.
- **Use the Workspace setup:** staff log in with their company Google accounts, report PDFs saved to their Google Drive, emails from their company address. Workspace becomes part of the app, so the free setup earns its keep.
- **Name it "running and care fee", not "server fee".** They know Cloudflare is free for the website (D78); a bare "server fee" invites "why pay?". It covers: server and storage for report PDFs, daily backup, logins and safety, small fixes, help on WhatsApp.
- **Gives when they bargain, in order:** monthly ₹799 → ₹499 → yearly prepaid discount → a later part free for a month. Keep the gap believable (owner read the agreement as distrust, D83).
- **Extra paid work:** changes ₹500 each (same as the website), new module or report format ₹2,000–5,000 priced first, automatic WhatsApp at cost + a small fee.
- **Who owns what (say it upfront, not at the end):** their data is theirs (Excel/PDF export any time, also if they stop); the app itself stays Amit's (licence to use; no code handover, unlike the website). If hosted in their account (§ 9 A) and they stop paying, it keeps running but gets no fixes, updates or help: the fee buys care, not access. This is what lets Amit reuse it.
- **The real revenue: one product, many labs.** Build it generic (test types, report formats, invoice prefix as settings) and offer the same app to other pile-testing / NDT labs at ₹500–1,000 a month each. SSOI = first customer and reference.
- Year 1 for SSOI ≈ ₹5–6k; more as parts are added. Not worth it alone: worth it as the first install of a product for labs.

## 10. One app for everything ("ERP", never that word to the owner)

Friend (Dec 2026): they are setting up their own lab, may take about a year. So the app should grow into one place for the whole business, one part at a time, each part paid for by the value of the last:

| Part | What | Why they'd want it |
|---|---|---|
| 1 | Test register, invoices, payments pending, owner's Monday email | Money: who owes what (free month) |
| 2 | Work orders, site entry from the phone, report numbers | No paper, no repeated numbers |
| 3 | **Client page:** their clients log in and download their own reports; a **QR code on every report** that opens a "this report is genuine" page | Fewer "send me the report again" calls; forged reports are caught; their clients see the app (referrals) |
| 4 | **Lab** (when it opens): samples received, tests, results, equipment calibration due dates | Ask what the lab will test and what NABL needs from them; don't guess |
| Later | Staff, quotations, expenses, simple reports | Only if they ask |

- One app, one login, one database; each part is a Django app inside it, switched on per lab.
- Don't build ahead of them: build each part only after the one before is used and paid.

## 11. Data safety and our responsibility

Hosting their data makes Amit responsible for keeping it safe and getting it back. Plan:

- **Database: Postgres on Amit's server** (already running, `litemind-server`). Their data is related tables (clients → work orders → tests → invoices → payments): a relational database fits; MongoDB doesn't.
- **External managed databases checked (19 Dec, official pages):**
  - Supabase free: pauses after a week of low activity; **no backups on the free plan**; daily backups need Pro ($25/month, more than our whole fee).
  - MongoDB Atlas free: 512 MB hard limit; backups only as a paid preview ($0.10/day), not offered everywhere; idle free clusters may be switched off.
  - So the free plans don't give what we want (backups), and the paid plans cost more than SSOI pays. **Losing data is prevented by backups, not by a different database.**
- **Backups (3 copies, 2 places, 1 outside):**
  1. Nightly database dump on the server (script exists: 14 days on the server, 30 days on Google Drive; finish setup first).
  2. Copy outside Oracle and outside Amit's Google: e.g. Cloudflare R2 free 10 GB (needs a card) or another drive.
  3. Their own copy: an automatic monthly Excel export of all their data, emailed to the owner. If everything else fails, they still have it.
  - Report PDFs backed up the same way.
  - **Test a restore every month** (into a test database). A backup never restored is a guess.
- **Say it in writing, short (owner disliked the agreement, D83):** one WhatsApp/email message, not a contract: "Backed up every night, kept 30 days; if something goes wrong I restore the last night's copy; you get your full data in Excel every month and any time you ask." Limits Amit's promise to restoring the last backup.
- **Personal data:** their client contacts are personal data under India's data protection law (DPDP Act 2023); check what it asks of a small service provider before going live.
- Same checklist as § 9: pay-as-you-go + budget alert, uptime check, export working, before any real data.

Sources: supabase.com/kb/faqs/platform/free-project-pausing, supabase.com/pricing, mongodb.com/docs/atlas/reference/free-shared-limitations/, mongodb.com/docs/atlas/backup/cloud-backup/free-cluster-backup/.

## 9. Where to host (checked 19 Dec 2026, official pages unless noted)

| | A. Their Cloudflare account (with the website) | B. Amit's own server | C. Their own Oracle Free Tier account |
|---|---|---|---|
| Their cost | ₹0 (Workers + D1 free) | ₹0 | ₹0 if it stays inside Always Free; owner's card on file |
| Fits the plan | Their Cloudflare account is made at the advance anyway (D85) | Best for one app serving many labs | Separate new account just for this |
| Free limits | D1: 500 MB per database, 5 GB per account, 100,000 rows written and 5 M read per day; over the limit, queries fail until 00:00 UTC (no surprise bill) | Amit's server = **Oracle Always Free on his own account** (Amit, 19 Dec): A1 2 OCPU + 12 GB, 2 AMD micro (1/8 OCPU, 1 GB each), 200 GB block storage total | A1: 2 OCPU + 12 GB RAM always free (not 4 + 24); trial = $300 for 30 days |
| Risks | R2 (file storage) needs a card and bills over the free 10 GB (community reports) → keep PDFs in their Google Drive instead | If it is an Oracle Always Free box: **idle instances get reclaimed** (CPU, network and memory under 20% over 7 days); a small office app is idle most of the time. Pay-as-you-go keeps Always Free free ("Oracle doesn't charge for Always Free resources after you upgrade", docs) but the docs page doesn't say it stops reclaim (only community claims; FAQ page refused our fetch) → before any client app: upgrade + budget alert, and confirm in the console / with Oracle | Same idle reclaim; trial-time paid resources deleted when the trial ends; foreign billing on a cost-shy owner's card; Indian card / capacity sign-up problems are often reported (community, not checked) |
| Amit's work | No server to patch; updates + daily backup export to their Drive | Patch, back up, monitor | Patch OS, back up, monitor (most work) |
| Data | In their account | In Amit's account (promise export any time) | In their account |

~~Suggestion: A for SSOI.~~ **Revised after reading `../litemind-server`, `../litemind-api`, `../litemind-ops` (19 Dec): B for SSOI.** Amit's Oracle box is already a working platform: Docker, Caddy (HTTPS per subdomain, rate limits), shared Postgres 18, n8n (email/Telegram flows), a Django app template (`litemind-server/templates/django-app`), a Django login with authenticator codes (`litemind-ops/accounts`), HTML → PDF with WeasyPrint (`litemind-api`), nightly backup script to Google Drive (not finished). Python/Django is Amit's strong area; Cloudflare Workers would mean TypeScript, SQLite (D1) and no WeasyPrint, in a stack he is new to. A client app also adds memory use, which helps the idle-reclaim reading (target above 25%, `litemind-server` PROGRESS). **Avoid C** (most upkeep, owner's card, no gain).

### B in practice (plan, nothing built)

- **New repo** (generic name, e.g. `lab-office`, SSOI = first lab) from the Django template; own Postgres database; a `Lab` model from day one so other labs can join later.
- **Address:** `office.ssoi.co.in` (A record in their Cloudflare zone → server IP, grey cloud) or a LiteMind subdomain; Caddy block like the other apps.
- **Login:** reuse `litemind-ops/accounts` (password + authenticator code); roles: owner, office, site staff.
- **Pages:** register (one row per test), work orders, site entry (phone), report numbers, invoices, payments pending, owner dashboard; Excel/PDF export button.
- **PDFs:** WeasyPrint templates (work order, invoice, report cover). **Report PDFs never in `/srv/media`** (Caddy serves it publicly): store privately, download through Django after login.
- **Email:** from their Workspace address (SMTP; check Workspace's sending option before building). **Alerts:** n8n → Telegram/WhatsApp, already running. **Monday payment email:** cron or n8n schedule.
- **No free AI models on client data** (`litemind-api` rule: free tiers may log or train).
- **Before real client data, all must be done:** pay-as-you-go upgrade + ₹1 budget alert; nightly backups running and **one restore tested**; outside uptime check; data export working. Single server = Amit's on-call duty: say "data kept in Mumbai, backed up nightly".

Sources: developers.cloudflare.com/d1/platform/pricing/ and /limits/, /r2/pricing/, community.cloudflare.com (R2 card), docs.oracle.com FreeTier "Always Free Resources", oracle.com/cloud/free/faq/.

## 8. Questions for the friend (after full payment)

1. Who fills what, on site and in office; how many staff; phones (Android?).
2. Which tests have no machine-saved values; send one filled sample sheet.
3. One sample work order, one report, one invoice (blank or old).
4. Column E meaning; report reference format (SPPPL, WBD, A2604 = ?).
5. GST registered? Invoices in Tally or Excel? Where payments are tracked now.
6. Tests and invoices per month (sizes the email quota).
7. Do they use Google (Gmail) or another email; will they take Workspace (D83)?
8. Who chases payments today, and how much is usually pending.
