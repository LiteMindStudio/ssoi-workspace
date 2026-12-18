# CLAUDE.md — SSOI website pitch (session quick-start)

@AGENTS.md

**Private to Amit. Never put it in `ssoi-website`, never send it to the client.** It lives in the private workspace repo (D93) above the website repo, so it loads there too.

## The project in brief
- **Me:** Amit, solo developer, brand **LiteMind Studio** (litemindstudio.com), Kolkata, no GST registration.
- **Client:** AD Structural Solutions (OPC) Pvt Ltd, formerly Structural Solutions of India (SSOI), Kolkata, pile and foundation testing. Owner **Dipankar Modak**. Lead came through Amit's friend who works there. Cost-sensitive.
- **Goal:** finish and launch the site for the plan they chose, get the advance and full payment, upsell automation later.
- **Site:** www.ssoi.co.in is live from `ssoi-website/` branch `main`. **References:** sarathygeotech.com (favourite), shyamgeopile.com, geodynamics.net.
- **Stack:** Astro 7 static site + Sveltia CMS 5 admin page, hosted free on Cloudflare (Workers static assets).
- **Deal:** client chose Complete ₹19,999 on 15 Dec 2026; verbal, no agreement (D83). Payment status: `docs/PROGRESS.md`.
- **Status and next steps:** `docs/PROGRESS.md` § Start here.

## Start of every session (token-efficient)
1. Read `docs/PROGRESS.md` **whole** (small on purpose).
2. Read **only** what the task needs, from the table below. Don't read `research/`, `handoff/`, `docs/decisions.md` or `docs/log/` whole: grep them.
3. Website task: skill `site-change`, then `docs/website.md`, then only the files it names.

**When Amit asks for status or what's pending, answer from `docs/PROGRESS.md` § Start here.**

## Where to look

| I need… | Read |
|---|---|
| Status, pending work, open questions | `docs/PROGRESS.md` ← **always, whole** |
| Rules for any work here | `AGENTS.md` (loaded with this file) |
| Facts about the client (contacts, services, what's confirmed) | `docs/client.md` |
| Prices, terms, negotiation (🔒 private), AMC, upsells, handover, sales approach | `docs/commercial.md` (proposal / pricing work only) |
| Steps for any site change (branch, verify, preview vs live, docs) | `.claude/skills/site-change/SKILL.md` |
| Website code map, design tokens, how to verify | `docs/website.md` (website work only) |
| What broke before and the rule that stops it | `docs/lessons.md` ← grep for the area |
| Amit's commands and content wiring for the site | `ssoi-website/README.md` |
| Preview links, branches, live vs preview deploy (🔒 private) | `docs/howto.md` |
| Why something was decided; claims we must not use | `docs/decisions.md` ← **grep only** (`D<n>` or keyword) |
| What happened when | `docs/log/<YYYY-MM>.md` ← **grep only** |
| Research (audits, references, stack, costs) | `research/00-research-summary.md` first; the detailed reports only for that topic |
| Deck and agreement | `proposal/deck-text-v14.md` (text), `proposal/CHANGES-v14.md`; rebuild with `proposal/build-v14.js` / `agreement.py` |
| The claude.ai project (28–29 Nov) | `handoff/` ← archive, read-only, grep only; its site audit is invalid |

**Don't open unless the task needs it:** `handoff/`, `research/client-assets/`, `research/ssoi-audit-screens/`, `proposal/node_modules/`, `ssoi-website/node_modules/`, `ssoi-website/dist/`, `package-lock.json` files, PPTX/PDF/DOCX binaries.

## Folder
```
ssoi/                      private repo LiteMindStudio/ssoi-workspace (D93; ignores ssoi-website/, ssoi-old/)
  CLAUDE.md  AGENTS.md     start-up files (private)
  docs/                    PROGRESS, client, commercial, website, lessons, decisions, log/, check-docs.mjs
  research/                verified audits and reports (29–30 Nov 2026)
  proposal/                deck v14 ("Revised") and older decks, agreement (PPTX/PDF/DOCX), their build scripts
  ssoi-website/            the website repo (private LiteMindStudio/ssoi-website; client gets a fresh copy at full payment, D53)
  ssoi-old/                old Laravel site (.env, database dump): not in git, never on GitHub
  handoff/                 claude.ai export, archive
  .claude/                 settings.json (no AI attribution), launch.json (preview "ssoi-dev"), skills/site-change, hooks/check-docs.sh
```
