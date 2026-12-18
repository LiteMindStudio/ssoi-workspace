# ssoi.co.in website

Website for AD Structural Solutions (OPC) Private Limited. Built with **Astro** (static pages) and **Sveltia CMS** (content editor at `/admin`), hosted on **Cloudflare Pages**.

No database and no server: the client edits content at `/admin`, the CMS saves it to GitHub, and Cloudflare rebuilds the site in about a minute.

## Run it on your computer

Needs Node 20 or newer (`node -v`).

```bash
npm install
npm approve-scripts esbuild sharp   # only if npm asks to approve install scripts
npm run dev
```

Open http://localhost:4321. Changes to files in `src/` show up instantly.

Other commands:

| Command | What it does |
|---|---|
| `npm run build` | Builds the final site into `dist/` |
| `npm run preview` | Serves `dist/` locally, to check the built site |

## Try the CMS locally

With `npm run dev` running, open **http://localhost:4321/admin/index.html** in Chrome or Edge (on the dev server the short `/admin/` address doesn't work; on the live site it does).
Click **Work with Local Repository** and pick this project folder. Edits save straight to the files on disk.

What can be edited from the CMS:

| CMS menu | File(s) | Controls |
|---|---|---|
| Home page → Banner slides | `src/data/banners.json` | Sliding banner: headline, text, buttons, photo or drawing |
| Home page → Counters, about, process and FAQ | `src/data/home.json` | Counters, "Who we are", 5 steps, FAQ |
| Home page → Certificates and approvals | `src/data/certificates.json` | Strip under the banner |
| Home page → Client logos | `src/data/clients.json` | Scrolling logo strip |
| Services | `src/content/services/*.md` | One page per service, plus the home grid |
| Projects | `src/content/projects/*.md` | Case study pages, plus 3 featured on home |
| Site settings | `src/data/site.json` | Name, logo, phones, WhatsApp, email, address, form, SEO text |

**Placeholders:** anything not yet supplied by the client has a "Sample" tag (counters, projects, clients, certificates). Untick "Show Sample tag" on each item when real content goes in, or switch them all off in Site settings.

**Photos:** uploads go to `src/assets/uploads/`. Astro resizes them and converts them to AVIF/WebP at build time, so large photos are fine. Banner photos should be wide (at least 1920 px). A banner slide without a photo shows the built-in technical drawing.

## Project layout

```
src/
  components/      one file per home page section (HeroSlider, Services, Projects, ...)
  content/         services and projects (Markdown, edited from the CMS)
  data/            home page and site settings (JSON, edited from the CMS)
  layouts/Base.astro   <head>, header, footer
  pages/           URLs: index, services/, projects/
  scripts/site.ts  the only JavaScript (menu, slider, counters, form), about 2 KB
  styles/global.css    colours, fonts, buttons, shared styles
public/
  admin/           Sveltia CMS (index.html + config.yml)
  _headers         Cloudflare caching and security headers
```

## Deploy on Cloudflare Pages (free)

1. Push this folder to a GitHub repo (private is fine):
   ```bash
   git init && git add . && git commit -m "First version"
   git branch -M main
   git remote add origin https://github.com/YOUR-GITHUB-USERNAME/ssoi-website.git
   git push -u origin main
   ```
2. In `public/admin/config.yml`, set `repo: YOUR-GITHUB-USERNAME/ssoi-website`, then commit and push.
3. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git** → pick the repo.
4. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node version comes from the `.node-version` file (22).
5. **Save and Deploy.** You get `https://ssoi-website.pages.dev`. Every push to `main` redeploys automatically.
6. Custom domain: project → **Custom domains → Set up a domain** → `www.ssoi.co.in`. The domain is on GoDaddy, so either add the CNAME record Cloudflare shows you in GoDaddy DNS, or move the domain's nameservers to Cloudflare (recommended, also free).

## CMS login on the live site

Sveltia signs in with GitHub. On Cloudflare Pages it needs a small free helper (a Cloudflare Worker):

1. Deploy https://github.com/sveltia/sveltia-cms-auth to Cloudflare Workers (the repo has a one-click deploy button).
2. GitHub → Settings → Developer settings → **OAuth Apps → New OAuth App**
   - Homepage URL: `https://www.ssoi.co.in`
   - Authorization callback URL: `https://<your-worker>.workers.dev/callback`
3. In the Worker's settings add `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` and `ALLOWED_DOMAINS=www.ssoi.co.in`.
4. In `public/admin/config.yml`, uncomment `base_url:` and set it to the Worker URL.
5. Add the client's GitHub account as a collaborator on the repo (repo → Settings → Collaborators), so their saves are allowed.

For quick testing you can also sign in with a GitHub fine-grained token (Contents: read and write, this repo only).

## Enquiry form

The form sends to the URL in **Site settings → Enquiry form endpoint**. Options:
- An n8n webhook (lead alert on WhatsApp/email), or
- A free form service such as Web3Forms or Formspree.

While the endpoint is empty, the form shows a demo thank-you message and sends nothing.

## Before launch checklist

- [ ] Real logo, counters, projects, client logos and certificates from the client
- [ ] Remove "Sample" tags (Site settings → Show Sample tags)
- [ ] Confirm office hours and service descriptions (marked "Draft text")
- [ ] Set the form endpoint and send a test enquiry
- [ ] Domain email (for example info@ssoi.co.in) in Site settings
- [ ] Check PageSpeed Insights on the live URL
