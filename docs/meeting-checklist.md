# Meeting checklist: demo with Dipankar Modak

> Private to Amit (prices below are the deck's public prices only). One page: print or keep on the phone.
> Goal: the owner sees **his own work** looking professional, and **edits his own site** in front of you.

## Before you go (10 minutes)

- [ ] Laptop charged, Chrome or Edge (not Incognito). Phone hotspot as a backup.
- [ ] In the `ssoi-website` folder run `npm run dev`. Open http://localhost:4321 (site) and http://localhost:4321/admin/index.html (admin page) in two tabs.
- [ ] Admin page: **Work with Local Repository** → pick the `ssoi-website` folder. Open **Numbers, about, certificates…** once so it's ready.
- [ ] Check the numbers strip shows **"Since 2018"** with the **Sample** tag (assumed year, D73; that's the slot you correct live).
- [ ] Deck PDF on the laptop (`proposal/SSOI-Website-Proposal.pdf`). Don't send it before the meeting.
- [ ] pagespeed.web.dev bookmarked (run ssoi.co.in live; never show saved screenshots).

## Order of the meeting (about 20 minutes)

1. **His work first (3 min).** Open the demo on *his* phone if possible. Point at his own site photos, his CAPWAP report extract and his client logos. Let him scroll.
2. **Why it matters (3 min).** "Consultants and tender teams open a vendor's website before calling." Then, kindly and briefly: on ssoi.co.in only the home page opens, and some template text is still showing (e.g. "1200 engineers"). Run PageSpeed live. No mocking: a friend works there.
3. **The live edit (5 min): the moment that sells it.**
   - Ask: *"Sir, which year did you start Structural Solutions of India?"*
   - Admin page → Numbers band → first number → "Or show a word instead": type **Since <year>** → untick **Show "Sample" tag** → Save.
   - Refresh the site tab: his year is on his website. Say: *"You or your office can change this any time. No developer, no monthly server bill."*
   - If he has a certificate or project photo on his phone, add one the same way.
4. **Ask the open questions (5 min)** below. Write answers down; don't argue with any number.
5. **Offer and close (4 min).** Growth: ₹24,999 one-time (regular ₹29,499), "Pay once. ₹0 server cost every year." Only domain and email fees continue, as today. Offer valid till **31 December 2026**. Send the PDF the same day.

## Questions to ask (each one turns a "Sample" into his real content)

- [ ] Start year of Structural Solutions of India: ______
- [ ] Is "36 years" (on the current site) **his own experience** in the field? If yes, ask if he'd like "Led by an engineer with 36 years in foundation testing".
- [ ] Office hours: ______
- [ ] Certificate scans (ISO, RVNL, East Central Railway, BHEL): who can send them?
- [ ] 6–10 real projects: name, city, test done, a photo each.
- [ ] OK to show the 18 client logos? Whose is the orange "IT" logo? OK to name NTPC and BHEL?
- [ ] Logo in better quality (vector / large file)?
- [ ] Team: names, roles, photos (only if he wants a team section).
- [ ] Original site photos (current ones are small).
- [ ] Who will edit the site after launch (him, your friend, office staff)?

## If he asks "how is the site laid out?"

- **Home page** = a long scrolling summary: banner slides, client logos, 6 services, numbers, about, certificates, sample report, how we work, projects, questions, enquiry form. Menu items About, Clients, Contact jump down the home page today.
- **Separate pages already working:** all services (`/services/`) + one page per test (12), all projects (`/projects/`) + one page per project. New service or project added in the admin page = new page made automatically.
- **Added in the build (after advance):** separate About (company profile, equipment), Clients, Contact pages; News optional. Then the menu opens real pages, not home-page sections.
- **Banner** changes every 5 seconds (he can change the seconds in the admin page).
- **Moving drawings** on Services, Projects and some test pages show how each test works; they stand in until his site photos arrive. Pages with a real photo show the photo.
- Test link works on any phone: https://ssoi-website.litemindstudio.workers.dev (editing live is only on the laptop).

## If they ask "how many pages?"

- **Demo today:** 4 kinds of page (Home, Services, Projects, page-not-found) = 19 pages: home, services list + 12 service pages (one template), projects list + 3 sample projects (one template).
- Say: *"The demo shows the design of the main pages with sample content. In the full site I build the rest (About, Clients, Equipment, Contact) and fill everything with your real photos, projects and certificates."*
- **Growth "up to 15 pages, every service"** (D56): *"Up to 15 main pages (Home, About, Services, Projects, Clients, Equipment, News, Contact = 8, room for 7 more). Every service page and any number of project pages come on top. I set up the first 6–10 projects; after that you add them yourself in the admin page."* A 16th main page or a new kind of page is quoted separately.

## If the friend asks "what are you using?" (he knows React/Node)

He told Amit to use his own comfort language (Python). Honest answer: the site needs no server code at all, so neither Python nor Node runs anywhere.

> *"You told me to use what I'm comfortable with, so I checked what this site needs. A company website like this needs no server code: no Python, no Node running anywhere. I build plain, fast pages with a tool called Astro and host them free on Cloudflare. Python (Django) or Next.js would mean a server to pay for and patch every year. This way it's ₹0 server cost and nothing to hack."*

| He asks | Answer |
|---|---|
| Isn't Astro a Node thing? | Node only runs on my laptop while building. I don't write Node code; nothing runs on a server. |
| Why not React / Next.js? | React is for apps; for a company site it only makes pages heavier. Next.js needs a server. Astro can use React pieces if ever needed. |
| Tailwind? | No. Plain hand-written CSS with my own colour and spacing rules: smaller and faster (PageSpeed 99–100). |
| How will staff edit? | Admin page, like a simple form (deck slide 7): change text or photos, press Save, the site updates by itself in a few minutes. |
| How do enquiries reach us? | In Growth: every enquiry is emailed to you and saved as a row in a Google Sheet in your own Google account, and "Send on WhatsApp" puts it straight into your WhatsApp. Instant phone alerts (Telegram or WhatsApp) are the add-on on slide 17. WhatsApp alerts need your own WhatsApp Business account with Meta; I set it up with you. |
| What's the admin built on? | Only if asked directly: Sveltia CMS, a free open-source admin for this kind of site. |
| If you're not around? | After full payment the code and GitHub account are theirs. Standard HTML/CSS: any web developer can work on it. |
| Database? Security? | No database, no server, nothing to break into. Forms go through a mail service. |

Not sure of an answer? *"Let me check and confirm by tomorrow."* Never guess.

## Protecting the demo

- Show it live first (call or in person, on the owner's phone). Send the link only after a positive response.
- If they want to check it alone: consider Cloudflare Access on the test link (free email one-time code, see who opened it, switch off any time). Verify it works on a workers.dev link before relying on it.
- After 31 Dec or a "no": delete the test Worker; the link dies.
- Nobody gets the code before the advance. A copier would have to rebuild everything plus the admin, speed and content work.

## First-client rules

- No build before the advance **and** a signed agreement (40/40/20, 2 rounds of changes; extras quoted separately).
- Extra requests: *"Happy to do that. It's outside the package; I'll send a small quote."*
- The owner decides, the friend influences: pitch to the owner, keep the friend comfortable.
- Price floor: decide it before the meeting from `commercial.md` § Private negotiation plan; don't go below it.
- Moonlighting check before taking the advance (PROGRESS item 5).

## Don't

- Don't say CMS, SEO, Astro, staging. Say admin page, Google search, test link. (Exception: name the tools only if someone asks directly, as above.)
- Don't use "36 years" or any number he hasn't confirmed.
- Don't mention the old attendance app or your employer.
- Don't quote the private discount plan in the room. Stick to the deck price.

## After the meeting (same day)

- [ ] Send the deck PDF on WhatsApp/email with a short thank-you.
- [ ] Put his answers in `docs/client.md` (✅ with date) and the next steps in `docs/PROGRESS.md`.
- [ ] Undo the live edit if he didn't confirm the year (`git checkout src/data/home.json` in `ssoi-website`), or keep it if he did.
