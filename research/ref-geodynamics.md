# Reference audit: geodynamics.net (Geo Dynamics Engineers LLP)

- **Date:** 29 Nov 2026
- **Tool used:** Claude built-in browser (Chromium pane, `mcp__Claude_Browser__*`). One private tab. Desktop checked at an emulated 1366x850, mobile at the 375x812 preset. Screenshots, hover, `get_page_text`, and `getComputedStyle`/DOM queries through `javascript_tool`. Same-origin `fetch` was used to check that pages and the brochure PDF exist (HEAD only, nothing downloaded to disk). Read-only: no form submitted.
- **What it actually is:** **Geo Dynamics Engineers LLP, Vadodara (Gujarat), India.** Address in the footer and on the contact page: "GD House, Atmajyoti Ashram Road, Ellora Park, Vadodara 390023". Phone +91-8000961666. Founded 1998 by Ravikiran Vaidya. A marquee reads "Technical representative of Pile Dynamics, Inc., USA in India and entire Gulf region" (Pile Dynamics makes the PDA/PIT/CHAMP kit). It is **a genuine direct competitor at national scale**, with the same services as our client: HSDPT/PDA, CAPWAP, static, bi-directional and instrumented load tests, PIT, CSL, UPV, rebound, core, half-cell/carbonation, rebar locator, slab/span load tests, and third-party review and inspection. It also offers GPR utility surveys, training, wave-equation analysis, and parallel seismic. It claims work in "more than 20 countries" and an NABL ISO/IEC 17025 accreditation. The top bar links to a sister company, "Visit TechSense" (techsenseindia.com).

## Verified vs not checked

| Verified visually or by DOM | Not checked |
|---|---|
| Home top to bottom; Services mega-dropdown (hovered); About (/company/), Key Personnel, Certifications, HSDPT and CSL detail pages, Testing of Deep Foundations hub, NDT of Super Structures, Downloads, Technical Papers, Newsletters, Brochure, FAQ, Contact | Every one of the roughly 25 service pages visually (the rest were checked by fetch for status, length, and image count) |
| Computed colours and fonts, generator meta, Yoast, schema types, alt text, console errors, "#" links | Brochure PDF contents (only confirmed 200, application/pdf, about 5.3 MB) |
| Mobile home and menu | Page-speed scores; form submission |

---

## 1. Home page, top to bottom (as seen)

1. **Top bar** (purple `#41318f`): LinkedIn (`#`), YouTube, and mail icons on the left; **"Visit TechSense"** on the right.
2. **Header** (white, not sticky): a small "gd" logo with "GEO DYNAMICS ENGINEERS LLP". Nav in purple-blue `#4942e4` Open Sans 700: Home, Company ▾, Services ▾, Downloads ▾, Careers, FAQ's, Contact Us, and a search icon. **No quote or call CTA in the header.**
   - **Services** opens a two-level dropdown (seen on hover). Testing of Deep Foundations → Bi-Directional SLT, HSDPT, CAPWAP™, Conventional PLT, Instrumented PLT, Hammer Performance & SPT Energy, Low Strain PIT, CSL, Wave Equation (GRLWEAP), Parallel Seismic. Then NDT of Super Structures → UPV, Rebound Hammer, Core, Half Cell & Carbonation, Rebar Locator, Span & Slab Load Test. Then Third Party Review & Inspection, Multi Utility Service, Training & Online Support. **Instrumentation Services, Geotechnical Consultancy, and Constructions are dead `#` items** with no submenu. Under Company, **Achievements** is also `#`.
3. **News ticker** (Ditty plugin): "Technical representative of Pile Dynamics, Inc., USA in India and entire Gulf region." repeated.
4. **Hero slider** (full-width photo slider with arrows). Real photos: Bandra-Worli Sea Link at dusk, an offshore piling barge at sunset. A white text box at 50% opacity holds rotating headlines: "Leaders in India for Deep Foundation & Super Structure Testing", "Testing in driven Piles and Large diameters drilled shafts", "Non Destructive Testing of Existing Bridges, Flyovers, Multistorey Towers, Chimneys & TG Decks", "Global Experience in Foundation Quality Assurance in India, Africa, Gulf, Middle East and South Asia", "Offshore testing for Jetties, Bridges and Marine Structures", "Two decades of Service to the Indian Construction Industry". **No CTA buttons on slides.**
5. **About Geo Dynamics Engineers LLP**: a paragraph on the 1998 founding, an **embedded YouTube "Geodynamics Corporate Video"**, a second paragraph claiming they popularised PDA, CAPWAP, PIT, CSL, and bi-directional SLT in India, and a navy "Know More" button.
6. **Our Capabilities**: a 3x2 grid of **real site-photo cards** with purple titles: Deep Foundation Testing, NDT of Super Structures, Multi Utility Service, Instrumentation Service, Third Party Review & Inspection, Training & Online Support. Light grey-blue background.
7. **Footer** (purple `#41318f`, fixed-footer reveal): Contact Info (phone and email as **plain text, not tel: links**), Address, Useful Links, Services, and **Follow Us icons that all link to `#`**. A scroll-to-top button.

