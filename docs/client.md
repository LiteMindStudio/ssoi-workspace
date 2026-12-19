# Client facts: AD Structural Solutions (SSOI)

> One home for facts about the client. `ssoi-website/src/data/site.json` mirrors the contact part.
> Status: ✅ confirmed (on their site or by Amit) · ⚠️ seller-supplied / unconfirmed · ❌ unknown. Source and date for each.
> Before writing any client copy, use only ✅ items as plain fact; ⚠️ items need a "Sample" tag on the demo and stay out of the deck.

## Company

| Fact | Value | Status / source |
|---|---|---|
| Legal name | AD Structural Solutions (OPC) Private Limited | ✅ ssoi.co.in |
| Former name | Structural Solutions of India (SSOI) | ✅ ssoi.co.in |
| Owner | **Dipankar Modak** (boss; decision maker) | ✅ Amit 30 Nov 2026; IndiaMART "Company CEO: D Modak" |
| Second contact | Ravi Saini (role unknown) | ✅ ssoi.co.in |
| Experience | Site says "36 Years Experience Working", **likely template text: don't use**. Friend says the business is 7–8 years old (⚠️, owner to confirm ~2 Dec). TradeIndia: SSOI "Established in 2014", proprietor Mr Dipankar Modak (⚠️ seller-entered, checked 30 Nov 2026). Justdial reportedly says 2018 (not opened: 403). Demo shows "Since 2018" with the Sample tag as an assumption (D73). Ask the owner: start year of SSOI, and is 36 years his own experience? | ❌ founding year of SSOI: ask |
| Incorporated | OPC incorporated 9 Jan 2024, CIN U43900WB2024OPC267405, RoC Kolkata II, sole director Dipankar Modak (DIN 10458698, from 9 Jan 2024), paid-up ₹1,00,000 | ✅ falconebiz.com (MCA data, page updated 11 Sep 2026), checked 30 Nov 2026 |
| Office hours | Mon–Fri 10 AM–6 PM, Sat 10 AM–4 PM, Sun closed (on the demo, D71) | ✅ their Google Maps listing, checked 3 Dec 2026 |
| Team size | 11–25 people | ⚠️ IndiaMART |
| Tagline | "Strength in Every Structure" (also "Innovation in Every Build") | ✅ ssoi.co.in banner |
| Motto | "Upholding & enhancing the honor & Integrity & Dignity of Engineering Profession" | ✅ ssoi.co.in footer |
| Logo | SSI mark, orange #F66F1E + charcoal #3B3A40 + grey; only a 170×70 PNG online | ✅; vector ❌ ask |
| Lead source | Amit's friend works there (knows some React/HTML/CSS); got the boss's permission | ✅ Amit |
| Mindset | Cost-sensitive; earlier declined a ₹10–15k attendance app (never mention it). 4–5 Dec: pushes hard on price (wants ₹15k, has a ₹10k quote, asked 2 more developers), no interest in automation or web apps, finds AMC "2 hrs/month" too little; mixes up domain and hosting | ✅ Amit (call + friend) |
| Own lab | Setting up their own lab; may take about a year | ⚠️ friend via Amit, 19 Dec 2026 |
| Work process | Work order by email → site test → hand-noted values sent to an email id + WhatsApp → reports → sent by email + WhatsApp → payments tracked; test register in Excel, one tab per client (`research/office-workflow-upsell.md`) | ✅ friend via Amit, 18 Dec 2026 |

## Contact (as on ssoi.co.in, checked 29 Nov 2026)

