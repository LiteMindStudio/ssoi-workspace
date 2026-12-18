# SSOI test site: Astro + Sveltia CMS

A tiny test site to try the stack before using it for the real ssoi.co.in revamp.
It has a home page, a Services collection, a Projects collection and a CMS at `/admin`.

## How the pieces fit (2-minute version)

| Piece | What it is | Python/Excel analogy |
|---|---|---|
| **Astro** | Builds the site. Reads content files + templates, outputs plain HTML/CSS into `dist/`. | Like a Jinja/Django template rendered once into static files. |
| `.astro` files | HTML template with a `---` block at the top. The `---` block runs at build time. | The `---` block is your "view" code; below it is the template. |
| `src/content/` | Markdown files, one per service/project. The YAML at the top (front-matter) holds fields. | Each file is a row; front-matter fields are columns. |
| `src/content.config.ts` | Declares the fields and types of each collection. Build fails if a field is wrong. | Like a Django model / data validation. |
| `src/pages/` | Every file becomes a URL. `[id].astro` makes one page per entry. | URL routes. |
| **Sveltia CMS** (`public/admin/`) | A web form editor. On Save it commits the Markdown/JSON file to GitHub. | A friendly form in front of the data sheet. |
| **Netlify** | Sees the new commit, runs `npm run build`, publishes `dist/`. ~1 min. | Scheduled job that refreshes the report. |

Flow: client edits in `/admin` → Sveltia commits to GitHub → Netlify rebuilds → live in ~1 minute. No database, no server.

```
src/
  content/services/*.md   <- edited from CMS "Services"
  content/projects/*.md   <- edited from CMS "Projects"
  data/site.json          <- edited from CMS "Site settings" (hero, counters, phone)
  layouts/Base.astro      <- header, footer, CSS
  pages/                  <- index, services, projects
public/
  admin/index.html        <- loads Sveltia CMS
  admin/config.yml        <- tells the CMS which files/fields to edit
  uploads/                <- images uploaded from the CMS
```

## Step 1: Run it on your computer

Needs Node 20+ (`node -v`).

```bash
npm install
npm run dev
```
Open http://localhost:4321. Edit any file in `src/content/` and the page refreshes instantly.

## Step 2: Try the CMS locally (no GitHub, no login)

With `npm run dev` running, open **http://localhost:4321/admin/** in **Chrome or Edge** (Firefox/Safari don't support this mode).
Click **"Work with Local Repository"** and pick this project folder. Edit a service, save, and the `.md` file on disk changes. The dev site updates.

This is the quickest way to judge whether the CMS feels right for the client.

## Step 3: Push to GitHub

1. Create an empty repo on GitHub, e.g. `ssoi-astro-sveltia-test` (private is fine).
2. In `public/admin/config.yml`, set `repo: YOUR-GITHUB-USERNAME/ssoi-astro-sveltia-test`.
3. Push:
```bash
git init && git add . && git commit -m "Astro + Sveltia test"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/ssoi-astro-sveltia-test.git
git push -u origin main
```

## Step 4: Deploy free on Netlify

1. app.netlify.com → **Add new site → Import an existing project → GitHub** → pick the repo.
2. Build settings are read from `netlify.toml` (build `npm run build`, publish `dist`). Click **Deploy**.
3. You get `https://something.netlify.app`. Every push to `main` redeploys automatically.

## Step 5: Log into /admin on the live site

Sveltia needs to talk to GitHub as *someone*. Three ways, simplest first:

### Option A: Personal access token (for you, 2 minutes)
1. GitHub → Settings → Developer settings → **Fine-grained tokens** → Generate.
2. Repository access: only this repo. Permissions: **Contents: Read and write**.
3. Open `https://your-site.netlify.app/admin/` → **Sign In with Token** → paste.

Good for testing. Not for the client (tokens confuse non-technical people).

### Option B: "Sign In with GitHub" via Netlify's OAuth (for the client, free)
No change to `config.yml` is needed.
1. GitHub → Settings → Developer settings → **OAuth Apps → New OAuth App**
   - Homepage URL: your Netlify site URL
   - Authorization callback URL: `https://api.netlify.com/auth/done`
2. Copy the Client ID, generate a Client Secret.
3. Netlify → your site → **Site configuration → Access & security → OAuth → Install provider** → GitHub → paste ID + secret.
4. `/admin` → **Sign In with GitHub**.

### Option C: Cloudflare Worker (if the site is hosted on Cloudflare Pages)
Deploy Sveltia's free auth worker (github.com/sveltia/sveltia-cms-auth), create a GitHub OAuth app with callback `https://<worker-url>/callback`, set `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` and `ALLOWED_DOMAINS` in the worker, then uncomment `base_url:` in `config.yml`.

## Gotchas

- **Client needs a free GitHub account added as a collaborator** on the repo (repo → Settings → Collaborators). Without write access, login works but saving fails.
- **Netlify Identity / Git Gateway is not supported by Sveltia.** Old Decap/Netlify CMS tutorials use it; ignore those steps.
- **Each Save = one commit = one rebuild.** Netlify's free plan is now credit-based and each production deploy uses credits, so a client who saves 50 small edits a month can hit the free limit. Check current limits in your Netlify billing page. Cloudflare Pages free allows 500 builds/month, so for the real client site, **Cloudflare Pages + Option C** is the safer ₹0 setup. Netlify is fine for this test.
- **Forms:** no backend here. Use Netlify Forms (add `data-netlify="true"` to a form) or post to your n8n webhook.
- **Version pinning:** `admin/index.html` loads the latest Sveltia. For the client site, pin a version (e.g. `@sveltia/cms@0.x.y`) so an update can't surprise you.
- **Field names must match** between `config.yml` and `src/content.config.ts`. If you add a field in one, add it in the other, or the build fails (that's a feature: bad content never goes live).
- **Images** uploaded from the CMS go to `public/uploads/` and are referenced as `/uploads/name.jpg`. Ask the client to upload compressed images (under ~300 KB).

## What to test (checklist)

- [ ] Local CMS: edit a service, see it change at localhost
- [ ] Add a new project with a photo from `/admin` (local or live)
- [ ] Change hero text and a counter in **Site settings**
- [ ] Live: save in `/admin`, time how long until netlify.app shows it
- [ ] Option B login works in an incognito window with a second GitHub account
