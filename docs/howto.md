# Amit's how-to: preview links, branches, deploy (🔒 private)

> Private (D84): lives in the workspace, **not** in `ssoi-website/`, so it never goes to the client. The repo's README keeps only what the client needs.
> Run every command in `E:\Personal\LiteMindStudio\ssoi\ssoi-website`.

## Live vs preview: how Cloudflare does it

- The Worker `ssoi-website` keeps a list of **versions** (saved copies of the built site). A separate **deployment** says which version the real addresses serve (ssoi.co.in, www, `ssoi-website.litemindstudio.workers.dev`).
- `npx wrangler deploy` = upload a new version **and** make it the active deployment → live at once.
- `npx wrangler versions upload` = upload only. The live site keeps its version. Every version still gets its own address `https://<first 8 of version id>-ssoi-website.litemindstudio.workers.dev`.
- `--preview-alias <name>` (e.g. `bpc-style`) is just a name given in the command, not a separate Worker or a dashboard setting. Cloudflare attaches it to that version, giving the easier link `https://<name>-ssoi-website.litemindstudio.workers.dev`. Uploading again with the same name moves the link to the newer version.
- Needs **Preview URLs** switched on (Worker → Domains). With it off, both preview links stop working, and `wrangler deploy` failed with code 10013 (16 Dec).
- Dashboard → Deployments shows each upload as a row (the `--message` text, e.g. "bpc-style home page preview"). **Don't "Deploy" a preview row from its ⋯ menu**: it goes live at once. Merge the branch and deploy instead (below).

Commands:

- Put a change live: `npm run build`, then `npx wrangler deploy`.
- Preview without going live: `npm run build`, then `npx wrangler versions upload --preview-alias <name> --message "what it is"`.
- First time on a new laptop: `npx wrangler login`.

## A new look on its own branch

`git branch` shows which branch you are on (marked `*`); the local preview (localhost:4321) shows that one. Commit or undo edits before switching. Example branch: `bpc-style`.

| I want to… | Commands |
|---|---|
| Start a new look | `git switch -c bpc-style` |
| Change the new look and refresh its preview link | `git switch bpc-style`, edit, `npm run build`, `npx wrangler versions upload --preview-alias bpc-style`, `git add -A`, `git commit -m "What changed"` |
| Fix the live site meanwhile | `git switch main`, edit, `npm run build`, `npx wrangler deploy`, `git add -A`, `git commit -m "What changed"`, then `git switch bpc-style` |
| Make the new look live (approved) | `git switch main`, `git merge bpc-style`, `npm run build`, `npx wrangler deploy`, then `git branch -d bpc-style` |
| Drop the new look | `git switch main`, `git branch -D bpc-style` (the live site was never touched) |

## Links we share with the client (D91)

The preview name is in the address, so it should read well to them; the branch name can stay technical.

- `next` → https://next-ssoi-website.litemindstudio.workers.dev : the next version, as it would go live. Reuse it every round (same bookmark).
- `next-samples` → https://next-samples-ssoi-website.litemindstudio.workers.dev : the same with sample items shown. Build it with `showSampleTags` set to `true` in `src/data/site.json`, upload, then set it back to `false` by hand (not `git checkout`, which also throws away other unsaved edits in that file; never commit `true`).
- Old names (`client-feedback`, `client-feedback-samples`) still open older copies: don't share them.
- Amit's own check before a round goes to `next` (D97): `clean-look` → https://clean-look-ssoi-website.litemindstudio.workers.dev and `clean-look-samples` → https://clean-look-samples-ssoi-website.litemindstudio.workers.dev (branch `clean-look`). Since 18 Dec the client chooses between this look and `next`, so these may be shared too. After switching between the two branches run `npm install` (different fonts).
- `mixed-look` → https://mixed-look-ssoi-website.litemindstudio.workers.dev (branch `mixed-look`, D99): Amit's own check. Since 19 Dec `next` / `next-samples` are built from `mixed-look` (not `client-feedback`). Same fonts as `clean-look`.
- `amit-review` → https://amit-review-ssoi-website.litemindstudio.workers.dev : Amit's private check of new work before the friend sees it (19 Dec: `mixed-look` `35c6547`, friend's test list). Only after Amit's OK, upload the same build as `next`.

## GitHub backup (D93)

Two private repos on the LiteMindStudio account (SSH alias `github.com-personal`, like your other projects):

| Folder | Repo | Push it |
|---|---|---|
| `ssoi\` (docs, rules, proposal) | `LiteMindStudio/ssoi-workspace` | in `ssoi\`: `git push` |
| `ssoi\ssoi-website\` | `LiteMindStudio/ssoi-website` | in `ssoi-website\`: `git push --all` (every branch) |

The SSH key has a password, so **you push and pull yourself** in your own terminal; Claude commits and gives you the commands. First push: `git push -u origin main` in each folder, then `git push origin --all` in `ssoi-website\` (main first so GitHub makes it the default branch).

Pushing never changes the live site; only `wrangler deploy` does. Don't connect Cloudflare's "deploy from GitHub" (D87).

New laptop: `git clone git@github.com-personal:LiteMindStudio/ssoi-workspace.git ssoi`, then inside `ssoi\`: `git clone git@github.com-personal:LiteMindStudio/ssoi-website.git`, then `npm install` in `ssoi-website\`. In each repo set `git config user.name "LiteMind Studio"` and `git config user.email litemindstudio@gmail.com` (the global identity is not yours). `ssoi-old\` is not on GitHub: copy it by hand if needed.

If `git merge` stops with a "conflict" (same lines changed on both branches): `git merge --abort` puts everything back; then ask Claude to do the merge.
