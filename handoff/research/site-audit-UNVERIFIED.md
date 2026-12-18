> ⚠️ **UNVERIFIED — DO NOT TRUST AS-IS (flagged 29 Nov 2026)**
>
> Amit has said this audit of ssoi.co.in is **invalid**. It was made on 28 Nov 2026 by reading pages as plain text through a fetch tool (no browser, no JavaScript). The cloud could not load ssoi.co.in directly, and inner pages came back identical to the home page, so the content below may be wrong, stale or about a different page.
>
> Keep it only as a list of things to check. Re-audit with Claude Code + Chrome (`claude --chrome`) before using any of it in the proposal or the demo. See `docs/03-open-items.md`, item 1.
>
> The reference-site parts (Sarathy, Shyam, Geo Dynamics) were read the same way and are also unverified.

---

# SSOI website audit and revamp direction

Client: AD Structural Solutions (OPC) Pvt Ltd (formerly Structural Solutions of India), Kolkata. Current site: https://www.ssoi.co.in
Checked: 28 Nov 2026. Pages were read as text without running JavaScript, so visual details (colours, fonts, animations) are not verified.

## 1. Current site problems

**Content that hurts credibility (fix these and the client sees the value immediately)**
- Hero text is broken placeholder copy ("There are many variations of passages orem psum...").
- All 8 testimonials use the same dummy quote under different names.
- Stat counters show **0** (Engineers, Customers, Branches, Projects).
- Projects section has no real projects, only filter tabs "Cat-1, Cat-3, Cat-9, Cat-11".
- 18 client logos with no names; no certifications, no team, no case studies.
- Typos: "Bolgs", "We Are The Leader in The Architectura!", "Whats Our Offers". "Working Hours" heading with no hours.
- Service blurbs cut off with "...". Blog last updated Jan 2025, all "By Admin".
- Five social icons link to "#". Two Gmail addresses as official email (no domain email).

**Technical / SEO**
- Custom template site, not WordPress. Leftover static-template links (/about.html, /index.html).
- Inner pages (about, services, contact...) returned the same content as the home page in our check. Either JS-rendered or broken routing; to confirm in a browser.
- Title ~120 chars and meta description ~240 chars (too long); meta keywords (obsolete); no clear H1.
- Image alt text empty everywhere; OG image is just the logo; broken twitter:card value.
- Pinch-zoom disabled (user-scalable=0), an accessibility issue on mobile.
- Image-heavy (slider, 18 logos, 8 testimonial photos) with auto-named files.

**What is worth keeping:** "Book a Service" page, WhatsApp link, the full service list, "36 years experience" heritage.

## 2. What the references do well

| | Sarathy Geotech (client's favourite) | Shyam Geopile | Geo Dynamics |
|---|---|---|---|
| Stack | PHP custom | WordPress + Elementor | WordPress + Elementor |
| Strength | Trust signals everywhere: ISO/NABL bar, approval letters from metro rail bodies, 21 client logos, leadership cards, timeline | Clean 5-step process, sector table, "Get a Quote" popup | Deep service taxonomy, downloads (brochure, papers) |
| Weakness | Inconsistent phones, typos, gallery has no case-study depth | Counters also show 0, hero has no visual | "#" placeholder menu items, list-heavy |

Note: Geo Dynamics offers almost the same service list as SSOI (CAPWAP, GRLWEAP, HSDPT, etc.), so it is effectively a competitor benchmark.

**Patterns to borrow from Sarathy (adapted, not copied):**
1. Thin trust bar above the header (accreditations, technical partner).
2. Hero with one headline per service, each with its own CTA.
3. Counter row (projects / years / tests) with real numbers.
4. Grayscale client logo wall that turns colour on hover.
5. Certificates and approval letters shown as images.
6. Service pages built as method breakdowns + "Why choose us" + industries served.
7. WhatsApp, Call and "Enquire Now" always visible in the header.
8. Company timeline (36 years is a strong story).
9. FAQ and a "Ready to get started?" CTA band before the footer.

Where we beat Sarathy: real project case studies, consistent contact details, cleaner copy, faster pages.

## 3. Proposed sitemap

- **Home**
- **About**: Company and history timeline · Leadership/team · Certifications and approvals
- **Services** (one page each, editable from CMS)
  - Deep Foundation Testing: High Strain Dynamic (HSDPT) + CAPWAP · Vertical / Lateral / Uplift Static Load Test · Bi-Directional Static Load Test · Low Strain Pile Integrity · Cross Hole Sonic Logging · Wave Equation Analysis (GRLWEAP)
  - Non-Destructive Testing (super-structures)
  - Third Party Review and Inspection
  - Training and Online Support
- **Projects**: filterable by service/sector/state; each project = case study page
- **Clients and sectors**
- **Insights** (blog / technical notes, optional at launch)
- **Careers** (simple)
- **Contact / Request a quote** (form, map, both phones, WhatsApp)
- Footer: Privacy, Terms

## 4. Design direction for the demo

- **Mood:** engineering-precise, premium, trustworthy. Light theme with one deep accent (navy or steel blue) and a safety-orange/amber highlight for CTAs. Clean sans-serif (e.g. Inter or Manrope).
- **Home section order:** trust bar → header with WhatsApp/Call/Enquire → full-width hero (real site photo or short drone/rig video loop) with service-led rotating headline → counters → services grid (icon cards with hover lift) → "Why SSOI" (36 yrs, equipment, reporting turnaround) → featured projects (3 case cards) → client logo wall → certifications strip → testimonials (real, named) → FAQ → CTA band → footer with form.
- **Interactions:** subtle scroll reveal, animated counters, sticky shrinking header, floating WhatsApp button, quick-enquiry drawer, project filter. Keep it light so mobile stays fast.
- **Demo scope:** Home page fully designed + one service page + one project case study, on mobile and desktop. Use their real services and contact details; stock/AI imagery only where their photos are missing, clearly marked as placeholder.

## 5. Content the client must supply

1. Logo in high resolution (SVG/PNG) and any brand colours.
2. Real numbers: projects completed, piles tested, years, states/cities covered, team size.
3. 6–10 projects: name, client, location, year, tests done, 2–4 site photos each.
4. Client names for the logo wall (and permission to show them).
5. Certifications, accreditations, approval/appreciation letters (scans).
6. 3–6 genuine testimonials with name, designation, company.
7. Leadership/team: names, roles, short bio, photo.
8. Company history milestones (founding, rename to AD Structural Solutions, key projects).
9. Equipment list (e.g. PDA/PIT/CSL instruments) with photos.
10. Final service descriptions, or approval for us to write them from their notes.
11. Official contact details: which phones, WhatsApp, a domain email (we can set up info@ssoi.co.in), office hours, Google Maps pin.
12. Social media links (LinkedIn at least), and domain/hosting login details.
