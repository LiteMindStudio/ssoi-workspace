# Deck v14: changes from v13 (5 Dec 2026, D75)

New, separate deck. v13 (`SSOI-Website-Proposal.pptx`, `-v13.pdf`, `build.js`, `deck-text-v13.md`) is untouched.

**Files:** `build-v14.js` → `SSOI-Website-Proposal-v14.pptx` + `.pdf`; slide text `deck-text-v14.md`; plan table alone as `SSOI-Plans-v14.png` (for WhatsApp); render checks `preview/v14-slide01–07.png`, `preview/v14-contact.png`.

**Why:** after the 4 Dec call the boss wants ₹15k, compares other developers, disliked "2 hrs/month" AMC, and missed the small text in v13. Amit asked for a to-the-point deck, plans compared like a hosting plan page, big text, no hosting expiry date, hosting "about ₹800 a month".

**What changed (18 slides → 7):**
1. Cover: "Your new website: two simple plans"; badge "Pay once. ₹0 hosting bill every year."
2. Demo ready: same screenshots and QR as v13 slide 6; speed card **98 on a phone, 100 on a computer** (PageSpeed re-run 5 Dec 2026 10:53 PM IST on the redesigned test link; v13 said 100/100 from 3 Dec, before the redesign).
3. **Choose your plan:** table, Website only ₹15,000 vs Complete package ₹20,000 (BEST VALUE), 12 rows with ✔ / ✕ / text. Payment 50/50 and No GST under it.
4. 3-year cost: ₹15,000 / ₹20,000 / "a website that needs hosting: ₹28,800 for hosting + the website price" (₹800 × 36); "You save about ₹9,600 every year."
5. After launch, no yearly contract: free (hosting, admin-page changes, fixes for 3 months, padlock) vs pay when needed (domain, Google email if wanted, ₹500 per change, ₹1,500 per page, bigger work priced first).
6. Simple terms: payment, ownership, content, rounds, footer credit, price validity 31 Dec 2026.
7. Next steps + contact.

**Dropped from v13:** current-site issues and speed comparison, goals, page list, admin-page slide, "how it's built", Starter (WordPress), Enterprise, "Everything in Growth", AMC slide (hours), upsells/automation, 40/40/20 timeline, struck-out prices and "15% launch discount".

**Text size:** body 16–18 pt, table 15–16 pt, notes 13–15 pt, footer 11 pt (v13 had 9–10.5 pt in places). Titles left-aligned.

**Verified:** `node build-v14.js` clean; PDF and PNGs exported with PowerPoint COM (scratchpad script: `Presentations.Open`, `SaveAs(pdf, 32)`, `Slide.Export(png, 1600, 900)`); all 7 slides looked at. First pass fixed: centred titles, orphan words on slides 1, 4, 7, slide 6 card 3 text touching the edge.

**Wording pass (same day, Amit: "no confusions"):** cover "Pay once" → "One-time price" (payment is in two halves); table: "12 test pages" → "12 service pages", new row "Projects with photos, added by me: Up to 6 / Up to 10" (₹15k plan has only 6), Google row split into setup (both) and monthly report (Complete, first 3 months), email row marked * "You pay Google's email fee", staff training and 3-month fixes moved to a "Both plans also include" line; slide 4 "Total cost for 3 years", "A website on paid hosting: ₹28,800 hosting alone, website price is extra"; slide 5 "A small change you ask me for: ₹500 (Complete package: free for 3 months)"; slide 6 "round" explained as "one list of changes"; slide 7 says when each half is paid. All 7 slides re-exported and looked at (table footnotes first overlapped the last row; moved down).

**Email dropped (same day, Amit):** they won't buy Google email, and free forwarding wasn't worth adding, so the company email row, its footnote and the slide 5 "Company email" line are gone (table now 11 rows). Slides 3 and 5 looked at; PDF and `SSOI-Plans-v14.png` re-exported.

**Telegram alert added (6 Dec, Amit, D76):** new table row "Instant enquiry alert on phone (Telegram)": ✕ Website only, ✔ Complete (table back to 12 rows, notes moved down). Slide 3 looked at; PDF and `SSOI-Plans-v14.png` re-exported.