**Not present:** counters, process steps, sector table, client logos, testimonials, project gallery or case studies on home, quote popup, WhatsApp, explicit CTA. The home page is short (about 4,600px on mobile).

## 2. Visual design (computed values)

| Token | Value |
|---|---|
| Brand purple (top bar, footer, h2) | `#41318f` |
| Nav links | `#4942e4` |
| Buttons ("Know More", "Click here") | Navy `#112d4e`, white text |
| Page header banners | Purple-to-magenta gradient strip with white caps title |
| Body | `#000000` on `#ffffff`, **Open Sans** 16px (the only font) |
| h2 | Open Sans 35px 500, `#41318f` ("About" in purple + name in black) |
| Light section bg | `#dbe2ef` at 39% opacity (grey-blue) |

- **Feel:** dated, about 2015 corporate WordPress. OceanWP theme defaults: a thin header, a gradient title banner on every inner page, justified body text, small square-shadow photo cards. Functional and credible, but not designed.
- **Imagery:** **real**. Site photos of PDA testing, crews in hi-vis, offshore rigs, and the team photo are genuine, which is a big credibility plus. Many are phone snapshots (`IMG_20191212_….jpg`) at mixed quality. **8 of 9 cards on the "Testing of Deep Foundations" hub show Elementor's grey `placeholder.png`.**
- **Animation:** hero slider, marquee ticker, accordion FAQ. Little else.

## 3. Inner pages

- **About (/company/, about 1,850px):** a long text wall of eight paragraphs plus one team photo captioned "Team Geo Dynamics". It holds very strong substance: claims in BIS specs; clients such as metro rails, NHSRCL, MMRDA, CPWD, and port authorities; landmark projects (MTHL, Bandra-Worli Sea Link, nuclear, high-speed rail, "deepest raker piles in the world at Volta Bridge, Ghana"); and memberships (IGS, DFI, BIS, IRC). Vision, Mission, Quality Objectives, and Quality Policy are separate thin pages. Quality Policy is an image only, 14 characters of text.
- **Key Personnel:** three white cards with round headshots: Mr. Ravikiran Vaidya (Principal Engineer and Director), Dr. Jaykumar Shukla (Principal Engineer & Director), Mr. Sujan Kulkarni (GM Technical). **No bios.**
- **Certifications:** two scanned images, the **NABL Certificate of Accreditation (ISO/IEC 17025:2017, Testing)** and the NABL Scope of Accreditation table. There is no text on the page; the heading is the only text.
- **Service detail, HSDPT (about 3,900px):** a gradient title banner, an intro, three real site photos in a row, then long-form sections. Covers pile types tested (200–2500 mm bored, steel up to 2650 mm, offshore), the test method in technical detail, the CAPWAP output list, "Benefits of testing with Geo Dynamics", advantages, a warning against Hiley-formula "testing", and **"Code compliance: ASTM D4945-2016 and IRC:78"**. It has a meta description. **No CTA, no contact prompt, no related services.**
- **Service detail, CSL (about 2,200px):** the same template, with an h1 and h2s for **Method, Single Hole Sonic Logging, Benefits, Precautions, Code Compliance**, three images with descriptive alt text, and real history ("In 2006, we demonstrated… 3-dimensional image of the pile…"). **No CTA.**
- **Testing of Deep Foundations hub:** a nine-card grid. One card has a photo (HSDPT); **eight show grey placeholders**.
- **NDT of Super Structures** (linked from the footer): **empty page**, heading only.
- **Projects / clients:** **no page** (`/projects/` and `/clients/` return 404). The Achievements menu item is `#`.
- **Downloads:** the parent page is **empty**. Children:
  - **Technical Papers:** a blog-style list, 6 pages of about 6 each, so roughly 36 papers. Authors include Vaidya, Shukla, and Kulkarni, dated 2020–2024, with direct PDF links, for example "A Review Low Strain Integrity Testing Practices in India…" (Sep 2022). **Strongest authority asset on the site.**
  - **Newsletters:** Nos. 1–7, **June 2011 to January 2014** (stale).
  - **Brochure:** a "Download GEO DYNAMICS Catalogue – Click here" button linking to a PDF of about 5.3 MB (HTTP 200).
