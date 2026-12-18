# Reference audit: shyamgeopile.com (Shyam Geopile Technologies Pvt. Ltd., SGTPL)

- **Date:** 29 Nov 2026
- **Tool used:** Claude built-in browser (Chromium pane, `mcp__Claude_Browser__*`). One private tab. Desktop checked at an emulated 1366x850, mobile at the 375x812 preset. Screenshots, `get_page_text`, and `getComputedStyle`/DOM queries through `javascript_tool`. Read-only: no form submitted, nothing sent.
- **Why it matters:** This is a direct look-alike of our client. It is a Kolkata firm (Dunlop, 700108) with nearly the same service list: Static, HSDPT/PDA, CAPWAP, PIT, CSL, NDT, bridge/slab load tests, third-party review. The client pointed us at `/about-us/`.

## Verified vs not checked

| Verified visually or by DOM | Not checked |
|---|---|
| Home top to bottom, About, Services, Expertise, Projects, Contact (all 6 pages in the sitemap) | Page-speed or Lighthouse scores |
| Header and footer, both popups (desktop off-canvas panel, mobile menu), counters (final values read from `data-to-value`) | Form submission and email delivery (not allowed) |
| Computed colours and fonts, generator meta, title and description, alt text, console errors, sitemap | Who built it. No agency credit was found in the footer. |
| Mobile home page and menu | Mobile view of inner pages (desktop only) |

---

## 1. Home page, top to bottom (as seen)

1. **Header** (black `#000000`, not sticky): a round orange/navy badge logo on the left. Nav: Home, About Us, Services, Expertise, Projects, Contact Us (white `#fffdf6`, Familjen Grotesk). On the right, an orange pill that reads **"Get a Quote"** with an arrow icon, then a white round hamburger icon.
   - **"Get a Quote" is not clickable.** It is an Elementor *icon-box* widget with no link (`anchor: false`, cursor `auto`). This is a dead primary CTA.
   - On desktop the hamburger opens popup #351, an off-canvas panel that slides in from the right. It shows the logo, a one-line company blurb, and Location, Phone, and Email. The popup is lazy-loaded and takes about 1–2 s to appear.