| | Value |
|---|---|
| Phones | +91 90880 56301 (Dipankar Modak), +91 93161 07737 (Ravi Saini) |
| WhatsApp | +91 90734 72445 (site's floating button; works, opens WhatsApp chat, checked 3 Dec 2026; demo uses the same number) |
| Emails | structuralsolutionsofindia@gmail.com, structuralsolutions.services@gmail.com |
| Address | GC-10, Rabindra Pally, Jyangra, Baguihati, Kolkata, West Bengal 700059 (IndiaMART shows a Purba Bardhaman PIN 713405: likely an error there) |
| Domain | **ssoi.co.in registered at GoDaddy** ✅ (RDAP 15 Dec 2026: registrar GoDaddy, registered 7 Aug 2021, expires **7 Aug 2031**, no DNSSEC, GoDaddy locks on). Nameservers still da01ns1/2.netcloudns.com (HostBet), which refuse queries since ~15 Dec: site and any ssoi.co.in email are down. Client gave Amit the GoDaddy login (15 Dec) to link the domain. Zone added to Amit's Cloudflare (Free); GoDaddy nameservers changed 15 Dec to **julian.ns.cloudflare.com / ulla.ns.cloudflare.com** (owner + friend OK'd, advance promised). Interested in Google Workspace ✅ |
| Current hosting | PHP on LiteSpeed shared hosting. DNS checked 4 Dec 2026: nameservers da01ns1/2.netcloudns.com (not GoDaddy's); site, www and mail.ssoi.co.in all on 86.107.77.32, registered to HostBet Cloud Technologies Pvt Ltd (India); server name epsilon.netcloudns.com, network AS216395 HostBet; DNS zone last changed Jul 2025. They also bought a **Hostinger** plan (Amit, 4 Dec), apparently unused (the site isn't on it). So possibly 3 plans: GoDaddy (unused), Hostinger (unused), HostBet (live). Plan type, expiry and whether it has email ❌ ask. Who pays, how much, renewal date ❌ ask. **Friend checked 5 Dec:** the plan the boss mentioned (bought for 2 years) is valid till **June 2027**, about ₹800+/month; which of the 3 ❌ |
| Asked for | **Google Map with their address on the website** (Contact). Amit said it will be done: build it in both plans; not written in the deck (Amit, 7 Dec). Demo has only a link (`contact.json` `mapLink`), no map on the page yet ✅ Amit, 7 Dec |
| What they already know | Amit told them on the call: hosting on the **Cloudflare free plan** (they signed up to Cloudflare themselves to check it) and the site is built with **Astro**. Not told: admin-page tool, Telegram/Sheet setup, free email option, visitor-report tool. Their Cloudflare login: whose email, still used ❌ ask. ✅ Amit, 7 Dec |
| GoDaddy account | Screenshot from client 4 Dec ✅: domain ssoi.co.in + **Web Hosting Economy** plan (2 years, per Amit) + Managed WordPress and SSL sections. The live site does **not** run on this GoDaddy hosting (DNS above), so it looks unused; check its files/email before letting it lapse. **Its `www` folder (audited 16 Dec, copy in `ssoi-old/`):** an unfinished 2023 Laravel site (template text, lorem ipsum, London map, stock photos; no logo file, no database dump). Only possibly useful: 16 client logos in `public/uploads/partner_images` (Indian Railways, SER, ER, NFR, ECR, DFCCIL, ITD Cem, STUP, Gannon Dunkerley, BIPL, Simplex, NHAI, Adani Wilmar, WBPDCL, PWD WB, Usha Martin; low-res, OK to show ❌ ask), address "Netaji Colony, Kolkata 700090" and "founded 11 May 2018" (⚠️ unconfirmed). Its `.env` holds DB passwords: the live server copy should be deleted or the hosting cancelled |

## Old site database (GoDaddy, 2023–24; export `ssoi-old/ssoi_db.sql`, read 16 Dec)

