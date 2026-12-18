# ssoi.co.in audit v2 (verified)

- **Date:** 29 Nov 2026, ~23:30 IST
- **How:** Claude Code with the built-in browser (real Chrome engine, JavaScript on), desktop 1440×900 / 1024 and mobile 375×812. Cross-checked with `curl` from Amit's laptop (normal browser UA, Android UA, Googlebot UA). Read only: no forms submitted.
- **Screenshots:** `research/ssoi-audit-screens/` (file names below).
- Replaces `handoff/research/site-audit-UNVERIFIED.md`.

## 0. Verdict in one paragraph

The site is a bought PHP/jQuery template ("Revolution Slider" + Bootstrap theme on LiteSpeed shared hosting) where only the home page works. **Every other URL (About, Services, each service page, Projects, Blogs, Contact, Book a Service, even robots.txt and a made-up URL) returns the exact same home page** (63,533 bytes, HTTP 200). So a visitor can never reach a contact page, a service page or the booking page, and Google sees one page repeated. Template sample text is still live in the banner, testimonials and section headings. The good news: they have **real site photos**, **real client logos** (KEC, Afcons, DFCCIL and others) and a strong client list on IndiaMART (NTPC, BHEL, RVNL, IRCON, NHAI…), which the current site doesn't use at all.

## 1. What the old (invalid) audit got right and wrong

| Old claim | v2 result | Evidence |
|---|---|---|
| Banner has placeholder text "There are many variations of passages orem psum…" | ✅ **True, visible** on desktop and mobile, both banner slides | `02-desktop-hero-placeholder-text.jpg`, `03-desktop-hero-zoom.png`, `11-mobile-hero-placeholder.png` |
| Counters show 0 | ❌ **Wrong.** HTML starts at 0 and animates on scroll to **1200 engineers, 3560 happy customers, 198 branches, 4351 projects**. A text-only fetch saw 0. (These numbers look like template defaults for an 11–25 person firm: confirm with the friend.) | JS check of `data-stop` values |
| Same sample review under 8 names | ✅ True. 8 names (Priya Mukherjee, Arjun Kumar, Sneha Gupta…) with stock photos and the same filler quote (TV-theme-song lyrics, not a real review) | `07-testimonials-sample.jpg` |
| Projects only "Cat-1, Cat-3, Cat-9, Cat-11" | ✅ True. "Our Best Work" section is empty apart from those filter tabs | `06-projects-empty.jpg` |
| Typos "Bolgs", "The Leader in The Architectura!" | ✅ True. "BOLGS" is in the main menu; "We Are The Leader in The Architectura!" is the About heading. Also "Whats Our Offers", "What Clients Says" | `04-about-architectura.jpg` |
| Contact button opens About page | ✅ Partly. Banner "CONTACT" and "OUR WORK" both link to `about.html`, which (like every URL) just reloads the home page. The menu "CONTACT" goes to `home/contact`, also the home page. **No working contact page exists.** | link scan + fetch of every URL |
| Inner pages return the home page | ✅ **True, and worse than thought**: it is the server, not the fetch tool. Every URL returns the identical home page | `09-projects-url-shows-home.jpg`, curl results |
| Empty alt text everywhere | ✅ True: 78 of 78 images have no alt text | JS count |
| Pinch-zoom disabled | ✅ True: `maximum-scale=1, user-scalable=0` | viewport meta |
| Gmail addresses as official email | ✅ True: structuralsolutionsofindia@gmail.com and structuralsolutions.services@gmail.com | footer |
| Not WordPress, custom template | ✅ True: PHP (PHPSESSID cookie), LiteSpeed server, jQuery 3.6 **and** an older jquery.js both loaded, Revolution Slider, Bootstrap, Owl, WOW, MixItUp, Fancybox, SweetAlert2 | headers + script list |

So Amit was right that the old report couldn't be trusted (counters were wrong, and nothing in it had been seen in a browser). But most of its points turned out to be true.

## 2. Home page, top to bottom (as a visitor sees it)

1. **Preloader** (worker icon) for a second or two, then a **popup with just the SSI logo** covers the page on every load, desktop and mobile (`01-desktop-popup-on-load.jpg`, `10-mobile-popup.jpg`). It has no purpose and the visitor must close it.
2. **Top bar:** email, phones "+919088056301- Dipankar Modak, +919316107737- Ravi Saini", "Book a Service" button, 5 social icons. **All 5 social icons link to "#"** (go nowhere). The phone link is broken: the whole text including names sits in one `tel:` link, so tapping it on a phone won't dial cleanly.
3. **Header:** SSI logo on a yellow slanted block; menu HOME, ABOUT US, SERVICES (dropdown, 12 items), PROJECTS, BOLGS, CONTACT.
4. **Banner (2 slides, Revolution Slider):** "AD STRUCTURAL SOLUTIONS (OPC) PVT LTD / STRENGTH IN EVERY STRUCTURE" and "WELCOME TO STRUCTURAL SOLUTIONS / INNOVATION IN EVERY BUILD", both with the placeholder paragraph, buttons OUR WORK / CONTACT → `about.html`. Photos: a building under construction and a bridge (look like stock photos).
5. **About:** "About Us / We Are The Leader in The Architectura! / 36 Years Experience Working". Text is cut off mid-sentence: "…in order to allow the...," + READ MORE (which goes nowhere useful).
6. **Counters:** 1200 / 3560 / 198 / 4351 (see above).
7. **Services "Whats Our Offers":** carousel of 8 service cards with **real site photos** (their own crew testing piles: good material!). Titles are cut: "Vertical Pile Load ...,", "Cross Hole Sonic Lo...,", "Low Strain Pile Int...,". Each card's link leads back to the home page (`05-services-cut-titles.jpg`).
8. **"Our Best Work":** heading + filter tabs ALL / CAT-1 / CAT-3 / CAT-9 / CAT-11, no projects.
9. **Newsletter** email box (no clear purpose for a B2B testing firm).
10. **Testimonials "What Clients Says":** 8 sample reviews (see above).
11. **Blog "Our Latest News":** 3 posts dated 28 Jan 2025 "By Admin", titles cut ("Non-Destructive Testing: A Ga...,"). Posts can't be opened (URL returns home).
12. **Client logos:** 18 logos (KEC, Afcons, DFCCIL…), no names or alt text. Real and valuable.
13. **Footer:** logo + motto *"Upholding & enhancing the honor & Integrity & Dignity of Engineering Profession"*, a **"Working Hours" heading with a list of menu links under it (no hours)** (`08-footer-working-hours.jpg`), latest news, company info (address, 2 phones, 2 Gmail addresses), "Copyrights 2026", Terms & Privacy links (go to home page).
14. Floating chat bubble bottom-right (WhatsApp link to **+91 90734 72445**, a third number).