2. **Hero** (static, no slider). Black background with a faint white line drawing of buildings. The orange headline reads **"Building Safe Foundations for a Stronger India"** (Instrument Sans, 60px, 600, `#ff751f`). Under it: "India's Trusted Experts in Deep Foundation Testing, Pile Load Testing & Non-Destructive Structural Testing — Serving Contractors, Engineers & Government Projects Across the Nation." A large **wave-shaped photo mask** shows a piling rig and workers in hi-vis at sunset under a flyover. The image looks **AI-generated**: cinematic glow, generic faces, a "BAUER BG 30" rig. There is one orange pill CTA, "Explore Our Services →", and a round orange handshake badge in the top-right. **No `<h1>` on the home page**; the headline is an `h2`.
3. **Who We Are** (cream `#fffdf6`). A small pill label reads "ABOUT OUR COMPANY", then three paragraphs. Key line: "we test what others build, so the world can trust what stands." There is a photo of a static load test reaction rig on the right and a navy pill button, "Read the Full Story", linking to /about-us/.
4. **What We Do** (navy `#183356` band). Three khaki `#eae2b7` cards with line-art icons: Pile Testing & Foundation Engineering, Concrete & Structural Testing, Structural Load Testing. Each has an outline "Learn More ↗" button, and **all three go to the same /services/ page**.
5. **Why Engineers & Contractors Trust SGTPL**. Six orange `#ffbf69` cards with black glyph icons: Experienced Engineering Team, Advanced Testing Equipment, Accurate & Reliable Reports, Fast Project Execution, Full Compliance with Industry Standards (IS, BIS, IRC), Professional Technical Consultancy.
6. **Industries & Sectors We Work With**. Black panel with a diagonal cut revealing a photo. A two-column "Sector | What We Help With" table built from divs, not a `<table>`, with five rows: Infrastructure & Highways, Bridges & Flyovers, Industrial Plants, Government & Public Projects, Metro & Rail.
7. **Counters** (black, four rounded outline tiles). They count up on scroll. Final values: **100+ Projects Completed, 5+ States Covered, 20+ Years of Combined Expertise, 150+ Tests Successfully Conducted**. Without JS, or before scrolling, they show **"0+"**, which is why a text-only audit reports zeros. "150 tests" against "100 projects" is a weak, possibly unintentional, claim.
8. **Our Simple 5-Step Process**. Five navy cards with orange "STEP n" pills: Inquiry & Requirement Discussion, Technical Proposal & Planning, Site Mobilization & Testing, Data Analysis & Interpretation, Report Delivery & Consultancy. **Bug:** the Step 1 text is copied from the "Fast Project Execution" card ("We understand that time is money on a construction site…").
9. **Our Valued Clients**. An auto-scrolling logo carousel (Swiper) with 11 logos: NBCC, NCC, Eden Realty, Ajay Begraj, Dharitri, EXIMP, Gaja, RDB Group, Saket, Mohon, Viable. These are local real-estate and contractor names, plus NBCC and NCC as the big ones.
10. **Footer** (navy `#183356` with a faint pattern). Logo and the tagline "NDT & GEOTECHNICAL TESTING SPECIALISTS". Quick Links. "Our Services" lists 7 items (Pile Load Testing, PDA/HSDPT, PIT, CSL, CAPWAP, Concrete & Structural, Bridge Load Test), and **every one links to /services/**. Contact shows 2 phones, email, and address. Follow Us shows FB, IG, LinkedIn, and X **icons with no href at all** (dead). Copyright: "© 2026 Shyam Geopile Technologies Private Limited."

**Not present:** testimonials, FAQ, an auto quote popup, WhatsApp button, sticky header, blog/news, downloads/brochure, certifications/NABL, team photos or names.

## 2. Visual design (computed values)

| Token | Value |
|---|---|
| Header / hero background | `#000000` |
| Primary accent (headlines, CTA pills) | Orange `#ff751f` |
| Secondary | Navy `#183356` (bands, footer, buttons such as "Read the Full Story") |
| Light surfaces | Cream `#fffdf6`, khaki `#eae2b7`, light orange `#ffbf69` |
| Body text | `#333333` (Hello Elementor default), card text on navy is `#fffdf6` |
| Headings | **Instrument Sans** 600 (h2 is 60px); h3 is **Darker Grotesque** 600, 24px |
| Nav | **Familjen Grotesk**, `#fffdf6` |
| Buttons | Pill radius 30px (primary); outline 3px-radius for "Learn More" |

- **Feel:** bold, modern, high-contrast black, orange, and navy. It is far more contemporary than most Indian testing-firm sites. Signature devices are the **wave/blob photo mask in the hero** and the **diagonal-cut photo panels**. Line-art icons and small outlined "pill" section labels ("ABOUT OUR COMPANY", "WHY CHOOSE US") also recur.
- **Imagery:** a mix of AI-generated hero scenes and **AI or 3D renders of branded "SGTPL" kentledge/reaction rigs**, which reuse the same render across several project cards. Some genuine site photos appear, and a few explainer infographics (CSL tube diagram, CAPWAP graphic) on Services.
- **Animation:** counters count up, the logo carousel autoscrolls, sections fade/slide in on scroll (blank areas appear until they reveal), and the off-canvas popup slides in.
- **Palette clash:** it has five-plus surface colours (black, navy, cream, khaki, light orange). Each section looks good alone, but the page reads as a stack of different themes.

## 3. Inner pages

### /about-us/ (studied closely, about 10,600px tall on desktop)
Order of sections:
1. A black hero with a wave mask (a yellow wheel loader) and the orange headline **"We Don't Just Test Structures, We Give You the Confidence to Build on Them"**.
2. "Welcome to Shyam Geopile Technologies Private Limited". An intro with **bolded key phrases** ("We make sure your foundation is worthy of everything you plan to build on top of it"; "We are not a large faceless corporation") and a photo of engineers at laptops on a bridge deck at night.
3. "What We Stand For". Two khaki cards on navy for **Mission** and **"Vission"** (typo). **Both carry the identical quote**, "To be India's most trusted and technically respected engineering testing organization…".
4. **Our Core Values**. A navy grid of five numbered values: 01 Precision, 02 Transparency, 03 Engineering Excellence, 04 Integrity, 05 Client Focus. Each has 3–4 sentences.
5. **Who We Work With**. Six bordered cards with round navy icons: Civil & Structural Contractors, Structural & Geotechnical Consultants, Government Bodies & PSUs (names PWD, NHAI, municipal corporations), Real Estate Developers, Industrial & Manufacturing, PMCs.
6. **The People Behind SGTPL**. Navy band, a prose paragraph about the team mindset, two stock-style hi-vis worker photos, and a bulleted **"Our engineers are trained in:"** list (static/dynamic/integrity load testing; UPV, PDA, PIT, CHSL, Rebound Hammer; data analysis; report writing; site safety). **No names, photos, or qualifications of actual people.**
7. **Advanced Equipment, Reliable Results**. A navy card holding an **"Equipment | Used For" table** of 10 rows (PDA Analyzer for HSDPT; Low Strain Integrity Tester for PIT; CSL system; UPV meter; Rebound Hammer; Half Cell; Cover Meter; Hydraulic Load Cells; LVDT and dial gauges; DAQ). An excavator photo sits on a diagonal, with a note that instruments are periodically calibrated.
8. **Our Commitment to You**. Five promises with green ticks ("We will send qualified engineers to your site, not untrained helpers…", "…honest assessment, even if the results are unfavorable").
9. **Why Clients Keep Coming Back to SGTPL**. A big logo beside the copy "The honest answer is this: we care more."
10. **Company Details table**: Company Name, Short Name, Service Area (Pan India), Specialization, Registered Office, Phone, Email, Operating Hours (Mon–Sat 10–7). It sits on a white card with a yellow chevron graphic.
11. **"Ready to Work With Us?"** CTA with phones, email, "Contact Us Today ↗" (outline) and "Explore Our Services" (orange), plus a pressure-gauge photo.

**Why the client likely likes it.** It reads like a confident, complete *company profile*, in the language of a tender or pre-qualification document, but designed. The main reasons:
- **Scannable structure.** Values, client types, equipment, commitments, and company details each get their own block, so a consultant or PMC can skim it.
- **The equipment table and company-details table** are exactly what clients ask for in vendor registration. Our client has the same kit, and showing it builds credibility.
- **Warm, plain-English voice.** It promises honesty when results are unfavourable and engineers, not helpers, which speaks to contractors who have been burnt before.
- **Strong modern visuals** (black/orange hero, wave masks, navy bands) that look expensive next to typical competitors.
- It names **government clients by type** (PWD, NHAI, municipal), which suits a firm doing third-party and government work.

**Weak points on the same page:** duplicated mission/vision text and the "Vission" typo. No real people, no certifications or NABL, no founding year, no photos of the firm's own equipment. Seven images, all with empty alt text. The page is very long, about 10.6k px.

### /services/ (single long page, about 8,400px, no `<h1>`)
- Hero: "Reliable Pile Testing & Structural Testing Services Across India".
- Three groups. **Pile Testing & Foundation Engineering**: Static Load (vertical, lateral, pull-out), HSDPT/PDA, PIT/LSIT/PET, CSL (CHSL/CHA/CHUM/CSL), CAPWAP, Third-Party Report Review. **Concrete & Structural Testing**: UPV, Half Cell, Rebound Hammer, Carbonation, Core. **Structural Load Testing**: Bridge, Slab/Span, Cover Meter.
- Layout: a navy split block (text on the left, rendered SGTPL rig on the right), then white rounded cards, one per test, alternating with images or explainer graphics.
- Copy is good and plain-English (what it is, why, when to use it). The page ends with "Not sure which test you need?"
- **No individual service URLs**, so no SEO landing page per test. All "Learn More" and footer links point here, with no anchors.

### /expertise/
- Hero: "Built on Experience, Backed by Engineering".
- Six navy cards with "What we bring to this: +" **accordions**.
- A **"What Others Offer vs What SGTPL Delivers" comparison table**, for example "Equipment rental with technician → Qualified engineers on every test" and "Outsourced data analysis → In-house CAPWAP & data analysis".
- Six "Industries We Serve" orange icon cards.
- An **"Our Engineering Standards" grid**: IS 2911, IS 14893, ASTM D4945, IS 13311, IRC Codes, ASTM D5882.
- CTA "Request a Free Consultation" / "View Our Services".

### /projects/
- Hero reuses the home hero image.
- Counters.
- **Anonymised case studies** grouped by category. Each card has a title, a sector tag in orange caps ("RESIDENTIAL HIGH-RISE"), a location (Kolkata, NH Jharkhand, Haldia, Salt Lake, Bankura, New Town, Rajarhat), a problem → work → outcome paragraph, and "Services Used:".
- **Bug:** the "Static Load Test, Haldia" card repeats the PDA/Jharkhand paragraph word for word.
- The same SGTPL rig render is reused on three cards. No client names, no photos of real jobs.

### /contact-us/
- Hero "Get In Touch" ("we respond within 24 hours").
- Navy info cards (Call with 2 numbers and hours, Email, Office).
- A "Currently accepting new projects… immediate site mobilization" badge.
- **Project enquiry form** (Elementor Pro): first/last name, email, phone, company, Service Required dropdown (3 groups plus "Not sure"), Project Location, Description, and a consent checkbox that is **pre-checked**.
- Google Map embed and a "Visit Our Office" block.
- "Talk To an Engineer" links to `tel:`.

**Downloads/brochure:** none anywhere.

## 4. Mobile (375px)
- The header collapses to the logo plus a white round hamburger. Tapping it, after a short lazy-load, opens popup #368: a black full-screen menu with the logo, the six links (active link in orange), phone, email, and address. It works.
- The hero headline stacks to four lines in orange. The intro and the orange "Explore Our Services" CTA are visible above the fold. **No "Get a Quote" or call button on mobile.**
- No horizontal overflow (scrollWidth 375). The sector "table" stays two columns and is readable. Cards stack one per row, so the **home page reaches about 12,900px**, a very long scroll. No sticky call or WhatsApp bar.

## 5. Tech
- **Platform:** WordPress 7.1.5 with **Hello Elementor** theme, **Elementor 4.0.5 + Elementor Pro** (popups, forms, nav menu, Swiper carousel, counters). No SEO plugin; core `wp-sitemap.xml` lists only 6 pages, plus a users sitemap.
- **Title (home):** "Shyam Geopile Technologies – India's Trusted Experts in Deep Foundation Testing". Inner pages use the "Page – Site" pattern.
- **Meta description: none** on home, about, or services. No JSON-LD schema. `lang="en-US"`.
- **H1:** none on home or services; About's h1 is "About us".
- **Alt text:** home has 27 `<img>`. Logos, the hero, and section photos have empty alt (4 empty on home). Client logos use the filename as alt ("NBCC.webp"). About has 7 of 7 empty, Services 9 of 9 empty.
- **Images:** WebP throughout (good). No broken images found.
- **Console:** no errors on home.
- **Dead or weak links:** "Get a Quote" (no link). Footer social icons (no href). All service links go to the same /services/ page. Two popups are `#elementor-action…` links, which is normal.

## 6. Weaknesses seen
1. The header **"Get a Quote" CTA does nothing**. It is the most important button on the site.
2. **Copy-paste errors:** Step 1 text equals "Fast Project Execution"; the Haldia Static Load case repeats the PDA case; Mission equals Vision; "Vission".
3. **AI-looking imagery and reused renders.** It is credible at a glance, but a technical buyer will notice the same SGTPL rig on several "real" projects.
4. **Counters show 0 without JS** and the claims are small or odd (150 tests, 5 states).
5. **No proof assets:** no NABL or ISO certificates, no team names, no client testimonials, no downloadable brochure or sample report, no founding year.
6. **SEO basics missing:** no meta descriptions, no h1 on key pages, empty alt, one page for about 17 tests, so there is no chance to rank for "CSL test Kolkata" and similar searches.
7. **Very long pages** (home about 12.9k px on mobile, about-us about 10.6k px desktop), with no in-page navigation.
8. No sticky header, no mobile call or WhatsApp button, and the consent box on the form is pre-ticked.

## 7. Patterns to borrow for our client (and things to avoid)

**Borrow**
1. **About page structure:** intro, Mission/Vision, numbered Core Values, "Who We Work With" (client types incl. PWD, NHAI, PMCs), team, **Equipment | Used For table**, "Our Commitment" tick list, **Company Details table**, CTA. Our client can fill each block with *real* data (actual PDA/PIT/CSL make and model, founding year, NABL number).
2. **Bold black/navy plus orange palette with a wave photo mask** in the hero. It is distinctive in this niche, and it suits a client who liked this site (keep 3 surfaces, not 5).
3. **"What Others Offer vs What We Deliver" comparison table** (Expertise page). A sharp differentiator for a third-party testing firm.
4. **Standards grid** (IS 2911, IS 14893, ASTM D4945, ASTM D5882, IS 13311, IRC) as a trust strip on service pages.
5. **Case-study cards**: sector tag, location, problem → work → outcome, "Services Used". They are effective even when anonymised.
6. **Five-step process** cards (enquiry, proposal, mobilisation, analysis, report).
7. **Sector table** ("Sector | What We Help With"). A compact, scannable block.
8. **Contact form with a "Service Required" dropdown and a Project Location field**, plus "accepting new projects / immediate mobilisation" reassurance and a `tel:` "Talk to an Engineer" CTA.
9. **Off-canvas contact panel** from the header icon (address, phone, email).

**Avoid**
- A non-clickable quote button, links that go nowhere, and social icons without URLs.
- One giant services page. Give each test (HSDPT, CAPWAP, SLT, PIT, CSL, NDT, TPI) its own URL, h1, and meta description.
- AI hero images and reused renders presented as project photos. Use the client's real site photos, even imperfect ones.
- Copy-paste filler, duplicated mission/vision, and counters that render "0" without JS (render the final number in HTML).
- Pages over 10,000px tall with no anchors. Pre-ticked consent boxes.
