# Reference site audit: sarathygeotech.com (Sarathy Geo-tech / SGES)

- **Date:** 29 Nov 2026
- **Tool:** Claude built-in browser pane (mcp__Claude_Browser__*), own tab. Desktop viewport 1024x768 at DPR 1.5, mobile preset 375x812. Screenshots plus `getComputedStyle`, DOM and Performance API queries run through javascript_tool. Read-only: no forms submitted, no logins.
- **Purpose:** The client (AD Structural Solutions / ssoi.co.in) named this as their favourite of the 3 reference sites.

## Verified vs not checked

**Verified (seen in screenshots and/or read from the live DOM):** home page sections in order; header, top bar and sticky nav; the 8-slide hero carousel and that it autoplays (the slide changed between screenshots); counters; service cards; client logo carousel; news, team, testimonials, FAQ, CTA and footer; computed colours and fonts; about page (certificates carousel, approval letters carousel, timeline, client grid); 2 service detail pages (Pile Testing; Soil & Rock); gallery; contact; team; events; UAE office page; the blog platform; mobile header, menu, hero and footer; meta tags; alt-text counts; same-origin link status; console errors; transfer size and request count.

**Not checked / caveats:**
- Load time. The 12.3 s `loadEventEnd` was measured in a background pane tab, so treat it as rough. The 9.3 MB transfer and 98 requests are reliable.
- Counter count-up animation. counterup.js and waypoints.js are loaded, but I only saw the final numbers.
- Careers subdomain content. It is linked as `careers.sarathygeotech.com/jobs/Careers` and was not opened.
- Pages not opened: offshore, onland, engineering, R&D, forensic, real-time monitoring, newsletter, KSA, Indonesia and Vietnam.
- Google PageSpeed and Lighthouse scores were not run.
- Contact and footer forms were seen but never submitted.

---

## 1. Home page, top to bottom (desktop)

Total height is about 11,300 px on desktop and about 17,700 px on mobile.

