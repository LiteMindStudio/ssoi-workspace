# Stack and cost research: pile-testing company website

Researched 29 Nov 2026 using web search and page fetches only (no browser). Every fact has a source. Anything I could not confirm is marked **[UNCONFIRMED]**. Where I give an opinion, it is labelled **(opinion)**.

**Conventions used below**
- **Exchange rate:** ₹94 per US dollar. Third-party feeds put USD/INR at about 93.3–94.5 in November 2026 ([hdfcsky, 18 Nov 2026](https://hdfcsky.com/news/rupee-rises-24-paise-to-93-27-against-us-dollar-in-early-trade-november-18-2026), [marketxls](https://marketxls.com/indicators/usd-to-inr-exchange-rate)).
- **GST:** Indian prices are quoted with 18% GST added unless stated otherwise. I assume foreign SaaS also bills 18% GST to Indian customers; I did not verify this for each vendor **[UNCONFIRMED per vendor]**.

---

## VERDICT

**Recommendation: keep the plan, with four changes.** The stack is Astro + a Git-based CMS + Cloudflare free hosting.

1. **Start on Astro 7, not Astro 5.**
   - The latest stable release is **astro@7.4.13**, published 18 Nov 2026.
   - Astro patches only **one** previous major version, so **Astro 5 (the demo's 5.18.2) is already unsupported.** Only 6.x still gets security fixes.
   - Port the demo to 7 before going live. Most of the breaking changes landed in 6: legacy content collections were removed, `Astro.glob()` was removed, and Node 22.12+ is required. Astro 7 adds a stricter Rust compiler and a new default Markdown processor (Sätteri).
2. **Upgrade Sveltia CMS to v5.x.**
   - Sveltia left beta on 26 Nov 2026 as **v5.0.0**. It skipped 1.x–4.x on purpose. The latest is v5.0.6, from 29 Nov 2026.
   - Removing deprecated options is the only breaking change.
3. **Editors without GitHub accounts now have a free option inside Sveltia: "Sveltia CMS Additions".**
   - It is a free, MIT-licensed Cloudflare Worker that runs on the Workers Free plan.
   - It adds username/password sign-in, admin/editor/viewer roles, entry locks and comments.
   - **It is brand new:** announced with v0.271.0 on 23 Nov 2026. Its repo has 6 commits and 2 stars.
   - **(opinion)** Pilot it, but keep "free GitHub account per editor" as the proven fallback. If the client rejects both, **Pages CMS** (hosted, free) lets editors sign in with an email invite and OTP code, and it edits the same Markdown/JSON files in the same repo.
4. **Deploy as a Cloudflare Worker with static assets, not a Pages project.**
   - Cloudflare's Pages docs now say *"For new static sites and full-stack applications, start with Cloudflare Workers."* Astro's docs say the same.
   - Pages is **not** deprecated, and it is still a valid choice.
   - Moving to Workers means the client's domain must use **Cloudflare nameservers** (free; SSL is free and automatic). You will need to recreate their DNS and MX (email) records on Cloudflare.

**Why not the alternatives (opinion, based on the sourced numbers below):**
- **WordPress on Hostinger** is the only serious rival. It costs about **₹7,900 for 4 years** (48-month intro price incl. GST) and staff already know how it works.
- But WordPress breaks the "₹0 hosting" headline. It renews at ₹449/mo (≈₹6,360/yr incl. GST). It also needs plugin and core updates, which is more maintenance after handover.
- **Webflow and Framer** have high design ceilings, but they cost roughly ₹40k–₹1.6 lakh over 3 years and lock the client to the platform.
- **Wix and Hostinger Builder** are cheap, but they lock the client in and give you a lower design and performance ceiling.
- **Astro + Sanity free tier** is the best non-Git editor experience at ₹0. It adds complexity (schemas, an API, a rebuild webhook) for someone new to Node. Keep it as plan B if the client's editors find the Git-based CMS too limiting.

**3-year cost summary.** Includes GST at ₹94/USD. Excludes the domain, which costs about ₹825–1,300/yr for .co.in **[UNCONFIRMED]**.

| Option | 3-yr cost (₹) | Editor ease | Design ceiling | Speed | Maintenance | Lock-in / handover |
|---|---|---|---|---|---|---|
| **Astro 7 + Sveltia 5 + Cloudflare (recommended)** | **0** | Good (form-based /admin). Needs a GitHub account, or the new Additions login | Unlimited (custom code) | Best (static, CDN) | Low (no server, no plugins) | None: code + repo + Cloudflare account |
| Astro + Pages CMS (hosted free) | 0 | Very good. Email invite + OTP, no GitHub | Unlimited | Best | Low. Relies on the pagescms.org service, or self-host | Low |
| Astro + Sanity (free) | 0 | Very good. Polished, no Git | Unlimited | Best | Medium (API, webhooks) | Medium (content lives in Sanity) |
| WordPress, Hostinger Premium (48-mo prepaid) | ≈7,900 (covers 4 yrs). Renews ≈6,360/yr | Very good (familiar) | High with a good theme | Medium | **High** (updates, security, backups) | Low (portable) |
| WordPress on Hostinger VPS KVM 1 | ≈31,000 | Very good | High | Medium–good | **Very high** (you run the server) | Low |
| Hostinger Website Builder Premium (48-mo) | ≈7,900 (4 yrs) | Very good | Medium (templates) | Medium | Very low | **High** (closed builder) **[export UNCONFIRMED]** |
| Wix Light / Core | ≈10,600 / ≈21,200 **[prices UNCONFIRMED]** | Very good | Medium | Medium | Very low | **High** |
| Framer Basic / Pro | ≈40,000 / ≈1,20,000 | Good. Extra editors $20/mo each | Very high | Good | Very low | **High** |
| Webflow Premium (+ editor seat?) | ≈1,00,000 (+≈60,000 if a seat is needed) | Good | Very high | Good | Very low | **High** |
| CloudCannon Standard | ≈1,96,000 | Excellent | Unlimited (it's your Astro) | Best | Low | Low |

---

## 1. Astro: current state

### Versions and releases
- **Latest stable is astro@7.4.13, released 18 Nov.** The previous release was 7.4.12 on 13 Nov. I found no Astro 8 pre-release.
  - Source: [GitHub withastro/astro releases](https://github.com/withastro/astro/releases).
- **Astro 7.0 shipped 22 Jun 2026.** Minor releases since then: 7.1 (16 Jul), 7.2 (6 Aug), 7.3 (3 Sep), 7.4 (15 Oct 2026).
  - Source: [astro.build/blog](https://astro.build/blog/).
- **Astro 6.0 shipped 10 Mar 2026.**
  - Sources: [astro.build/blog/astro-6](https://astro.build/blog/astro-6/), [Netlify changelog](https://netlify.com/changelog/2026-03-10-astro-6/).

### What changed in Astro 6
Sources: [Astro 6 blog](https://astro.build/blog/astro-6/), [v6 upgrade guide](https://docs.astro.build/en/guides/upgrade-to/v6/).
- **New features:**
  - Redesigned `astro dev`, built on Vite's Environment API.
  - Built-in **Fonts API**, which self-hosts Google Fonts and Fontsource fonts and adds preloads.
  - **Live Content Collections** are stable.
  - **CSP API** is stable.
- **Requirement changes:**
  - **Node 22.12.0+** is required.
  - Vite 7, Zod 4 and Shiki 4.
- **Breaking changes that matter for the demo:**
  - **Legacy content collections were removed.** Every collection needs a loader such as `glob()`, and the config file moves to `src/content.config.ts`.
  - `slug` is replaced by `id`.
  - `render(entry)` replaces `entry.render()`.
  - `Astro.glob()` was removed. Use `import.meta.glob()` instead.
  - `<ViewTransitions />` was removed. Use `<ClientRouter />`.
- **Image behaviour changes:**
  - Images are no longer upscaled.
  - Setting `width` and `height` now crops by default.

### What changed in Astro 7
Sources: [Astro 7 blog](https://astro.build/blog/astro-7/), [v7 upgrade guide](https://docs.astro.build/en/guides/upgrade-to/v7/).
- **Speed:**
  - Vite 8 with the Rolldown bundler. Astro reports 15–61% faster builds.
  - The Rust `.astro` compiler is now the default.
  - Queued rendering is now the default, at about 2.4× faster.
- **Other new features:**
  - The **Sätteri** (Rust) Markdown/MDX processor is the default.
  - Route caching is stable.
  - Advanced Routing (`src/fetch.ts`).
  - `astro dev --background`.
- **Breaking changes:**
  - The compiler is stricter. Unclosed tags now cause build errors, and invalid HTML is no longer auto-corrected.
  - The `compressHTML` default became `'jsx'`, so whitespace between inline elements can disappear.
  - Remark and rehype plugins now need `@astrojs/markdown-remark` plus `markdown.processor: unified()`.
  - `@astrojs/db` was removed.
- **Node version:** The v7 guide does not state a Node version. Assume 22.12+ as in v6 **[UNCONFIRMED for v7]**.

### Ownership and funding
- **Cloudflare acquired The Astro Technology Company on 16 Jan 2026.** Source: [Cloudflare press release](https://www.cloudflare.com/press/press-releases/2026/cloudflare-acquires-astro-to-accelerate-the-future-of-high-performance-web-development/).
  - The release says Astro "will remain open source", with Cloudflare stewarding its development.
  - Fred Schott said Astro remains the best way to build content sites "whether they host on Cloudflare or elsewhere."
  - [Heise](https://heise.de/-11145912) adds that Astro stays MIT-licensed.
  - [The New Stack](https://thenewstack.io/cloudflare-acquires-team-behind-open-source-framework-astro/) reports that all full-time Astro staff became Cloudflare employees and continue on Astro full-time.
- **Leadership change:** The August 2026 "What's new" post says Matthew Phillips "has taken over as Project Steward of Astro" from Fred. Source: [astro.build/blog/whats-new-august-2026](https://astro.build/blog/whats-new-august-2026/).

### Support policy
- Astro gives "extended maintenance for security fixes only for one previous major version". The docs page says the latest is v7.4.13, so only v6 receives fixes and **v5 is unsupported**. Source: [docs.astro.build/en/upgrade-astro](https://docs.astro.build/en/upgrade-astro/).

### Risk assessment (opinion)
- Corporate backing from Cloudflare lowers the risk of the project being abandoned.
- The remaining risk is a slow drift toward Cloudflare-first features. That is irrelevant for a static site, and Astro still builds plain HTML you can host anywhere.
- Majors now ship roughly every 3–6 months: v6 in March, v7 in June 2026. For a "low maintenance" handover:
  - Pin exact versions.
  - Don't chase upgrades. A static site that is already built carries no runtime security exposure from an old Astro version.
  - Upgrade only when you change the site.

**Answer: yes, start a new project on the latest major (7.x).**

---

## 2. Git-based and headless CMS options

### Sveltia CMS (current choice)
- **Latest version is v5.0.6, from 29 Nov.** There is no "1.0": v0.273.1 (25 Nov) was followed by **v5.0.0 (26 Nov)**.
  - The release notes say "Sveltia CMS is now out of beta!" and "We skipped versions 1.x through 4.x to reflect the project's succession and maturity."
  - **Breaking change:** 7 deprecated options were removed (`automatic_deployments`, `save_all_locales`, `slug_length`, `yaml_quote`, and others). Each now raises an error that names its replacement.
  - Sources: [releases](https://github.com/sveltia/sveltia-cms/releases), [v5.0.0 notes](https://github.com/sveltia/sveltia-cms/releases/tag/v5.0.0).
  - **Your demo is on 0.262.4. Check your config against the v5 migration guide.**
- **Why the version jumped to 5.0:** The FAQ says 5.0 reflects its "succession from Netlify CMS", and that 1.0 would have implied a new project. Source: [Sveltia FAQ](https://sveltiacms.app/en/docs/faq).
- **Maintenance:**
  - **Activity is very high.** There were ten releases in the last week of November alone, and the repo has about 6,300 commits and 3.1k stars. Sources: [releases](https://github.com/sveltia/sveltia-cms/releases), [repo](https://github.com/sveltia/sveltia-cms).
  - **There is only one maintainer.** Per the FAQ, the project is maintained by **a single developer, Kohei Yoshino**, as "a personal project". It is self-funded plus GitHub Sponsors, and community pull requests are not accepted yet. He states a commitment to maintain it "for the foreseeable future". Source: [FAQ](https://sveltiacms.app/en/docs/faq).
  - **That makes Sveltia's bus factor 1.** **(opinion)** The mitigation is that your content is plain files in Git, and the config format is Decap-compatible, so you could fall back to Decap CMS.
- **Roadmap:** The v5.x line "continues to evolve in 2027".
  - Non-goals: it will stay Git-based, with no enterprise features and no non-Git backends.
  - It "may offer an affordable cloud version in the future".
  - Source: [roadmap](https://sveltiacms.app/en/docs/roadmap).
- **Backends:** GitHub, GitLab and Gitea/Forgejo. Azure DevOps, Bitbucket and Git Gateway are **not** supported. Source: [backends doc](https://sveltiacms.app/en/docs/backends).
- **Editor login:**
  - **Default:** OAuth ("Sign in with GitHub") or an access token. Users need write access to the repo, which implies a Git-host account. Source: [backends doc](https://sveltiacms.app/en/docs/backends).
  - **New: Sveltia CMS Additions.** It is a Cloudflare Worker registered as a GitHub App.
    - Users sign in with a **username and password**, or with GitHub. Google sign-in is planned.
    - Roles are admin, editor and viewer. It also adds entry locks, comments, real-time updates and multi-site support.
    - It is MIT-licensed, "designed to run on the Workers Free plan", and needs Sveltia v0.271.0+.
    - **Limits:** GitHub backend only, and roles apply to the whole repo.
    - Sources: [Additions doc](https://sveltiacms.app/en/docs/additions), [v0.271.0 release, 23 Nov](https://github.com/sveltia/sveltia-cms/releases/tag/v0.271.0), [FAQ](https://sveltiacms.app/en/docs/faq).
    - **Maturity:** the [repo](https://github.com/sveltia/sveltia-cms-additions) has 6 commits, 2 stars and no tagged release.
  - **sveltia-cms-auth (your current authenticator):** now GitHub-only (GitLab support removed) and uses a GitHub App. The README recommends Additions instead. Source: [sveltia-cms-auth](https://github.com/sveltia/sveltia-cms-auth), [README](https://raw.githubusercontent.com/sveltia/sveltia-cms-auth/main/README.md).
- **GitHub accounts are free.** GitHub Free includes "unlimited collaborators on unlimited private repositories". Source: [GitHub plans](https://docs.github.com/en/get-started/learning-about-github/githubs-plans).
- **Cost for 1–3 editors: ₹0.**

### Decap CMS
- **Latest version is decap-cms@3.18.0, from 18 Nov**, with regular releases through 2026. Source: [releases](https://github.com/decaporg/decap-cms/releases).
- **Backends:** GitHub, GitLab, Bitbucket, Azure, Gitea/Forgejo and Git Gateway. Source: [Decap intro](https://decapcms.org/docs/intro/).
- **Netlify Identity and Git Gateway:**
  - Netlify deprecated Identity in Feb 2025. Source: [Netlify changelog](https://netlify.com/changelog/deprecation-netlify-identity).
  - A Netlify forum post reports this was **reversed in Feb 2026**, but Git Gateway stays deprecated. Source: [Netlify forum](https://answers.netlify.com/t/netlify-identity-is-staying-feb-2026-reversal-what-changed-whos-affected-and-how-to-proceed/162733) **[reversal not confirmed on Netlify's own page]**.
- **Decap Turbo (hosted SaaS)** became generally available with 3.17.0 in Oct 2026. Its posts say "Editors can sign in without a Git or a Netlify Identity account." Source: [Decap blog](https://decapcms.org/blog/).
  - **Pricing:**
    - **Free:** €0, but only 1 site and **1 seat**.
    - **Pro:** €19/mo for 5 seats, prices include tax.
    - Source: [decapcms.org/turbo](https://decapcms.org/turbo/).
- **DecapBridge** is third-party auth for Decap. Source: [decapbridge.com](https://decapbridge.com/).
  - **Free forever** tier: 3 sites, 10 collaborators per site.
  - Editors log in with **Google, Microsoft or a password**, after an email invite.
  - Pro is $9/mo, or $199 lifetime.
  - Works with Sveltia: **[UNCONFIRMED]**, not mentioned on the site.
- **Cost for 1–3 editors:** ₹0 with GitHub accounts or DecapBridge free; Turbo Pro is about €19/mo.

### TinaCMS / TinaCloud
- **Pricing:** Source: [tina.io/pricing](https://tina.io/pricing).
  - **Free:** 2 users, 3 roles, visual editing, 100 GB/mo bandwidth.
  - **Team:** $24/project/mo (the comparison table on the same page says $29), 3 users included.
- **Active releases:** tinacms 3.15.2, from 9 Nov. Source: [releases](https://github.com/tinacms/tinacms/releases).
- **Editor login:** Registration allows a new TinaCloud account or GitHub. Source: [Tina registration docs](https://tina.io/docs/tinacloud/dashboard/registration). Whether editors can log in with email only, with no GitHub account: **[UNCONFIRMED]**.
- **(opinion)** It is heavier: React and a GraphQL layer, and visual editing needs integration work.
- **Cost:** ₹0 for 2 editors; about ₹33k/yr incl. GST for 3+ on Team.

### Keystatic
- **Keystatic Cloud:** Source: [keystatic.com/docs/cloud](https://keystatic.com/docs/cloud).
  - Free plan: **up to 3 users per team**.
  - "Team members can edit content without a GitHub account."
  - Pro is $10/mo plus $5 per extra user, and adds Cloud Images.
- **Needs a server-side adapter with Astro.** The docs say "Keystatic needs to run serverside code… you will need to add an Astro adapter", and it needs React. Source: [Astro install doc](https://keystatic.com/docs/installation-astro).
  - **That means it is not a pure static site.** On Cloudflare that is still free with Workers, but it is more moving parts.
- **Maintenance:**
  - There are no GitHub "releases", but there were commits on 17 Nov 2026. Sources: [releases](https://github.com/Thinkmill/keystatic/releases), [commits](https://github.com/Thinkmill/keystatic/commits/main).
  - A Feb 2026 blog post describes one team dropping it partly over "low momentum". Source: [jmduke.com](https://jmduke.com/posts/unshipping-keystatic/).
- **Cost:** ₹0 for up to 3 editors.

### Pages CMS
- **Hosted app** at app.pagescms.org, with GitHub sign-in for the owner. It is MIT-licensed and can be self-hosted on Node or Cloudflare Workers. Config lives in `.pages.yml`. Source: [docs](https://pagescms.org/docs/).
- **Collaborators "invited by email", "without a GitHub account".**
  - They sign in with the invited email address; v2.1.7 added "collaborator invite sign-in with OTP verification".
  - Collaborators cannot change config or invite others.
  - Hosted invite limits: 100 per sender per day, 200 per repo per day.
  - Sources: [collaborators doc](https://pagescms.org/docs/configuration/collaborators/), [releases](https://github.com/pagescms/pagescms/releases).
- **Pricing:** Source: [pagescms.org/pricing](https://pagescms.org/pricing).
  - **Free:** "Basic collaborators (invite by email, no GitHub account needed)", plus a monthly API allowance whose size isn't stated.
  - **Pro:** $24/project/mo billed yearly ($29 monthly). It adds custom roles, permissions and cloud storage.
- **Releases:** v2.0 to v2.1.8 between March and June. Source: [releases](https://github.com/pagescms/pagescms/releases).
- **Cost for 1–3 editors: ₹0.**

### CloudCannon
- **Pricing:** Source: [cloudcannon.com/pricing](https://cloudcannon.com/pricing/).
  - **Standard:** $49/mo billed annually ($55 monthly), 3 users included, +$10 per extra user.
  - **No free plan** (21-day trial).
- **Cost:** about ₹65k/yr incl. GST, so about ₹1.96 lakh over 3 years.
- Whether editors need GitHub accounts: **[UNCONFIRMED]**. **(opinion)** It's a polished commercial product with visual editing, but its price breaks this pitch.

### Static CMS
- **Archived and unmaintained** since 9 Sep 2024. Sources: [GitHub org](https://github.com/StaticJsCMS), [Open Collective](https://opencollective.com/staticjscms).
- **Do not use.**

### Headless SaaS, for comparison
- **Sanity Free:** Source: [sanity.io/pricing](https://www.sanity.io/pricing).
  - **20 users**, 2 public datasets, 10k documents.
  - 1M CDN requests and 250k API requests per month.
  - 100 GB bandwidth and 100 GB asset storage.
  - Growth is $15/seat/mo.
- **Storyblok Starter (free):** Source: [storyblok.com/pricing](https://www.storyblok.com/pricing).
  - 1 space, **1 seat (up to 2)**, 100k API requests per month, 100 GB traffic.
  - Growth is $99/mo.
- **Rebuilds:** With either one, edits need a rebuild. Cloudflare Workers Builds has **deploy hooks** (since Apr 2026) that a CMS webhook can POST to, rate-limited to 10 builds per minute per Worker. Source: [deploy hooks doc](https://developers.cloudflare.com/workers/ci-cd/builds/deploy-hooks), [changelog](https://developers.cloudflare.com/changelog/2026-04-01-deploy-hooks).

### Easiest for non-technical editors without GitHub accounts (opinion, from the facts above)
1. **Pages CMS (hosted, free).** Editors get an email invite and an OTP code and see simple forms. It needs no extra infrastructure from you, but you depend on the pagescms.org service.
2. **Sanity (free, 20 users).** It has the most polished editor and works with Google or email login. It costs you the most development work.
3. **Sveltia + Additions (free, self-hosted Worker).** You keep your current stack and editors get a username and password. It is 6 days old at the time of writing.
4. **Decap + DecapBridge free** or **Keystatic Cloud free (3 users)** are workable, but either means switching CMS or adding SSR.

**Practical suggestion:**
- Give each editor a free GitHub account created on a company email address.
- Have them use Sveltia's "Sign in with GitHub". It's one click after the first login.
- That is the most proven path today. Offer Additions or Pages CMS only if the client resists GitHub.
- Because all of these edit the same files in the repo, you can switch later without migrating content.

---

## 3. Whole-stack alternatives

### WordPress on cheap Indian hosting
**Hostinger India Premium web hosting.** Source: [hostinger.com/in/web-hosting](https://www.hostinger.com/in/web-hosting).

| Item | Figure |
|---|---|
| Intro price | ₹139/mo on a 48-month term, ₹6,672 paid upfront |
| With 18% GST | ≈₹7,873 |
| Renewal | **₹449/mo** (≈₹6,358/yr incl. GST) |
| Included | 3 websites, free domain for 1 year |

- **Other Hostinger tiers:** Single is ₹69 and renews at ₹289. Unlimited is ₹199 and renews at ₹649.
- **GST:** A Hostinger India legal page states "Prices are listed without GST" ([Hostinger list of countries](https://www.hostinger.com/in/legal/list-of-countries), via search snippet). [Zoutons](https://zoutons.com/news/hostinger-vs-godaddy-hosting-price-india-2026) also says 18% GST is added at checkout.
- **Pros (opinion):**
  - The editor is familiar and the ecosystem is huge.
  - Easy to hand to any local agency later.
- **Cons (opinion):**
  - Not ₹0.
  - Plugin, theme and core updates plus security patching are ongoing work.
  - Slower than static unless you tune it.
  - Shared-hosting performance varies.

### WordPress on a VPS (Hostinger KVM 1)
**Hostinger KVM 1.** Source: [hostinger.com/in/vps-hosting](https://www.hostinger.com/in/vps-hosting).

| Item | Figure |
|---|---|
| Intro price | ₹599/mo on a 24-month term, ₹14,376 paid upfront |
| Renewal | **₹999/mo** |
| Specs | 1 vCPU, 4 GB RAM, 50 GB NVMe, 4 TB bandwidth |

- **3-year cost:** about ₹14,376 + 12 × ₹999, plus GST, ≈ ₹31,100.
- **(opinion)** It's overkill and high-maintenance for this site.

### Hostinger Website Builder
- **Pricing:** Premium is ₹139/mo for 48 months and renews at ₹449. Source: [hostinger.com/in/website-builder](https://www.hostinger.com/in/website-builder).
- **Export:** not stated **[UNCONFIRMED]**.
- **(opinion)** It's cheap and easy, but template-bound, and the site can't be moved off Hostinger.

### Wix (India)
- **Prices:** Light ₹250/mo, Core ₹500, Business ₹900, billed annually, before 18% GST. Source: [GrabOn, Jun 2026](https://www.grabon.in/indulge/hosting/wix-vs-wordpress-website-builder-comparison/).
  - The same article also shows conflicting numbers. Wix's official page didn't render for fetching. **[UNCONFIRMED]**
- **Billing currency:** Wix may charge in USD. Source: [HostAdvice](https://hostadvice.com/hosting-company/wix-com-coupons/wix-coupon-code-india/).
- **(opinion)** It's closed, with no code export to speak of.

### Framer
Source: [framer.com/pricing](https://www.framer.com/pricing).

| Plan | Price | CMS | Bandwidth | Editors |
|---|---|---|---|---|
| Basic | $10/mo | 2 collections, 1,000 items | 50 GB | Extra editors $20/mo each |
| Pro | $30/mo | 10 collections, 2,500 items | 100 GB | Extra editors $20/mo each |

- Yearly prices weren't shown.
- The page doesn't mention code export.
- **(opinion)** Design quality is excellent. But the client then owns a Framer subscription for as long as the site lives.

### Webflow (pricing changed May 2026)
- **Site plans:** Source: [Webflow pricing-change blog (title)](https://webflow.com/blog/simplified-plans-and-updated-pricing-2026), plus [Memberstack](https://www.memberstack.com/blog/new-webflow-pricing-in-2026-what-every-plan-costs-and-how-to-choose).

  | Plan | Price | CMS | Notes |
  |---|---|---|---|
  | Basic | $15/mo yearly ($25 monthly) | **None** | 300 static pages |
  | **Premium** (replaces the old CMS plan) | **$25/mo yearly** | 20,000 items | $39 monthly per comparison sites |

- **Workspace seats:** a "Limited" seat is $15/mo yearly, and covers content editing. Source: [Memberstack](https://www.memberstack.com/blog/new-webflow-pricing-in-2026-what-every-plan-costs-and-how-to-choose). Whether a client editor *must* have a paid seat: **[UNCONFIRMED]**. The official pages failed to fetch.

### Astro + headless CMS (Sanity or Storyblok free)
See section 2.
- Sanity free covers 20 users, which is plenty.
- Storyblok free has effectively 1–2 seats.
- Both are ₹0 on Cloudflare plus a deploy hook.

### Honest verdict (opinion)
- **For "₹0 yearly hosting + attractive + fast + editable + hand over everything":** Astro + Git CMS + Cloudflare is the only option that meets *every* requirement.
  - Its weak spot is editor onboarding. A GitHub account is normally needed, now solvable with Additions or Pages CMS.
  - The second weak spot is the bus factor on Sveltia.
- **If the client values "any agency can maintain it" over ₹0:** WordPress on Hostinger Premium is the honest runner-up, at about ₹8k for 4 years, then about ₹6.4k/yr. Be clear that it needs updates.
- **The others:**
  - Webflow, Framer and Wix trade the ₹0 headline for a permanent subscription and lock-in.
  - CloudCannon is great but costs about ₹65k/yr.

---

## 4. Cloudflare

### Pages free-plan limits
Source: [Pages limits](https://developers.cloudflare.com/pages/platform/limits/).
- **500 builds per month**, 1 concurrent build, 20-minute build timeout.
- **20,000 files per site**, 25 MiB maximum per file.
- **100 custom domains per project**, 100 projects per account.
- Bandwidth isn't listed on the limits page. Cloudflare's migration guide says static asset requests are free on both Pages and Workers ([migration guide](https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/)).

### Is Cloudflare steering new projects to Workers? Yes.
- The **Pages docs callout** reads: "For new static sites and full-stack applications, start with Cloudflare Workers." Source: [developers.cloudflare.com/pages](https://developers.cloudflare.com/pages/).
- The **Astro docs** say: "Cloudflare recommends using Cloudflare Workers for new projects." Existing Pages projects are pointed to a migration guide. Source: [Astro Cloudflare deploy guide](https://docs.astro.build/en/guides/deploy/cloudflare/).
- **Pages is not deprecated.** The 2023 convergence post says existing projects "will continue to work". Sources: [Cloudflare blog, May 2023](https://blog.cloudflare.com/pages-and-workers-are-converging-into-one-experience/), [migration guide](https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/).

### Workers free limits relevant to a static site
- 100,000 requests per day for Worker *scripts*.
- **Static asset requests are "free and unlimited".**
- 20,000 files per version, 25 MiB per file, 100 Workers per account.
- Sources: [Workers limits](https://developers.cloudflare.com/workers/platform/limits/), [static assets billing](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/).
- **Workers Builds (Git CI):** **3,000 build minutes per month**, 1 concurrent build, 20-minute timeout. Source: [Workers Builds limits](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/).
- **Setup:** For a static Astro site, use a `wrangler.jsonc` with `"assets": {"directory": "./dist"}`. The build command is `npx astro build` and the deploy command is `npx wrangler deploy`. No adapter is needed. Source: [Astro Cloudflare guide](https://docs.astro.build/en/guides/deploy/cloudflare/).

### Does it change anything for us?
- **Builds:** each CMS save is a commit, which triggers a build. Even at 1–2 minutes per build, 3,000 minutes covers well over 1,000 saves a month. **(opinion)** That's ample.
- **Domain:** this is the one real difference.
  - **Pages** supports "custom domains outside Cloudflare zones", but only for *subdomains* via a CNAME at GoDaddy. An **apex domain on Pages still needs Cloudflare nameservers**. Source: [Pages custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/).
  - **Workers** custom domains need the zone on Cloudflare (nameservers moved). Sources: [Workers custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/), [migration guide](https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/).
  - Either way, for `company.co.in` you will move nameservers from GoDaddy to Cloudflare. The domain stays *registered* at GoDaddy.
  - Before switching, copy over all DNS records, especially MX, SPF and DKIM for email.
- **Sveltia Additions and the auth Worker** are separate Workers on the same free account.

### Free custom domain and SSL for a GoDaddy domain: yes
- **Universal SSL is free on all plans, including Free.** It covers the root domain and first-level subdomains. Source: [Universal SSL](https://developers.cloudflare.com/ssl/edge-certificates/universal-ssl/).
- **Workers Custom Domains auto-generate a certificate**, with no Advanced Certificate Manager subscription required. Source: [Workers custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/).
- **CAA records:** if the domain has CAA records, they must allow Cloudflare's certificate authorities. Source: [Pages custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/).

---

## 5. Prices (INR)

| Item | Price (list) | +18% GST | Source / status |
|---|---|---|---|
| Hostinger India **Premium** web hosting | Intro ₹139/mo (48-mo, ₹6,672 upfront). **Renews ₹449/mo** | Intro ≈₹7,873. Renewal ≈₹6,358/yr | [Hostinger](https://www.hostinger.com/in/web-hosting). GST excluded per [Hostinger legal page](https://www.hostinger.com/in/legal/list-of-countries) (search snippet) |
| Hostinger India **VPS KVM 1** | Intro ₹599/mo (24-mo, ₹14,376 upfront). **Renews ₹999/mo** | Intro ≈₹16,964. Renewal ≈₹14,146/yr | [Hostinger VPS](https://www.hostinger.com/in/vps-hosting) |
| **Google Workspace Business Starter** (India) | **₹270/user/mo** with annual commitment ("Save 16%"). The flexible monthly price wasn't shown | ≈₹319/user/mo, ≈₹3,823/user/yr | [Google Workspace India pricing](https://workspace.google.com/intl/en_in/pricing.html): "does not include tax". Flexible price **[UNCONFIRMED]** (third parties give ₹270–325) |
| **.co.in renewal at GoDaddy India** | ₹699/yr ([Zoutons, Nov 2026](https://zoutons.com/news/godaddy-domain-pricing-2026-renewal-explained)). Other third-party sites say ₹749 or ₹1,099 | ≈₹825–1,297/yr | **[UNCONFIRMED]**: GoDaddy's site blocked automated fetches (403). GoDaddy says discounted domains renew at the "then-current renewal list price". Other registrars list ₹525–616 ex-GST ([DomainIndia](https://www.domainindia.com/login/announcements/52), [OVHcloud](https://www.ovhcloud.com/en-in/domains/tld/coin/)) |

**Notes**
- Check the GoDaddy renewal price in the client's GoDaddy account under Domains, then Renew. That number is authoritative.
- **(opinion)** Moving the .co.in to a cheaper registrar is optional. It is unrelated to hosting, because Cloudflare only needs the nameservers.

---

## 6. Contact-form handling for a static site (free tiers)

| Option | Free limit | Notes | Source |
|---|---|---|---|
| **Web3Forms** | **250 submissions/mo**, unlimited forms and domains | Webhooks, file uploads and API are paid. No backend needed; the access key goes in the HTML | Official [pricing page](https://web3forms.com/pricing) (search snippet; the page itself returned 403), [splitforms review](https://splitforms.com/web3forms-pricing). Paid price varies by source **[UNCONFIRMED]** |
| **Formspree** | **50 submissions/mo**, unlimited forms, basic spam filter, no file uploads, 30-day dashboard view | Personal plan $10/mo annual | [formspree.io/plans](https://formspree.io/plans) |
| **Cloudflare Worker + Email Service** | Workers Free: sending is **free, but only to verified destination addresses**. Inbound routing is unlimited | Fits a contact form that emails the office inbox. Sending to arbitrary addresses (e.g. an auto-reply to the visitor) needs Workers Paid ($5/mo base) **[$5 not re-verified here]**, which includes 3,000 emails/mo | [Email Service pricing](https://developers.cloudflare.com/email-service/platform/pricing/), [send email from Workers](https://developers.cloudflare.com/email-routing/email-workers/send-email-workers/) |
| **n8n webhook** | **No free cloud plan.** Trial is 1,000 executions. Starter €20/mo annual (2,500 executions) | Self-hosted Community edition needs a server (e.g. VPS, about ₹1k/mo), so it is not ₹0 | [n8n pricing](https://n8n.io/pricing/) |

**Recommendation (opinion)**
- **Web3Forms** is the fastest to set up. Its free limit is far more than a B2B pile-testing firm will receive.
- A **Cloudflare Worker + Email Service** sending to the client's verified inbox removes the third party entirely and stays ₹0. It is more code for you.
- Add spam protection: Cloudflare Turnstile, or Web3Forms' hCaptcha. Turnstile's free terms weren't researched here **[UNCONFIRMED]**.

---

## Implementation checklist (opinion)
1. Port the demo from Astro 5.18.2 to **Astro 7.x**:
   - Node 22.12+.
   - `src/content.config.ts` with `glob()` loaders.
   - `import.meta.glob`.
   - `<ClientRouter />`.
   - Fix markup the strict compiler rejects.
   - Check `compressHTML` whitespace.
2. Upgrade Sveltia to **5.x** and fix any removed options.
3. Create the GitHub repo, Cloudflare account and Google login under **client-owned emails** from day 1. That way handover is a password change, not a migration.
4. Deploy as a **Worker with static assets** via Workers Builds, with the GitHub repo connected.
5. Move the domain's nameservers to Cloudflare, recreating the MX/SPF/DKIM records first. Attach a Custom Domain; the SSL certificate is automatic.
6. Set up editor auth:
   - Start with **Sveltia CMS Additions**: username/password, roles, entry locks.
   - Fall back to free GitHub accounts plus GitHub App sign-in.
   - Pages CMS stays in reserve as an email-OTP alternative that needs no code changes beyond a `.pages.yml`.
7. Build the form with Web3Forms, or a Worker + Email Service, plus Turnstile.

---

## Sources

**Astro**
- https://github.com/withastro/astro/releases — astro@7.4.13 (18 Nov) is the latest stable release.
- https://astro.build/blog/ — Astro 7.0 on 22 Jun 2026; 7.1–7.4 dates.
- https://astro.build/blog/astro-7/ — Astro 7 features and breaking changes.
- https://docs.astro.build/en/guides/upgrade-to/v7/ — v6→v7 breaking changes.
- https://astro.build/blog/astro-6/ — Astro 6 on 10 Mar 2026; features; Node 22.
- https://docs.astro.build/en/guides/upgrade-to/v6/ — v5→v6 breaking changes.
- https://netlify.com/changelog/2026-03-10-astro-6/ — Astro 6 release date.
- https://docs.astro.build/en/upgrade-astro/ — support policy covers one previous major; v5 is unsupported.
- https://astro.build/blog/whats-new-august-2026/ — Matthew Phillips becomes Project Steward.
- https://www.cloudflare.com/press/press-releases/2026/cloudflare-acquires-astro-to-accelerate-the-future-of-high-performance-web-development/ — Cloudflare acquires Astro, 16 Jan 2026.
- https://heise.de/-11145912 — Astro stays MIT-licensed.
- https://thenewstack.io/cloudflare-acquires-team-behind-open-source-framework-astro/ — staff joined Cloudflare.

**Sveltia CMS**
- https://github.com/sveltia/sveltia-cms/releases — v5.0.6 is the latest; v5.0.0 on 26 Nov.
- https://github.com/sveltia/sveltia-cms/releases/tag/v5.0.0 — out of beta; removed options.
- https://github.com/sveltia/sveltia-cms/releases/tag/v0.271.0 — Additions introduced, 23 Nov.
- https://github.com/sveltia/sveltia-cms — repo statistics.
- https://sveltiacms.app/en/docs/faq — single maintainer; funding; why 5.0; editors without GitHub.
- https://sveltiacms.app/en/docs/roadmap — roadmap and non-goals.
- https://sveltiacms.app/en/docs/backends — supported backends and auth methods.
- https://sveltiacms.app/en/docs/additions — Additions features, limits and cost.
- https://github.com/sveltia/sveltia-cms-additions — repo maturity.
- https://github.com/sveltia/sveltia-cms-auth — authenticator README (GitHub-only; recommends Additions).
- https://raw.githubusercontent.com/sveltia/sveltia-cms-auth/main/README.md — same README, raw.

**Other CMS options**
- https://docs.github.com/en/get-started/learning-about-github/githubs-plans — unlimited collaborators on GitHub Free.
- https://github.com/decaporg/decap-cms/releases — Decap 3.18.0.
- https://decapcms.org/docs/intro/ — Decap backends.
- https://decapcms.org/blog/ — Decap Turbo GA; editors sign in without a Git account.
- https://decapcms.org/turbo/ — Turbo pricing.
- https://decapbridge.com/ — DecapBridge free tier and login methods.
- https://netlify.com/changelog/deprecation-netlify-identity — Identity deprecation.
- https://answers.netlify.com/t/netlify-identity-is-staying-feb-2026-reversal-what-changed-whos-affected-and-how-to-proceed/162733 — reported reversal (forum).
- https://tina.io/pricing — TinaCloud plans.
- https://tina.io/docs/tinacloud/dashboard/registration — TinaCloud registration options.
- https://github.com/tinacms/tinacms/releases — Tina release activity.
- https://keystatic.com/docs/cloud — Keystatic Cloud free for 3 users, no GitHub needed.
- https://keystatic.com/docs/installation-astro — needs an adapter.
- https://github.com/Thinkmill/keystatic/releases — no tagged releases.
- https://github.com/Thinkmill/keystatic/commits/main — commits through Nov 2026.
- https://jmduke.com/posts/unshipping-keystatic/ — "low momentum" critique.
- https://pagescms.org/docs/ — hosted vs self-hosted.
- https://pagescms.org/docs/configuration/collaborators/ — email-invited collaborators.
- https://pagescms.org/pricing — Free vs Pro.
- https://github.com/pagescms/pagescms/releases — OTP invite sign-in.
- https://cloudcannon.com/pricing/ — $49/mo; no free plan.
- https://github.com/StaticJsCMS — archived.
- https://opencollective.com/staticjscms — archived.
- https://www.sanity.io/pricing — Sanity free-tier limits.
- https://www.storyblok.com/pricing — Storyblok free-tier limits.

**Cloudflare**
- https://developers.cloudflare.com/pages/platform/limits/ — Pages limits.
- https://developers.cloudflare.com/pages/ — "start with Cloudflare Workers".
- https://docs.astro.build/en/guides/deploy/cloudflare/ — Workers recommended; static config.
- https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/ — compatibility matrix and domain requirements.
- https://blog.cloudflare.com/pages-and-workers-are-converging-into-one-experience/ — existing projects keep working.
- https://developers.cloudflare.com/workers/platform/limits/ — Workers Free limits.
- https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/ — static assets free and unlimited.
- https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/ — 3,000 build minutes.
- https://developers.cloudflare.com/workers/ci-cd/builds/deploy-hooks — deploy hooks.
- https://developers.cloudflare.com/changelog/2026-04-01-deploy-hooks — deploy hooks announcement.
- https://developers.cloudflare.com/pages/configuration/custom-domains/ — apex needs Cloudflare nameservers; CAA.
- https://developers.cloudflare.com/workers/configuration/routing/custom-domains/ — zone required; automatic certificate.
- https://developers.cloudflare.com/ssl/edge-certificates/universal-ssl/ — free on all plans.
- https://developers.cloudflare.com/email-service/platform/pricing/ — free only to verified addresses.
- https://developers.cloudflare.com/email-routing/email-workers/send-email-workers/ — send restrictions.

**Prices**
- https://www.hostinger.com/in/web-hosting — Premium ₹139 intro / ₹449 renewal.
- https://www.hostinger.com/in/vps-hosting — KVM 1 ₹599 intro / ₹999 renewal.
- https://www.hostinger.com/in/website-builder — Website Builder prices.
- https://www.hostinger.com/in/legal/list-of-countries — "Prices are listed without GST" (search snippet).
- https://zoutons.com/news/hostinger-vs-godaddy-hosting-price-india-2026 — GST added at checkout.
- https://workspace.google.com/intl/en_in/pricing.html — Starter ₹270/user/mo, excluding tax.
- https://zoutons.com/news/godaddy-domain-pricing-2026-renewal-explained — .co.in renewal ₹699 (third party).
- https://www.domainindia.com/login/announcements/52 — .co.in at another registrar (comparison).
- https://www.ovhcloud.com/en-in/domains/tld/coin/ — .co.in at another registrar (comparison).
- https://www.framer.com/pricing — Framer plans.
- https://webflow.com/blog/simplified-plans-and-updated-pricing-2026 — May 2026 pricing change (title only; fetch failed).
- https://www.memberstack.com/blog/new-webflow-pricing-in-2026-what-every-plan-costs-and-how-to-choose — Webflow plans and seats.
- https://www.grabon.in/indulge/hosting/wix-vs-wordpress-website-builder-comparison/ — Wix India prices (unconfirmed).
- https://hostadvice.com/hosting-company/wix-com-coupons/wix-coupon-code-india/ — Wix may bill in USD.
- https://hdfcsky.com/news/rupee-rises-24-paise-to-93-27-against-us-dollar-in-early-trade-november-18-2026 — exchange rate.
- https://marketxls.com/indicators/usd-to-inr-exchange-rate — exchange rate.

**Forms**
- https://web3forms.com/pricing — 250/mo free (search snippet).
- https://splitforms.com/web3forms-pricing — third-party confirmation of the free limit.
- https://formspree.io/plans — 50/mo free.
- https://n8n.io/pricing/ — no free cloud plan; Starter €20/mo.

**Could not fetch (blocked or 403):** npmjs.com, GoDaddy India (.co.in page), web3forms.com/pricing (relied on search snippet), Webflow pricing/help pages, wix.com/plans, hostadvice.com.
