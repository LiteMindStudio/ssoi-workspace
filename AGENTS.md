# AGENTS.md — SSOI website pitch

Rules for any AI agent working in `ssoi/`. Read `CLAUDE.md` (where to look) and `docs/PROGRESS.md` first.

## 1. Non-negotiables
- **Never invent client facts**: numbers, years, clients, certificates, projects, testimonials, team. Use only ✅ items in `docs/client.md`. Anything else is tagged "Sample" / "Scan to be added" on the demo and kept out of the deck. Grep `docs/decisions.md` § Claims we must not use before writing copy.
- **Verify, don't trust:** check claims about ssoi.co.in, the reference sites, prices or versions against the live source (built-in browser, curl, npm, official page) with a date. Every cost in client documents needs a checked source and date; mark sales choices as such.
- **🔒 Private pricing** (`docs/commercial.md` § Private negotiation plan) never goes into any client document, email, commit, demo or the website repo.
- **Kind about their old site:** a friend of Amit works there. When it comes up (before/after, research notes, later pitches), be factual, never mocking.
- **Read-only folders:** `handoff/` (archive) and `E:\Personal\LiteMindStudio\litemind-site` (logos in `branding/`, `design-assets/brand/`; copies in `proposal/brand/`).
- **Client data stays here**, not in `litemind-business` (that repo uses client codes only).
- **Blocked on Amit?** Do every part that isn't blocked, then ask one specific question (options and your pick).

## 2. Writing rules (deck, emails, WhatsApp, site copy)
- Plain, simple **Indian English**, human-sounding. No jargon in client docs: say "admin page", "Google search", "test link" (not CMS, SEO, staging). Don't name Astro/Sveltia unless asked directly.
- First person **"I"** (Amit works alone). No mention of LiteMind's games or apps. Never name Amit's employer.
- Branding on Amit's documents: navy #12294D (D68; the site itself is charcoal since D71; logo PNGs keep their own navy), orange #EE6C2A, rust #B64A14. Contact: "WhatsApp +91-9205142770" (label WhatsApp, not Phone), amit@litemindstudio.com, litemindstudio.com.
- Site copy for SSOI: calm, practical, sentence case; no "world-class", "cutting-edge", "seamless".

## 3. Proposal files
- **Always update PPTX and PDF together** (Amit edits the PPTX himself). Rebuild: `node proposal/build-v14.js`, then export PDF with PowerPoint COM; agreement: `python proposal/agreement.py`, PDF with Word COM. Render-check changed slides as PNG before finishing.
- Update `proposal/deck-text-v14.md` and `CHANGES-v14.md` (or start v15 files) with every change.

## 4. Website repo (`ssoi-website/`)
- Amit is new to Node and dislikes npm noise: keep commands few, explain them in plain words. Never `npm audit fix --force`. If install scripts are blocked: `npm approve-scripts esbuild sharp` then `npm rebuild esbuild sharp`.
- **The site is live (www.ssoi.co.in): every change follows the skill `site-change`** (`.claude/skills/site-change/SKILL.md`): check the branch first (`main` = live), build clean, desktop + phone (`docs/website.md` § Verify), reset the viewport. **`npx wrangler deploy` only when Amit asks in that session** (D87); otherwise a preview link. Claim only the level you checked.
- Small changes, one at a time; don't refactor unrelated code. Grep `docs/lessons.md` for the area first.
- Noindex until launch. Once indexed, don't rename or remove a page's address without a redirect. The repo is handed to the client after full payment: nothing private in it (`.gitignore` covers `CLAUDE.md`, `AGENTS.md`, `.claude/`; `node docs/check-docs.mjs` checks).

## 5. Git
- Two private repos (D93): `ssoi/` = `LiteMindStudio/ssoi-workspace` (docs, rules, proposal; never shared or handed over) and `ssoi-website/` = `LiteMindStudio/ssoi-website`. Run git in the folder you mean. Branch `main` = live; a new look gets its own branch (`docs/howto.md`). Both commit as "LiteMind Studio <litemindstudio@gmail.com>" (`ssoi/` sets it in its own config; `ssoi-website/` gets it from `~/.gitconfig-personal`, included for everything under `E:/Personal/`). The global identity is not Amit's own: never change any of these.
- **Commit only when Amit asks. Pushing is Amit's (his SSH key has a password): give him the command for these two repos. No AI co-author or "Generated with" lines** (`.claude/settings.json` turns attribution off; keep messages clean by hand too).

## 6. Docs: one fact, one place, small start-up files
Every session reads `CLAUDE.md`, this file and `PROGRESS.md`, so they stay small:
- **`docs/PROGRESS.md` § Start here:** what is true now and the next steps. **Overwrite**; delete done items; no dated notes. Open questions = only undecided ones.
- **`docs/log/<YYYY-MM>.md`:** one entry at the top per session (or commit): date, what and why, how it was verified, anything learned the hard way. A few bullets. Something broke that a rule would have stopped → also one entry in `docs/lessons.md`.
- **`docs/decisions.md`:** Amit's decisions as a new row with the next `D` number; wrong/unusable claims go in its "Claims we must not use" list.
- Client facts → `docs/client.md`; prices/terms → `docs/commercial.md`; code structure → `docs/website.md`; Amit's how-to (preview links, branches, deploy) → `docs/howto.md` (private, D84; keep it in step when a command or workflow changes); only client-safe notes in `ssoi-website/README.md`. Don't repeat a fact in several files: write it once, point to it.
- **Budgets:** `CLAUDE.md` + `AGENTS.md` under 14 KB together; `PROGRESS.md` under 10 KB, its Start here under 4 KB. When over, move text out; don't raise the limit without Amit's OK. `node docs/check-docs.mjs` checks budgets, skills named here and nothing private in the website repo; a Stop hook (`.claude/hooks/check-docs.sh`) runs it at the end of every turn and sends failures back once.

## 7. Laptop notes (Windows)
- Bash (Git Bash) and PowerShell both work. Long JSON/Markdown files: use the Write tool, not shell heredocs. Files are LF: in Python use `write_bytes` or `open(..., newline="")` (`write_text` writes CRLF on Windows).
- Edit code with the Edit tool, never `sed -i` or heredocs; a script longer than one line goes into a scratchpad file first. Never read a doc over 10 KB whole (grep, or offset/limit); cut long output with `| tail -20`.
- Python 3.15 (`python -I` for scripts reading downloaded files; in Git Bash `python` can hit the Store stub, use `py`); PowerPoint and Word are installed for PDF export; no LibreOffice.
- Built-in browser: several agents can share it if each opens its own tab (`preview_start` with `url`) and passes `tabId` every call. Screenshots land in the session's `tool-results/` folder.
- Preview the site: `preview_start` name `ssoi-dev` (port 4321, defined in `.claude/launch.json`).
