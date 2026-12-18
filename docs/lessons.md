# Lessons: what broke and the rule that stops it

**Grep this file for the area before you change it** (`grep -n -i "css\|admin" docs/lessons.md`). Add one short entry when something breaks that a rule would have stopped: what happened, the rule. The full story stays in its `docs/log/` entry (date given).

## Website code
- **Hover lift silently cancelled** (log 17 Dec, 19p): `[data-reveal].is-visible { transform: none }` beat `.svc:hover { transform }`, so cards never lifted. Rule: on revealed elements, move on hover with `translate` (or `scale`), never `transform`; check the computed value while hovered.
- **Loader image loaded late** (log 16 Dec, 19k): the loader's logo was a separate file, so on slow connections text showed first and the logo popped in. Rule: anything the loader shows lives in the HTML itself (inline SVG or data URL).
- **Blank screenshots in the hidden pane** (log 17 Dec, 19n): the loader and reveal transitions never finish while the browser pane is hidden, so screenshots look empty. Rule: before a screenshot, hide `.loader` and add `*{transition:none!important;animation:none!important}` inline.
- **Scripted CSS edits** (log Dec, recolour): a script dropped closing brackets on `rgb()` inside gradients. Rule: after any scripted CSS change, count brackets per line and build before looking.
- **Shared class names** (log Dec, `.hero .wrap`): a selector also matched the slide-count wrap, so phone padding leaked into it. Rule: after changing a rule on a common class (`.wrap`, `.btn`), check every place it is used on phone and desktop.
- **Font package differs per branch** (log 18 Dec, 20 (3)): `clean-look` uses IBM Plex, `client-feedback`/`main` use Inter, so after `git switch` the build failed (UnknownFilesystemError on the .woff2) and the dev server broke. Rule: after switching branches, `npm install`, then restart `ssoi-dev`.
- **JS strings from Python** (log Dec): a Python heredoc turned `\\n` into a real newline and broke the build. Rule: edit JS/TS/Astro with the Edit tool, never heredocs or `sed -i`.

## Admin page (Sveltia)
- **Numbers in list summaries** (log Dec): a number field shows 2024 as "2,024" in a list summary. Rule: keep number fields (project `year`) out of `summary` in `public/admin/config.yml`; projects show `{{title}}` only.

## Deploy (Cloudflare)
- **Preview URLs off** (log 16 Dec): `wrangler deploy` failed with code 10013. Rule and fallback: `docs/website.md` § Rules (keep Preview URLs on).

## Preview and checks
- **Hidden Browser pane** (log Dec): animations only advance on screenshots, so captures look half-faded or broken. Rule: show the pane before judging animations; time with `performance` entries.
- **Feedback read too widely** (log 18 Dec, 19t → 19y): "the certificate section is not looking good" meant one card alone on the last row; a full redesign moved the NABL card out and Amit asked why. Rule: fix the exact thing named, write Amit's precise point in the log, and ask before redesigning a whole section.
- **Port 4321 busy** (log Dec): another session's `astro dev` held it, and Astro 7 refuses a second server in the same folder. Rule: use that server for quick looks, `ssoi-built` (4322) for the final check.

## Windows and tools
- **PowerShell variables ignore case** (log Dec, agreement): `$W` overwrote the Word object `$w` and left Word running. Rule: distinct names for COM objects; check no Word/PowerPoint is left running.
- **CRLF from Python** (log Dec): `write_text` turned LF files into CRLF. Rule: `write_bytes` or `open(..., newline="")` (AGENTS §7).
