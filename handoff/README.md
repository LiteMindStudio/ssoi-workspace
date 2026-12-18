# SSOI website revamp: handoff to Claude Code

Everything from the claude.ai project "SSI" (28–29 Nov 2026) in one folder: context, decisions, research, proposal, agreement, demo code and screenshots. Use it to carry on in Claude Code on the laptop and re-verify everything.

## How to set it up on the laptop

1. Download `handoff.zip` from the project files and unzip it into `D:\Dev\Personal\LiteMind_Studio\SSOI\` (so you get `SSOI\CLAUDE.md`, `SSOI\docs\`, `SSOI\code\ssoi-demo\` and so on).
2. Keep `CLAUDE.md` in the `SSOI` folder, outside the website repo. Claude Code reads it from parent folders too, so it works inside `code\ssoi-demo` without ever going into git.
3. Open a terminal in the `SSOI` folder and run `claude --chrome` (Chrome open, Claude extension signed in to the same account).
4. First prompt idea: "Read CLAUDE.md and docs/03-open-items.md, then start with item 1: audit ssoi.co.in in Chrome, read only."
5. When you make the website repo, add the lines from `gitignore-additions.txt` to its `.gitignore` before the first commit.

## What's inside

| Path | What it is |
|---|---|
| `CLAUDE.md` | Main context: client, goal, stack, accounts, pricing (incl. the **private** target and floor), terms, writing rules. Never commit or share it. |
| `docs/01-decisions-log.md` | 38 decisions with date and reason |
| `docs/02-findings-research.md` | What was checked and how far each finding can be trusted |
| `docs/03-open-items.md` | **Start here.** What to re-verify and what's pending |
| `docs/04-demo-notes.md` | How the demo is built and what is placeholder |
| `docs/05-proposal-deck-text.md` | Plain text of all 16 deck slides, for checking |
| `research/site-audit-UNVERIFIED.md` | Old ssoi.co.in audit. **Invalid**, kept only as a checklist |
| `research/pagespeed-screenshots/` | Amit's PageSpeed runs, 29 Nov (ssoi.co.in and litemindstudio.com) |
| `research/stack-test-screenshots/` | Screenshots from the local Astro + Sveltia test |
| `proposal/` | Deck (PPTX + PDF, v9), agreement (DOCX + PDF), `build.js` and `agreement.py` to rebuild them, LiteMind logos |
| `code/ssoi-demo/` | Homepage demo (Astro + Sveltia, Cloudflare Pages ready). Has its own README |
| `code/astro-sveltia-test/` | Older small test site. Mentions Netlify; outdated, reference only |
| `screenshots/` | Demo screenshots, desktop and mobile |
| `gitignore-additions.txt` | Lines to add to the website repo's `.gitignore` |

## Status in one line

Proposal, agreement and demo are ready; nothing has gone to the client yet. The ssoi.co.in audit (and the deck's slide 2 built from it) must be redone in Chrome before anything is sent.

Not included: the earlier strategy doc (superseded, link in `docs/02-findings-research.md`) and node_modules (run `npm install`).