- **FAQ:** 23 technical Q&As in an accordion (PDA basis, empirical formulae, CAPWAP, PIT accuracy, CSL tube spacing, and so on). **No FAQPage schema.**
- **Careers:** text page.
- **Contact:** a purple info card (phone, email, address, "For any complaints or suggestions…"), a Google Map (still loading in the screenshot), and a **Formidable Forms** form (first/last name, email, phone, subject, message). No service dropdown. No reCAPTCHA detected.

## 4. Mobile (375px)
- The top bar stacks ("Visit TechSense" above the icons), the logo shrinks to tiny, and a "☰ Menu" text toggle opens an **accordion dropdown menu** (Company / Services / Downloads with +) and a search box. It works.
- The hero slider shrinks to a short strip (about 110px tall) with the headline in a small translucent box, so it has little impact. **No CTA above the fold.** The About heading is huge (about 40px bold) and the body text is **justified**, causing word gaps.
- Capability cards stack one per row. The footer stacks. **Phone number is not tappable** (0 `tel:` links). No horizontal overflow.

## 5. Tech
- **Platform:** WordPress 7.1.5 with **OceanWP** theme and **Elementor 4.4.2** (free) plus Essential Addons, "Addon Elements for Elementor" (particles, vegas slider), Ditty News Ticker, Formidable Forms, Page Links To, **Yoast SEO v28.9**, and **Site Kit by Google 1.192.0**.
- **Title (home):** "Non Destructive Testing Firm in India | Geo Dynamics". **Meta description:** "Geo Dynamics is India's biggest testing and inspecting firm involved in Non Destructive Testing of Pile Foundations & Super Structures." Service pages have their own descriptions; /company/ has none. robots: index, follow.
- **Schema (Yoast):** WebPage, BreadcrumbList, WebSite + SearchAction, Organization. No LocalBusiness, Service, or FAQPage.
- **H1:** none on home; inner pages have an h1 in the title banner.
- **Alt text:** home has 7 images, 6 with descriptive alt ("image of ndt testing"), 1 empty. CSL page alts are good; HSDPT page photos have empty alt.
- **Console:** no errors on home.
- **Dead `#` links:** Company, Achievements, Services, Instrumentation Services, NDT of Super Structures, Geotechnical Consultancy, Constructions (parents and dead leaves), top-bar LinkedIn, and all 4 footer social icons.

## 6. Weaknesses seen
1. **Dated visual design** (OceanWP defaults, Open Sans only, gradient banners, justified text). It undersells a firm with world-class credentials.
2. **No conversion path:** no header CTA, no CTA on service pages, no quote form with service or location fields, no clickable phone, no WhatsApp.
3. **Broken or empty content:** NDT of Super Structures and Downloads are empty pages, eight placeholder images on the deep-foundation hub, four dead menu items, `#` social links, and newsletters frozen at 2014.
4. **Proof hidden or missing:** no projects page or client logos despite MTHL and Bandra-Worli claims, NABL buried as images, and key personnel without bios.
5. **About page is a text wall** with one photo and no structure (no timeline, numbers, or icons).
6. **Weak mobile hero** (tiny slider, no CTA).

## 7. Patterns worth borrowing for our client (and things to avoid)

**Borrow**
1. **One URL per test** (HSDPT, CAPWAP, SLT, PIT, CSL, UPV, and so on), each with its own meta description. This is the SEO backbone our client's site needs.
2. **A consistent service-page template:** intro/history, Method, Benefits, Precautions/Limitations, **Code Compliance** (IS 2911, IS 14893, ASTM D4945, IRC:78), plus *our* addition of a CTA and related tests.
3. **Technical papers / knowledge library** with author, date, and PDF. Even 3–5 papers or notes from our client's engineers would set them apart from Shyam-style sites.
4. **Technical FAQ** (about 23 Q&As), ideally with FAQPage schema.
5. **Certifications page**, ideally with NABL or ISO shown as a readable badge and number, not only a scan.
6. **Key Personnel cards** with headshots, roles, *and* short bios and qualifications.
7. **Real site photography** of the firm's own crews and equipment over stock or AI images.
8. **Two-level Services mega-menu** grouping Foundation Testing vs NDT of Structures vs TPI.
9. **Brochure download** (company profile PDF) plus a corporate video embed.

**Avoid**
- Dead `#` menu items, empty parent pages, placeholder images, `#` social icons, and stale "newsletters".
- Service pages with no CTA, a phone number that is not `tel:`, and a header without a quote button.
- Text-wall About page, justified body text, and a tiny mobile hero.
- Hiding big project names in prose. Surface them as a projects grid or logo strip with numbers.