Written by SSOI's own people, so ✅ as their words; still ask the owner before publishing names (⚠️ client/contractor names). Images downloaded 16 Dec to `ssoi-old/uploads-server/uploads/<table>_images` (all 32 the DB names are there). **Their own photos ✅:** 8 project site photos (WhatsApp, 868–1280 px, phone watermarks on some) and 10 of 12 service photos (half-cell and carbonation look like web stock). Gallery (7) = stock landscapes, unusable. Extras: one duplicate project photo, one photo of printed receipts (ignore). Skipped on purpose: `user_details` (login), `contact_mail_details`, `service_booking` (enquiries, personal data).
- **Projects (8):** pile integrity tests for RKEC Projects (3-lane slipway, Port Blair, Aug 2023, IS 14893), M.G. Contractors (ROB Durgaoti–Dhanichehe, Mar 2020, ASTM D5882), Geo Engineering + Poly Changda (Kathmandu–Terai fast track, Jitpur Khola bridge, Nepal, Dec 2022), ESS-KAY Engineering (132 kV Pasighat–Roing line, May 2023), Empowerentrans (220 kV Pandiabil–Samagara, Puri, Apr 2023, PGCIL approval); rebound hammer for PS Group (PS Navyom, May 2023, IS 516); pile load tests on Ranchi flyover (Apr 2023; LN Malviya, Dineshchandra Agrawal) and NH-19 Panagarh–Palsit six-laning (NHAI, Jul 2023; LN Malviya, Ashoka Buildcon). Two YouTube links.
- **Services (12) with their own texts:** core cutting, rebound hammer, UPV, low-strain PIT (ASTM D5882), bridge/slab load test (IRC SP:51-2015), half-cell potential, carbonation depth, CSL (ASTM D6760), high-strain dynamic (ASTM D4945), cover meter, lateral load test (IS 2911 Part 4 2018), vertical static load test (Baitarani bridge, Keonjhar, Odisha Bridge & Construction Corp).
- **Certificates (7 scans + 2 PDFs, sharp):** ISO 9001:2015 (QRO, no. 305023021544Q, scope "NDT services for deep foundations & super structures", 15 Feb 2023–**expired 14 Feb 2026**); NABL ISO/IEC 17025 TC-9935 testing, lab at Village Raninbanda, Burdwan, Purba Bardhaman, **valid 4 Oct 2023–3 Oct 2025 (expired)**, scope lists 13 site tests (bridge load IRC SP-51, carbonation, cover meter, half-cell, HSDPT ASTM D4945, CSL ASTM D6760, lateral load IS 2911-4, PIT ASTM D5882, rebound, slab load, UPV, vertical load IS 2911-4); the 2 PDFs look like NABL's own certificate/scope files. ISO address: Raninbanda, Sahajpur, Kalna, Bardhaman 713405. Also: Dipankar Modak's participation, one-day workshop "Testing of deep foundations" (Jadavpur University + ICI Kolkata with Geo Dynamics and Pile Dynamics, 17 Nov 2022); PDCA dynamic testing proficiency "Provisional" for Debendra Kumar Patra (Oct 2023, expired Oct 2024) and Ravi Kamlesh Bhai Saini (Dec 2022, expired Dec 2023). Ask the owner for renewed ISO/NABL before showing them as current (see decisions § Claims).
- **NABL now ✅ (checked on nabl-india.org "Find an NABL Accredited Laboratory", 17 Dec 2026):** AD STRUCTURAL SOLUTIONS (OPC) PRIVATE LIMITED, Testing, permanent + site facility, **Cert TC-16940, CAB ID T-11737, valid 16-10-2025 to 15-10-2029**; disciplines Non-destructive, Mechanical (building/infrastructure materials, RCC structures, soil and rocks: UPV, carbonation, rebound hammer, pile integrity, in-situ tests…); address GC10 Rabindrapally, Jangra, Baguihati, Kolkata 700059. Friend says the scan needs the owner's OK. **Amit has the files (18 Dec, in his Downloads):** certificate PDF (ISO/IEC 17025:2017, testing, issued 16/10/2025, valid until 15/10/2029, QR code, NABL + ilac-MRA logos) and 3-page scope: permanent lab = core compressive strength (IS 516 Part 4); site = HSDPT, lateral, pull-out and vertical load (IS 2911 Part 4), low strain PIT (IS 14893, ASTM D5882), cross-hole (ASTM D6760), bridge load (IRC SP 51), carbonation, cover meter, half-cell, rebound, UPV. **NABL's own page for this certificate** (checked 18 Dec, from the lab search's "View Certificate Scope" button; no search needed): https://nablwp.qci.org.in/CertificateScope?x=119532&p=1&src=P&LS=balhcraes, buttons for the certificate and scope PDFs, byte-identical to Amit's files. On the previews only (D95, 18 Dec), not live until the owner says yes. Text claim "NABL accredited (TC-16940)" is safe; NABL symbol/logo only with the owner's OK (NABL has rules on its use). **ISO 9001 checked 17 Dec 2026 on qrocert.org/verify.aspx (no. 305023021544Q, issued 15/02/2023): "Status: Expired"**; IAF CertSearch shows 0 records for "AD Structural Solutions" (search sits behind a captcha, so not conclusive). Keep hidden until the owner sends a renewed certificate.
- **Clients (30 logos):** Indian Railways, KMDA, IRCON, GRSE, ONGC, CPWD, NHIDCL, Adani, Oil India, MES, RVNL, Power Grid, BHEL, PHE, NTPC, Bureau Veritas, IOCL, BRPNNL, NHAI, UP State Bridge Corp, DFCCIL, Incon International, plus unnamed ones.
- **More clients from the friend (18 Dec) ✅:** Kalpataru Projects International (KPIL), Simplex Infrastructures, Keller, RKEC Projects, Meher Foundations and Civil Engineers (plus POWERGRID, MES again). On `client-feedback` + `clean-look` (35 logos). Meher's logo is low-res (86×75 upscaled), but no better file exists: Amit decided 18 Dec to use it as is.
- FAQ (5): lorem ipsum. Gallery (5, Nov 2024): stock landscapes.

## Services (12 on their site ✅)

Deep foundations: HSDPT, CAPWAP, vertical / lateral / uplift / bi-directional static load test, low strain PIT, CSL, wave equation (GRLWEAP). Plus: NDT of structures, third party review and inspection, training and online support.
Also listed on IndiaMART ⚠️ (ask if still offered): bridge load test, slab load test, UPV, rebound hammer, core cutting, electrical testing, coal testing.

## Proof assets

| Asset | Status |
|---|---|
| 8 real site photos + a real CAPWAP report image (from ssoi.co.in, in `research/client-assets/`, used on the demo) | ✅ theirs; originals + OK to use ❌ ask |
| 18 client logos on ssoi.co.in: NHAI, RVNL, Indian Railways, DFCCIL, IRCON, POWERGRID, Indian Oil, Tata Projects, Afcons, Adani, KEC, CPWD, MES, IFFCO, G R Infra, GPT, Bureau Veritas, one orange "IT" logo (owner ❌) | ✅ on their site; OK to show ❌ ask |
| Clients named on IndiaMART: Adani Power, NTPC, BHEL, WBPDCL, PDIL, Power Grid, IOCL, HPCL, BPCL, RVNL, IRCON, Indian Railways, DFCCIL, NHAI | ⚠️ seller-supplied |
| Certificates: ISO; Excellence Service Certificate (East Central Railway); (BHEL); Achievement Certificate (RVNL) | ⚠️ IndiaMART; scans ❌ ask |
| Google Maps listing (Amit's screenshot + live page, 3 Dec 2026): 4.9★ from 19 reviews, "Engineering consultant", 47 photos incl. site videos (office front, night test rig), phone 090734 72445, website ssoi.co.in, link https://maps.google.com/?cid=1195055537840011986 (demo map link, D71). Also says "Identifies as women-owned" | ✅ rating and listing; quoting reviews or using its photos needs their OK; "women-owned" ⚠️ don't use |
| Real projects, team, testimonials, equipment list | ❌ none yet |

## Their current site (summary; details `research/site-audit-v2.md`)

Only the home page works (every URL returns it); placeholder banner text, 8 sample reviews, empty projects, "BOLGS", "The Leader in The Architectura!", dead social icons, logo popup on load, 0/78 alt texts, zoom disabled. PageSpeed (Amit, 29 Nov): mobile 57/79/88/62, desktop 56/79/92/62. Re-run 2 Dec (deck v12): mobile 58/79/88/62, desktop 48/79/92/62.

## Design references from the client

sarathygeotech.com (favourite), shyamgeopile.com/about-us/ (Kolkata rival), geodynamics.net (national rival). Findings: `research/ref-*.md`.
