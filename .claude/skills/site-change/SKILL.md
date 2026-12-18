---
name: site-change
description: Steps for any change to the SSOI website (ssoi-website/) now that it is live on www.ssoi.co.in - branch check, edit, build, verify, preview link or live deploy, commit, docs. Use before editing anything in ssoi-website/, and before any wrangler command.
---
# Site change: from edit to live

The site is **live** (www.ssoi.co.in). A wrong deploy is seen by the client at once, so go step by step and claim only what you actually checked.

## 1. Before editing
- `git -C ssoi-website status -sb` and `git -C ssoi-website branch`: know the branch. `main` = what is live; other branches (`bpc-style`, …) = a new look not yet live (`docs/PROGRESS.md` says which). No uncommitted edits left over from another session: if there are, ask Amit before touching them.
- Read `docs/website.md` (code map, rules) and grep `docs/lessons.md` for the area (`grep -n -i "css\|admin\|deploy" docs/lessons.md`).
- One change at a time; keep it small. Don't refactor unrelated code. Client facts only from ✅ items in `docs/client.md`.

## 2. Verification ladder (say which level you reached)
| Level | What | When |
|---|---|---|
| 1 | `npm run build` ends with "Complete!", no errors | every change |
| 2 | Local preview `ssoi-dev`: desktop 1440 + `preset: mobile`, no horizontal scroll, no console errors; reset the viewport | anything visible (`docs/website.md` § Verify) |
| 3 | Preview link: `npx wrangler versions upload --preview-alias <name> --message "…"`, then open it | a new look, or anything Amit wants to see before it is live |
| 4 | Live: `npx wrangler deploy`, then curl / open www.ssoi.co.in and check the change and `noindex` | **only when Amit asks in this session** |

Level 4 for anything except `main` is wrong: merge first (`docs/howto.md`). Lighthouse only when layout, images or fonts change.

## 3. After
- Commit only when Amit asks (AGENTS §5: push only when he asks, no AI lines, plain message).
- Docs in the same session (AGENTS §6): overwrite PROGRESS § Start here; one log entry at the top of `docs/log/<YYYY-MM>.md`; a decision → `docs/decisions.md`; a new code rule → `docs/website.md`; a changed command or workflow → `docs/howto.md`.
- Something broke that a rule would have stopped (on the live site, in the build, or cost a retry): one short entry in `docs/lessons.md`.
- `node docs/check-docs.mjs` must pass.

## Log entry format
```
### 2026-12-16 (session 19e) — Short title
- What changed and why (Amit: "his words" if he asked), with `file/paths`.
- Verified: level reached and how (build clean, desktop + phone, test link, live curl).
- Learned: only what isn't obvious from the code.
```