## 3. Technical and Google search

| Item | Finding |
|---|---|
| PageSpeed (Amit, 29 Nov) | Mobile 57 / 79 / 88 / 62, desktop 56 / 79 / 92 / 62 (Perf / Access. / Best pr. / SEO) |
| Pages Google can index | Effectively 1. All URLs serve identical content; robots.txt and sitemap.xml return HTML |
| Title | 118 characters (too long; Google cuts at ~60) |
| Meta description | 230+ characters, generic ("residential, commercial & industrial developments") |
| Meta keywords | Present and off-topic ("Residential construction, Commercial projects, Bridge Solutions Turnkey solutions") |
| H1 | None on the page |
| Social preview | og:image is the logo; `twitter:card` wrongly holds an image path |
| Alt text | 0 of 78 images |
| Requests | ~103 on home page; 28 script files incl. two copies of jQuery, 10 stylesheets incl. a theme "color switcher" left from the template |
| Mobile | Works, but popup covers the screen; zoom disabled |
| Hosting | LiteSpeed shared hosting (PHP). Host unknown; ask the friend who manages it and when it renews |

## 4. Real company details (verified so far)

| Detail | Value | Source | Status |
|---|---|---|---|
| Legal name | AD Structural Solutions (OPC) Private Limited, formerly Structural Solutions of India | ssoi.co.in | ✅ on site |
| Owner / CEO | **D. Modak** (most likely Dipankar Modak, first phone on the site) | IndiaMART factsheet "Company CEO: D Modak" | ⚠️ confirm full name with friend |
| Second contact | Ravi Saini | ssoi.co.in | ✅ on site, role unknown |
| Phones | +91 90880 56301 (Dipankar Modak), +91 93161 07737 (Ravi Saini) | ssoi.co.in top bar + footer | ✅ on site |
| WhatsApp | +91 90734 72445 | floating button link | ✅ on site |
| Emails | structuralsolutionsofindia@gmail.com, structuralsolutions.services@gmail.com | footer | ✅ on site |
| Address | GC-10, Rabindra Pally, Jyangra, Baguihati, Kolkata 700059 | ssoi.co.in footer | ✅ on site. IndiaMART shows a different address (GC10 Rabindra Pally, Jangra, Piarinagar, Purba Bardhaman 713405), likely a data error there: confirm |
| Tagline | "Strength in Every Structure" (also "Innovation in Every Build") | banner | ✅ on site |
| Experience | "36 Years Experience Working" | About section | ⚠️ on site, but confirm the founding year |
| Motto | "Upholding & enhancing the honor & Integrity & Dignity of Engineering Profession" | footer | ✅ on site |
| Team size | 11–25 people | IndiaMART | ⚠️ seller-supplied |
| Clients named | Adani Power, NTPC, BHEL, WBPDCL, PDIL, Power Grid, IOCL, HPCL, BPCL, RVNL, IRCON, Indian Railways, DFCCIL, NHAI | IndiaMART "About Us" | ⚠️ seller-supplied; logos of some are on ssoi.co.in |
| Certificates | ISO certificate; Excellence Service Certificate from East Central Railway; from BHEL; Achievement Certificate from RVNL | IndiaMART | ⚠️ ask for scans |
| Services on site (12) | Deep foundations testing: HSDPT, CAPWAP, Vertical / Lateral / Uplift / Bi-directional static load test, Low strain PIT, CSL, Wave equation (GRLWEAP); Non-destructive testing; Third-party review & inspection; Training & online support | service menu | ✅ |
| Extra services on IndiaMART | Bridge load test, slab load test, UPV, rebound hammer, core cutting, electrical testing, coal testing | IndiaMART | ⚠️ ask if they still offer these |
| Office hours | Not shown anywhere | — | ❌ ask |

## 5. What this means for the pitch

- The strongest honest point is not "typos": it's **"only your home page works; your Contact, Services and Projects pages can't be opened, by visitors or by Google."** Show it live on the call: click Contact, click any service.
- Second point: **visible sample text** (banner paragraph, 8 sample reviews, empty projects). These are what a builder or consultant notices first.
- Third: **their real assets are hidden** (site photos, client logos, PSU client list, railway/BHEL/RVNL certificates). The new site's job is to put those up front.
- Keep it kind: the friend works there, and a template that was never finished is a common story.
- Slide 2 of the deck should be rewritten around these points (replace "Counters show zero" with "Your inner pages don't open").

## 6. Still to check

- Who hosts the current site, renewal date, who has the login (the friend?).
- Whether ssoi.co.in has a Google Business Profile and how it appears in search ("pile load test Kolkata").
- The SSI logo as a vector file (the site only has a 170×70 PNG).
- Permission to use the site photos visible in the services carousel (they look like their own).