| # | Section | What is there (verified) | Layout / style |
|---|---|---|---|
| 0 | **Floating left social rail** | 3 stacked pill buttons: WhatsApp (green #24CC63, `api.whatsapp.com/send?phone=919844875900`), "Enquire Now" (envelope, navy, goes to contact.php), LinkedIn | Fixed at left edge, mid-screen. On mobile only WhatsApp stays. |
| 1 | **Top bar** (light grey #EFEFEF, desktop only) | Italic navy "We are the Technical Partners of Pile Dynamics Inc. USA". Under it a `<marquee>` ticker: "An ISO 9001:2015; 45001:2018 Certified Company & NABL Accredited lab as per ISO/IEC 17025:2017". Right side: email, Google Translate "English" dropdown | The ISO/NABL claim is a scrolling ticker inside a ~300px box, so it shows cut off ("An ISO 9001:" in one screenshot). The deprecated `<marquee>` tag is used. |
| 2 | **Nav bar** | Square SGES logo; menu in a light grey rounded pill: Home, About Us ▾ (About SGES, Our Team, Events, Newsletters, Project Gallery), Services ▾ (8 items), Blogs, Contact ▾ (Contact Us, Careers); blue pill button "Our Offices ▾" (UAE, KSA, Indonesia, Vietnam). At wider widths (1366) a phone block "Call Our Experts Now / Free: +91 91640 00080" appears; it is hidden at 1024. | **Sticky:** past 45px of scroll the top bar scrolls away and the nav bar sticks with a shadow (seen). |
| 3 | **Hero carousel** | Owl Carousel with **8 slides**, all still JPG photos (no video). Autoplay on, fade transition, dots plus round white prev/next arrows. Each slide has an H1 and a subline (see below). | Full width, 600px tall on desktop. Centred white Rajdhani headline on a darkened photo. |
| 4 | **"Our Offices"** | 4 cards with flag icons: India (2007), Indonesia (2013), UAE (2023), Kingdom of Saudi Arabia (2024). Each has a paragraph and a "Learn More" pill. | 2x2 staggered grid of large grey cards. An odd choice for the first section after the hero, and it takes about 1,300 px. |
| 5 | **About ("Who are we?")** | Meeting-room team photo on the left. Quote "Sarathy Geo-tech And Engineering Services Private Limited was established in the year 2007…", 4 check-mark bullets, "Discover More" pill. **3 counter tiles: 3000+ Successful Projects, 18+ Years Of Experience, 160+ Team Members.** | 2-column layout. Counter tiles are solid blue/navy/blue rounded boxes. |
| 6 | **Our Services** (navy band) | "We provide Services on Integrated Approach for Onland & Offshore". 4 cards: Pile Testing and Monitoring; Offshore Integrated System; Real Time Monitoring; Onland Integrated Survey Solutions. Each card has a photo, line icon, title, excerpt and "Read More". | 3 cards in a row plus an orphan 4th card centred below, with staggered offsets. White cards on navy. |
| 7 | **"Trusted by"** | "Proud partners to India's leading infrastructure and construction firms". **21 client logos** (Subsea 7, Boskalis, Technip, Saipem, Petrofac, McDermott, L&T, HCC, NMDC, Petronet LNG, Sapura, etc.) | Auto carousel showing 4 at a time in bordered white boxes. |
| 8 | **"Discover Our New Services"** | Carousel of 5 cards: Bi-directional Static Load Test, SHAPE Test, SQUID Test, Real Time Monitoring, Thermal Integrity Profiling | 2-up carousel, each card an image with an overlapping text card |
| 9 | **Latest News & Events** (navy) | 4 cards: ADIPEC 2026, Geomechanics 2026 Indore, Nirmaana 2024, Prof. Dinesh Mohan Award | 2x2 grid of real event photos with captions |
| 10 | **Team** | "Our SGES Company Dedicated Team Member". 7 portrait cards (CMD, Director, Advisory Board, Global Heads, Finance Manager) with a navy name plate and a share icon | 3 cards, then 4 cards |
| 11 | **Testimonials** (navy) | "Hear What Our Clients Are Saying". 6 quotes (PT Zekon Indonesia, Aries Marine KSA, SOCE 19 Jackets/Saudi Aramco, International Battery Company, PT Meindo) | 2-up carousel with dots; quote icon, name in blue, company below |
| 12 | **FAQ** | "Get the Answers to Common Questions". 4 accordion questions (soil testing importance, industries, pile-testing methods, engineering & consulting) | Accordion on the left, rebar-cage site photo on the right |
| 13 | **CTA band** | "Ready to Get Started?" plus a short line and a "Contact Us" pill | Light background, centred |
| 14 | **Footer** (navy #102D50) | Useful Links (4); Registered Office address, email, +91 91640 00080; Operations Office address; FB/Twitter/YouTube/LinkedIn round icons; "Reach out to us for inquiries" email field + Send (posts to subscribe.php); "Call to Our Experts / Free: +91 98448 75900" | 2-column footer, then copyright bar |
| + | **Floating widgets** | Zoho SalesIQ chat bubble with "Hey there! How can we help you?" tooltip; blue back-to-top button; a second chatbot script (leadchatbot.com) is also loaded | Bottom right. They cover content on desktop and mobile (seen over team cards and testimonials). |

**Hero slide headlines (H1 / subline):**
1. Building Foundations On Reliable Results / Building on Solid Ground with Expert Soil & Rock Testing
2. Engineering & Consulting / Transforming Data into Solutions with Advanced Engineering Analysis
3. Onland, Offshore, And Nearshore—Solutions For Every Terrain / From Shore to Depth, We've Got You Covered.
4. Real-Time Structural Monitoring & Digital Twin Solutions / Real-time monitoring solutions for dams, bridges and critical infrastructure
5. Pile Testing / Foundation Assurance with Precision Pile Testing
6. Offshore Integrated Survey / Navigating Success with Offshore Integrated Survey Solutions
7. Engineering Excellence In Every Layer / Unlock the Potential of Your Land with Integrated Survey Expertise
8. Innovation Beneath The Surface / Ensuring Structural Integrity with Advanced Thermal Profiling

The hero has no CTA buttons; slides only carry text.

**Trust strip:** There is no visual ISO/NABL badge row on the home page. Accreditation shows only in the marquee ticker and the "Technical Partners of Pile Dynamics Inc. USA" line. Certificates and approval letters appear only on the About page.

## 2. Visual design (computed values)

| Token | Value |
|---|---|
| Primary (buttons, links, accents) | **#015FC9** (`--bs-primary`, rgb 1,95,201) |
| Dark (service/news/testimonial bands, copyright) | **#102147** (`--bs-dark`) |
| Footer background | **#102D50** |
| Light section bg | **#F7FAFB** (`--bs-light`) |
| Top bar bg | #EFEFEF |
| Body text | #000000 on #FFFFFF |
| WhatsApp button | #24CC63 |
| Card shadow | `0 0 45px rgba(0,0,0,.3)`, radius 10px |
| Buttons | Fully rounded pills (radius 800px), white text on #015FC9 |

- **Fonts:** headings are **Rajdhani** 500/600/700 (H1 about 58px in the hero, 37px on mobile). Body and nav are **Roboto** 400/500/700 at 16px / 24px. Open Sans is requested from Google Fonts but never used. Font Awesome 5 and Bootstrap Icons are also loaded.
- **Feel:** a corporate blue-and-navy "engineering" look with alternating white, navy and light bands, pill buttons, and soft-shadow cards. Rajdhani gives it a technical, condensed feel. It reads as a polished Bootstrap template (HTML Codex style, with WOW.js, Owl Carousel, CounterUp, Lightbox and a page spinner).
- **Imagery:** real site photos (rebar cages, offshore rigs, field crews in branded coveralls, lab team, exhibitions), which is the strongest asset. Quality is good but unoptimised (see Tech).
- **Motion:** WOW.js fade-in on scroll for most sections (sections are blank until scrolled into view; I saw this as an empty navy band before the animation fired), the hero fade, auto carousels everywhere (hero, logos, new services, testimonials, certificates, approvals, gallery), and a preloader spinner on inner pages (seen on gallery).

## 3. Inner pages

All inner pages share the same template: a full-width photo banner with a large Rajdhani title and breadcrumb, content sections, a CTA, and the footer.

| Page | Structure and depth |
|---|---|
| **about.php** | Banner "Know more about us" (lab team photo; subline "SGES Soil & Rock Testing Laboratory is NABL Accredited in Accordance with ISO/IEC17025:2005…"). Intro + Vision/Mission + the same 3 counters. 3 feature blocks (Global Presence, Infrastructure & Equipment, Capabilities). **"Our Certifications & Accreditations"** carousel of 6 scanned certificates (TÜV NORD ISO 9001 annex, ISO 45001, DAkkS QMS, TC-17100, IMS Policy). **Vertical zig-zag timeline** "How we started - Established In 2007" (2015, 2014, 2013, 2012, 2008). **"Our Approvals"** carousel of 8 client approval letters (KMRL Kochi Metro, K-RIDE, NHSRCL/L&T bullet train, CMRL, BMRCL x2, DMRC Delhi Metro, Indore Metro). Client logo grid (21). About 1,100 words. |
| **pile-testing.php** | Banner + breadcrumb. Intro paragraph, then a check-icon list grouped as Deep Foundation Testing / QA-QC Prior to Concreting (SHAPE, SQUID) / Post Concreting (TIP, CSL, PIT, HSDT, BDSLT), each with 1–3 sentences. CTA band "Building Confidence with Reliable Foundations". "Why Choose SGES" (4 points) + "Applications Across Industries" (4 bullets). **No case studies, no project list, no photos per test, no downloadable brochure or sample report, no enquiry form on the page.** About 4,100 px tall. |
| **soil-and-rock-geotechnical-services.php** | Long technical page: lab intro, Soil Index Tests, Soil Strength, Additional Soil Tests (Compaction, Permeability, CBR, S&P wave), Rock Physical / Strength / Durability tests. The most technically deep page, mostly text. |
| **gallery.php** | "Discover Our Recent Projects": a 2-up carousel of about 6 uncaptioned photos (one is an exhibition booth). Second carousel "Building Team Spirit…" of internal events. No project names, locations or filters. |
| **contact.php** | Phones split by **Onland Projects** (+91 91640 00080, +91 98448 75900) and **Offshore Projects** (+91 98448 75438), email; form (Name, Email, Phone, Project, Address/Subject, Message; no captcha seen); "Reach us" office cards with flags (Registered office, Lab & Operations, R&D Center); "Overseas Branch" (India, Abu Dhabi, Saudi Arabia, Indonesia); Google Map embed. **The page is served with HTTP status 409** (seen in the browser's status note and in fetch). |
| **team.php** | The same 7 cards as the home page; about 200 words total, no bios visible. |
| **events.php** | 7 event posts (ADIPEC 2026/2025, CEAI National Award, Diwali for a Cause, MSME award 2024, Nirmaana 2024, CMR University recognition) with photos. |
| **abudabi.php** (UAE) | Country landing page: banner, intro, service list, chemical/physical test lists, certifications, news, clients, CTA. About 635 words. |
| **Blogs** (`www.sarathygeotech.com/blogs/`) | A separate **WordPress 7.1.5** install with active posts (latest dated 20 Nov 2026). |
| **Careers** | External subdomain `careers.sarathygeotech.com` (not opened). |

## 4. Mobile (375x812)

- The header shrinks to logo + hamburger. The top bar, the email/LinkedIn floating buttons and the "Call our experts" block are all hidden. The **hamburger has no accessible label**.
- The menu is a plain collapsing list (Home, About ▾, Services ▾, Blogs, Contact ▾, "Our Offices" pill). There is **no call or WhatsApp button in the menu or header**.
- The **hero is only 227px tall**. The 2-line headline, subline and arrows are crammed together, and the round arrows overlap the subline. During the fade transition **two slides' text overlapped** ("Real-Time Structural Monitoring & Digital Twin Solutions" over "Pile Testing"), which I saw in a screenshot. The **arrows are reversed** (→ on the left, ← on the right; main.js passes them as `navText: ['arrow-right','arrow-left']`).
- Sticky actions: only the WhatsApp bubble (left) plus back-to-top and Zoho chat (right). The chat tooltip "Hey there!" sits over body text. Tap-to-call exists only in the footer.
- Readability is fine: 16px body, single-column cards, no horizontal scroll (scrollWidth 375). The page is very long, about 17,700px.

## 5. Tech

| Item | Finding |
|---|---|
| Platform | **Custom PHP pages** (`index.php`, `about.php`…) on a **Bootstrap 5.0 HTML template**: jQuery 3.6.4, Owl Carousel, WOW.js, CounterUp, Waypoints, Lightbox, animate.css (loaded twice, once from CDN and once locally). No generator meta on the main site. The blog is WordPress 7.1.5. |
| Third-party | GA4 (G-8QKFYK5KYL), GTM (GTM-WZ55DZ2B), Zoho SalesIQ chat, leadchatbot.com chat script, Google Translate widget |
| Title | "Best Geotechnical Investigation Company in India – Sarathy Geotech" |
| Meta description | "Discover Sarathy Geo-tech, a leader in geotechnical investigation and engineering solutions in India, UAE, KSA. Comprehensive soil analysis, foundation design, and consultancy services." |
| Viewport | `width=device-width, initial-scale=1.0` |
| OG image | `img/logo.jpg`; canonical not found on home |
| Headings | **23 H1 tags on home** (every hero slide is an H1, and Owl clones double them, plus section titles) |
| Images / alt | Home has 103 `<img>`, 0 missing alt, 6 empty alt. The alt text is keyword-stuffed and often wrong: certificate scans are labelled "Permeability Tests" and "Proctor Compaction Test", approval letters "Soil Compaction Test For Construction", and two logos just "Client". |
| Page weight | **About 9.3 MB transferred, 98 requests** (home). The largest file is **`img/logo.jpg` at 1,493 KB**, then onland.jpg 1,308 KB, Pile Monitoring 5.jpg 1,255 KB, Advanced-Thermal-Profiling.jpg 785 KB. Only 4 WebP files. Filenames contain spaces. |
| Console errors (site's own) | `Uncaught TypeError: Cannot read properties of undefined (reading 'style') at showSlides (main.js:407)` on every home load |
| Links | All 22 same-origin nav pages returned 200 **except contact.php → 409**. Home lightbox link `img/Nirmaana%206.jpg` → **404**. |
| Other | `$('#exampleModal').modal('show')` runs on load, but no such modal exists (dead code). The copyright uses `document.write(new Date().getFullYear())`. |

## 6. Weaknesses we can beat (all seen directly)

1. **Heavy and slow:** 9.3 MB home page, a 1.5 MB logo JPG, multi-MB photos, two chat widgets, Translate, GTM and duplicated CSS.
2. **Contact page returns HTTP 409.** That hurts SEO and the most important conversion page.
3. **Accreditation buried:** ISO/NABL is only in a cut-off scrolling `<marquee>`. Certificates are only on About, and **no NABL certificate image** is shown among the 6.
4. **Inconsistent facts:**
   - NABL is "ISO/IEC 17025:2017" (top bar) vs "ISO/IEC17025:2005" (About banner).
   - "Established in 2007" vs timeline "2008 SGES was incorporated".
   - KSA card says "Also in 2024" right after a 2023 card.
   - Vietnam appears in the nav but not in the offices section or the contact page.
   - SQUID is described two different ways (home: pile-base cleanliness; pile page: "Measure shaft strength and quality").
5. **Typos and copy-paste errors:**
   - "pile m\`onitoring" (stray backtick in a testimonial)
   - "Kingdom of Saudi Arabia(2024)" (missing space)
   - "We at SGES is committed"
   - "facilitate the design of Design and construct"
   - "Our SGES Company Dedicated Team Member"
   - "Bangalore:-560004"
   - The Rock Physical Property Tests block opens with "Soil classification is the first step in understanding the properties of soil" (pasted from the soil section).
6. **Inconsistent phones:**
   - The header uses +91 91640 00080, the footer "Call to Our Experts" +91 98448 75900, WhatsApp 919844875900 and offshore +91 98448 75438.
   - The landline +91-80-42850202 is labelled "Mobile" and repeated for 3 offices.
   - "India" is listed under "Overseas Branch".
   - `tel:` links mix formats (`tel:+919164000080` and `tel:+91 9164000080`).
7. **Stale content:** the timeline stops at 2015 ("Our recently hired workforce…"). The team section still lists an advisory director "From 01-06-2009 to 15-10-2018".
8. **No case studies:** the gallery is uncaptioned photos. There are no project pages (client, location, piles tested, method, outcome) and no sample report or brochure downloads.
9. **Service pages are text lists:** no per-test visuals, process diagram, standards cited (IS 2911 / ASTM D4945 etc.), FAQs or inline enquiry form.
10. **Mobile issues:** short cramped hero, reversed arrows, overlapping slide text during transitions, no sticky call button, floating widgets covering text, an unlabeled hamburger.
11. **SEO hygiene:** 23 H1s on home, wrong or keyword-stuffed alt text, the gallery page titled "SPT Test and Geophysical Survey…", a JS error on load, a 404 image link.
12. **No CTA on hero slides.** The first section after the hero is office history, not services or proof.

## 6b. Re-check 3 Dec 2026 (desktop 1440, built-in browser)

- Same layout and sections as 29 Nov. Animation is simple: WOW.js `fadeInUp`/`fadeInLeft`/`fadeInRight` on 56 elements with 0.1–0.8 s delays, Owl carousels, buttons that change colour on hover (0.5 s), service images that zoom on hover. No custom or scroll-linked animation.
- What makes it *feel* better than our demo: a **full-width photo hero** with a big centred white headline; **photos in almost every section** (service cards, "new services", news, FAQ, about); mostly **light/white sections** with bright blue accents, **pill buttons and soft wide shadows**; **solid colour counter tiles**.
- New since 29 Nov: the Zoho chat **panel opens by itself** on desktop and covers the right side of the page (it was only a tooltip before). The site's JS error on load is still there.

## 7. Patterns worth borrowing (adapted, not copied)

1. **Navy + engineering-blue palette with alternating white/navy bands.** It looks credible and technical; we would use our own hues (for example a deep navy plus one accent) instead of copying #015FC9 / #102147.
2. **Condensed technical heading font + clean sans body** (Rajdhani + Roboto). We could use a similar pairing (Barlow Condensed / Rajdhani-like + Inter) that fits a testing lab.
3. **Real site photography in the hero** (rebar cages, rigs, crews in branded PPE), with a service-specific headline per slide. For our client: 3–4 slides max, each with a CTA button (Request a Pile Test / Call).
4. **Persistent contact rail** (WhatsApp / Enquire / LinkedIn). For our client, a better version: a mobile sticky bottom bar with Call + WhatsApp + Enquire.
5. **"Technical partner" credibility line in the header** (for example equipment brands or affiliations the client actually has), but shown as static badges, not a marquee.
6. **Counter tiles** (projects, years, team) next to the About blurb, using the client's real verified numbers.
7. **Approval-letter carousel** (metro, NHSRCL, PSU approvals). This is the single most persuasive element for Indian infra buyers. Our client's approval letters and empanelments should get a dedicated "Approvals & Empanelments" strip on the home page, not only on About.
8. **Certificates gallery with lightbox** (ISO / NABL scans), moved up to a home-page trust strip with the NABL certificate number and scope.
9. **Client logo wall** in uniform bordered tiles, grouped (Govt/PSU, EPC contractors, consultants), with real alt text.
10. **Contact numbers split by enquiry type** (Onland / Offshore). For our client: by service (pile load test, PIT/PDA, soil investigation) or by region, each with click-to-call.
11. **Service pages grouped by construction stage** ("QA/QC prior to concreting" vs "post concreting"). This is a smart information structure; we can expand it with visuals, standards, deliverables and an inline enquiry form.
12. **News / events and awards cards plus a testimonial carousel** with named people and companies, as ongoing social proof (fed from a simple CMS).

**Avoid:**
- `<marquee>` tickers
- 8-slide autoplay heroes without CTAs
- Multiple H1s
- Two chat widgets
- Uncompressed images and a JPG logo (use SVG/WebP)
- An office-history block as the first section
- Carousels for everything (static grids are faster and scannable)
- Keyword-stuffed alt text
- Placeholder-only form labels
- Stale timelines and ex-staff listings
- Inconsistent phone numbers

Have one canonical phone/WhatsApp across header, footer and schema, and add real case-study pages that the reference site lacks.