**Revised (7 Dec, Amit, D77):** prices ₹14,999 / ₹19,999 (Amit had said ₹19,999 on the call; ₹20,000 would look like ₹1 more); cover label "REVISED WEBSITE PROPOSAL" and "Revised 7 Dec 2026, after our call"; footer "Revised website proposal"; files renamed to `SSOI-Website-Proposal-Revised.pptx/.pdf` and `SSOI-Website-Plans.png` (old `-v14` outputs deleted). Bar lengths on slide 4 follow the prices. Slides 1, 3, 4 looked at (`preview/rev-slide01–07.png`).

**Value line + visitors (7 Dec, Amit, D78):** report row now "Monthly report: Google search + visitors" (Clarity behind it, never named); peach band under the table "Complete package is only ₹5,000 more. On Website only, the About, Clients and Equipment pages alone cost ₹4,500." (difference computed from the prices). To make room: table text 15 → 14 pt, cell top/bottom margin 0, header row 0.72 → 0.66 in (PowerPoint won't shrink rows below the text height, so a 0.26 in rowH alone cut off the last row). Slide 3 looked at; PDF and `SSOI-Website-Plans.png` re-exported.

**Table psychology pass (7 Dec, Amit):** About/Clients/Equipment on Website only ₹1,500 per page → ✕ (a price inside the cheap plan read like a hidden charge; the ₹1,500 per page stays on slide 5 and in the terms); new row "See live visitors + recordings of past visits" ✕ / ✔ (Clarity live view + recordings; "past" kept vague because recordings last 30 days); "Hosting bill every year" row moved into the bottom line ("No GST. ₹0 hosting bill every year."); rows reordered: 4 shared ✔ rows first, then the Complete extras grouped above the band; band now "Only ₹5,000 more: 3 more pages, 4 more projects, phone alerts, visitor recordings and free changes for 3 months." Slide 3 looked at; PDF and plans PNG re-exported.

**Pages, Google search, projects (7 Dec, Amit, D79):** About/Clients/Equipment row → "Total pages (with 12 service pages)": 15 / 18 (15 = Home, Contact, Projects + 12 services; 18 adds About, Clients, Equipment); "Google search setup" ✕ on Website only; "Projects with photos, added by me" row removed (limits 6 / 10 stay in the agreement); "Hosting bill every year ₹0 / ₹0" back in the table, bottom line back to "No GST. Payment…"; 11 rows so table text back to 15 pt; band "Only ₹5,000 more: About, Clients and Equipment pages, Google search, phone alerts, visitor recordings." moved up to y 4.62. Slide 3 looked at; PDF and plans PNG re-exported.

**Worth line (7 Dec, Amit, D80):** band now "Only ₹5,000 more for extras worth over ₹15,000 if added later: 3 pages, Google search, phone alerts, visitor recordings." (₹15,499 from Amit's add-on prices, private). Slide 3 looked at; PDF and plans PNG re-exported.

**Change definitions (7 Dec, Amit):** under the slide 3 table, two lines explain "1 round of changes" (check the finished site, send one list, I make them all) and "Small change" (one small job you can't do yourself on the admin page, like adding a button); training/fixes/No GST/payment merged into one "Both plans:" line; band moved up to y 4.52. Slide 5 note reworded to the same definition (shortened to one line). Slides 3 and 5 looked at; PDF and plans PNG re-exported.

**Row label (7 Dec, Amit):** "Total pages (with 12 service pages)" → "Total pages" (the bracket could read as 12 + 15). If asked: 15 = Home, Contact, Projects + 12 service pages; 18 adds About, Clients, Equipment. Slide 3 looked at; PDF and plans PNG re-exported.

**Free fixes row (7 Dec, Amit):** new table row "Free fixes if something stops working: 3 months / 3 months" (was hidden in the bottom note); small-change example moved into the row label "Small changes after launch (like adding a button)" and its separate note dropped (full definition stays on slide 5); bottom line now "Both plans: 30-minute staff training. No GST. Pay half to start, half at launch."; band at y 4.77. 12 rows at 15 pt. Slide 3 looked at; PDF and plans PNG re-exported.

**Google Map (7 Dec, Amit):** "Both plans" line now starts "Google Map with your address," (Amit promised it on the call). Slide 3 looked at; PDF and plans PNG re-exported.

**Example + map out (7 Dec, Amit):** small-change example "adding a button" → "a new section" (a button made ₹500 look steep) in the slide 3 row and slide 5 note; Google Map removed from the "Both plans" line (promise stays in `docs/` for the build). Slides 3 and 5 looked at; PDF and plans PNG re-exported.

**Page price reframed (7 Dec, Amit):** ₹1,500 per page could feel high next to ~₹1,000 a page in the plans, so slide 5 now says "A new kind of page (like Careers): ₹1,500" and the Free card says "Your team's changes, even new service and project pages" (staff can already add both on the admin page). Price kept, so the "worth over ₹15,000" anchor holds. Slide 5 looked at; PDF re-exported.

**Domain company (7 Dec, Amit):** "GoDaddy" → "GoDaddy or Hostinger" on slide 4 (note) and slide 5 (pay card): they said GoDaddy, the friend later saw Hostinger. Slides 4 and 5 looked at; PDF re-exported.

**Agreement (7 Dec, Amit):** `agreement.py` rewritten for the two plans: "Amit Debnath" (party and signature), revised proposal dated 7 December 2026, tick box Website only ₹14,999 / Complete package ₹19,999, 13-row scope table (pages 15 / 18, projects 6 / 10, admin page, enquiries, Google search, visitor recordings, monthly report, rounds 1 / 2, small changes, free fixes, training, hosting, ~4 weeks), payment 50% on signing + 50% at go-live, section 6 defines round / small change / new kind of page (₹1,500), section 8 "After launch" replaces AMC hours, domain "GoDaddy or Hostinger". Table: only header row and first column bold. DOCX + PDF (Word COM), 3 pages; all 3 looked at (page PNGs via Word `EnhMetaFileBits`; scratchpad `word-png.ps1`).

**Pages fixed + deck = agreement (7 Dec, Amit):** the demo has 15 main pages: Home (About, Clients, Contact are sections on it), Services list, 12 service pages, Projects list (+ 3 sample project pages). Earlier notes said "Home, Contact, Projects + 12": wrong (no Contact page; the Services list was missed), total was right. Slide 3 row "Total pages" → "Main pages". Agreement section 1 now repeats the slide 3 table word for word (12 rows, ✔ / ✕ in Segoe UI Symbol), then notes: training, main-page list, project pages not counted (6 / 10 added by me), Cloudflare free plan, ~4 weeks; section 6 uses the deck's wording for round and small change. Checked by script: 12/12 rows identical. Slide 3 and agreement page 1 looked at.

**About us + unlimited pages (7 Dec, Amit):** About us is a must, so a row shows it in both plans: "About us: On home page / Full page" (the demo's About us section; Complete gets a full page). New row "Add unlimited service + project pages yourself" ✔ / ✔. The "1 round" note moved into the row label "Rounds of changes (1 round = 1 list of changes)". 14 rows, table text 14 pt, rows 0.23 in, band at y 5.01, "Both plans" at 5.34. Slide 5 Free card: "even unlimited new service and project pages". Agreement section 1 mirrors it (script check 14/14 rows identical). Slides 3, 5 and agreement page 1 looked at.

**Slide 3 redesign (7 Dec, Amit: the plan slide and PNG didn't look attractive; extras like visitor recordings should look like great value):** table replaced by shapes and text boxes, same 14 rows, same words and order (agreement section 1 still matches). Complete column is a raised card (orange outline, shadow, navy header, "★ BEST VALUE" pill on its edge); Website only header sits lower. New grey subtitle under the title. Rows 8–14 sit under a navy strip "COMPLETE PACKAGE EXTRAS / Not included / ALL INCLUDED", each with an orange round icon, on a stronger peach. Green check circles and grey crosses replace the ✔ / ✕ characters. Value band keeps its words, now a rounded peach box with an orange outline (a gift icon pushed the line to 2 lines, so it was dropped). Old files kept in the session scratchpad only. Slide 3 looked at twice (first pass: star overlapped "BEST VALUE", band wrapped); PDF and `SSOI-Website-Plans.png` re-exported.
