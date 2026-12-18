# Design review — preview `client-feedback-samples` (17 Dec 2026)

Senior-designer audit of the home page, the Services page and one service page (HSDPT), checked live on the preview link at desktop 1440×900, tablet 768×1024 and phone 375×812. Private to Amit (mentions samples and internal branches).

## Verdict

**7.5 / 10. Keep the style; polish the finish.** The base is right for a pile-testing firm: charcoal + safety orange, condensed capital headings, real site photos, real client logos and a real CAPWAP report. It already looks better than most Indian testing-firm sites. What stops it from feeling "stunning" is not the style but: a muddy hero, unfinished-looking placeholders, too much repetition and length, and a few layout gaps on tablet and phone. A full redesign would cost days and add risk without a clear gain.

## What already works (say this to the friend)
- Real proof everywhere: 30 client logos (NHAI, RVNL, Tata, Afcons, NTPC…), site photos, an actual CAPWAP report, certificate scans, 4.9★ Google box.
- Clear order: hero → clients → tests → about → certificates → report → process → reviews → projects → FAQ → contact.
- Phone: sticky Call / WhatsApp / Get a quote bar, swipe rows, big buttons, no sideways scroll.
- Service pages are strong: breadcrumb, quick facts, numbered steps, sticky "Need this test?" card with call + WhatsApp, other tests.
- The dark "Five clear steps" band with the pile drawing is the one memorable, signature moment.

## Gaps, most important first

| # | Where | Problem | Fix |
|---|---|---|---|
| 1 | Hero (all sizes) | Heavy dark overlay makes photos muddy; slide 1 (people under a blue tarp) is busy and doesn't read as "testing". Headline "Strength in every structure" is generic. No proof in the first screen. | Lead with the sharpest photo (HSDPT crane or kentledge stack); gradient only on the left third; slow zoom on the photo. Add a proof strip at the hero bottom: "4.9★ Google · 18+ national clients · NHAI · RVNL · Pan-India". Consider one strong slide instead of three. |
| 2 | Tablet hero | Only about 40% of the screen tall, feels squashed. | Min height ~70vh on tablet. |
| 3 | Unfinished signals | SAMPLE tags, 3 of 5 certificates are grey placeholders, "Scans to be added", 2 sample case studies, sample reviews. To an owner this reads "not done". | For the owner's viewing use the live-style build (samples hidden). Replace placeholder certificates with neat issuer cards (BHEL / RVNL / East Central Railway logo + title) until scans come. |
| 4 | Repetition | "18+ national clients" shows in the stats tile and again right below as a badge on the About photo. "Since 2018" tile still SAMPLE. | Keep the number once; move the stats into the hero strip (#1) and drop the stats row. |
| 5 | Numbers don't match | Home: "All 13 services" and "12 test methods"; Services page: "Twelve test methods"; 13 cards listed. | Pick one: "13 services" or "12 test methods + inspection". |
| 6 | Page length | ~11,000 px on desktop, ~14,500 px on phone (about 18 phone screens). Contact alone is 2,300 px on phone, reviews 1,400 px. | Reviews and certificates as swipe rows on phone; certificates: show 4 + "View all"; FAQ 4 items. |
| 7 | Same rhythm everywhere | Every section is eyebrow + capital heading + paragraph + 3 cards, on white/grey. Only the process band breaks it. | Add 1–2 more "moments": a full-width photo band with one line ("Every pile we test carries a bridge, a plant or a tower"), or put the CAPWAP report on a dark band. |
| 8 | Certificates (desktop) | Collage leaves a big empty area under the first certificate. | Balance the columns (lead certificate spans 2 rows) or an even 3-across grid. |
| 9 | Contact (tablet, phone) | Form comes after 5 contact cards + map; the bar's "Get a quote" lands on the section top, not the form. Desktop: blank space under the form. | On small screens put the form first; contact cards 2-across on tablet; link straight to the form. Desktop: map goes under the form in the right column. |
| 10 | Too much orange (phone) | "Get directions", "Send enquiry" and the bottom bar are all solid orange within one screen. | Make "Get directions" an outline button; orange only for the main action. |
| 11 | Image sharpness | Logo file is 170 px wide shown at 112 px: soft on phones and Mac screens. Hero photos are 1440 px wide: soft on large or retina screens. | Ask for the logo as SVG/PDF or re-trace it; export hero photos at 2560 px (still WebP, ~250 KB). |
| 12 | Phone menu | Half the screen is empty under the links. | Add call, WhatsApp, email and office hours there. |
| 13 | Footer | Logo sits in a white box, looks pasted. | Use a white (reversed) version of the logo. |
| 14 | Small type issue | Project title breaks as "NH-" / "19". | Non-breaking hyphen in "NH‑19". |

## Should we change the style?

- **Recommended: keep the current industrial style, polish it** (table above). It matches the trade, the owner has seen it, and the real content is already in it.
- **Option B, only if they want a "consultancy" feel:** lighter, more white space, thin blueprint grid lines, report-style numbers, fewer cards (closer to geodynamics.net). Branch `bpc-style` is a lighter look already built and on hold; show it only if they ask for an alternative.
- **Avoid:** glass effects, heavy scroll animations, all-dark pages, stock photos of skyscrapers or hard hats. Engineers trust plain, sharp, real.

## "Wow" ideas the owner will remember (pick 2–3)
1. **Hero proof strip** with counting numbers and real logos (from #1). Cheap, big impact.
2. **Owner's message in About:** Dipankar Modak's photo, name and two lines. Owners love seeing themselves; it also builds trust. Needs his photo and OK.
3. **India map with project pins** from the 8 real projects (NH-19, etc.); tap a pin, see the project.
4. **"Which test do I need?" helper:** 3 questions (new or working pile, load, time) → suggests a test and opens WhatsApp with the answers filled in.
5. **Short silent site video** in the hero (they have site videos on their Google listing; needs the originals).

## Suggested order
1. Quick wins: **done 17 Dec on `client-feedback`** (#4, #5, #10, #12, #13, #14; log 19p). Hero left as is: the photos are only 760 px and the dark tint hides that; lighten it once originals come.
2. Next, 2–3 days: ~~proof strip (#1), contact order (#9)~~ done 17 Dec (log 19p); certificates (#3, #8) and phone length (#6: certificate and review swipe rows; FAQ kept) done 17 Dec; certificate layout (#3, #8), page length (#6), one extra photo band (#7).
3. Needs their material: sharp logo, 2560 px photos, owner photo, site video, real reviews, renewed scans.
