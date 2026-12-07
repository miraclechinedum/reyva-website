# Reyva — creative & technology agency website

**Make your next move matter.**

The website for Reyva, a full-service creative and technology agency that helps startups, SMEs and established businesses build brands, digital experiences and technology products.

It is built with **Next.js (App Router) + React** and exported as a **fully static website**. `npm run build` writes plain HTML, CSS, JavaScript, fonts and images to `/out`. The live site needs **no Node.js server**, so it runs on Porkbun Static Hosting or any cPanel/shared host.

---

## Contents

1. [Architecture](#architecture)
2. [Dependencies](#dependencies)
3. [Local development](#local-development)
4. [Building for production](#building-for-production)
5. [Static export configuration](#static-export-configuration)
6. [Environment variables](#environment-variables)
7. [Configuring the contact form](#configuring-the-contact-form)
8. [Deploying to Porkbun Static Hosting](#deploying-to-porkbun-static-hosting)
9. [Deploying to Porkbun cPanel hosting](#deploying-to-porkbun-cpanel-hosting)
10. [Editing content](#editing-content)
11. [Before launch checklist](#before-launch-checklist)

---

## Architecture

```
app/                        Routes (App Router). Every route is pre-rendered at build time.
  layout.js                 Root layout: fonts, metadata defaults, header, footer, JSON-LD
  page.js                   Homepage  →  /
  work/page.js              Our Work  →  /work/
  work/[slug]/page.js       Case studies → /work/orbit/, /work/forma/, /work/pulse/, /work/common-ground/
  services/page.js          Services  →  /services/
  studio/page.js            Studio / About → /studio/
  contact/page.js           Start a Project → /contact/
  not-found.js              Custom 404 → /404.html
  template.js / loading.js  Page-entrance transition / branded loading state
  sitemap.js, robots.js     → /sitemap.xml, /robots.txt (generated at build time)
  manifest.js               → /manifest.webmanifest
  icon.svg, favicon.ico, apple-icon.png
  fonts.js                  Space Grotesk, DM Sans, DM Mono (self-hosted via next/font)

components/
  navigation/SiteHeader.jsx Sticky header + accessible full-screen mobile menu (client)
  footer/SiteFooter.jsx
  layout/                   PageHero, TopLine marquee, RevealObserver (scroll reveals), JsonLd
  sections/                 Homepage sections (Hero, Intro, SelectedWork, ServicesOverview,
                            Statement, Approach/ProcessGrid, Audiences, FAQ, ContactCta)
  portfolio/                ProjectArt (CSS key visuals), ProjectCard, WorkGrid (filters),
                            ProjectGallery (case-study mockups), ConceptNotice
  services/                 CapabilityAccordion (homepage), ServiceList (services page)
  forms/ProjectEnquiryForm.jsx  Validated enquiry form posting to a hosted form service
  ui/                       BrandMark, Marquee, SectionKicker, ArrowLink, Disclosure (accordion)

data/                       All site content, separate from presentation
  site.js                   Site settings, navigation, process, audiences, principles
  projects.js               Portfolio concept studies
  services.js               The four service pillars
  faqs.js                   FAQ content
  contact.js                Form options (project types, budgets, timelines, currency)

lib/metadata.js             Per-page SEO helper (title, description, canonical, Open Graph)
styles/                     Global stylesheets: base, layout, home, work, pages, contact
public/                     Static files copied as-is to /out (.htaccess, images, icons)
legacy/original-concept/    The original single-page HTML/CSS/JS concept, kept for reference
.github/workflows/          Optional GitHub Action that publishes /out to a deploy branch
```

**Rendering model.** Pages are React Server Components, rendered to HTML at build time, so all content is in the initial HTML for search engines. Only the interactive parts are client components: mobile menu, portfolio filters, project-card cursor, accordions, FAQ, enquiry form and scroll reveals.

**Design system.** The original Reyva direction is preserved:

| Token | Value |
| --- | --- |
| Warm paper | `#F4F1EA` |
| Ink | `#171717` |
| Electric violet | `#5B45F5` |
| Acid lime | `#D5F45B` |
| Soft orange | `#FF765E` |
| Display / Body / Mono | Space Grotesk / DM Sans / DM Mono (+ Georgia italic accents) |

The project visuals are original CSS artwork, so the site loads no external images. Every animation respects `prefers-reduced-motion`.

## Dependencies

| Package | Purpose |
| --- | --- |
| `next` 16 | Framework, static export, metadata, font optimisation |
| `react`, `react-dom` 19 | UI |
| `lucide-react` | Icons (tree-shaken, only used icons ship) |

There are no other runtime packages, and no CSS framework or component library.

**Requirements:** Node.js **20.9 or newer** (22 LTS recommended) and npm. These are needed only on the machine that builds the site, not on the web server.

## Local development

```bash
npm install          # install dependencies (first time only)
cp .env.example .env.local   # optional: add your form endpoint etc.
npm run dev          # http://localhost:3000
```

**Testing on a phone or another device:** open the **Network** URL that `npm run dev` prints, e.g. `http://192.168.1.20:3000`. `next.config.js` allows loopback, private LAN addresses (`10.*`, `172.16–31.*`, `192.168.*`) and `*.local` hostnames through `allowedDevOrigins`. For any other hostname, such as a tunnel, set `NEXT_DEV_ALLOWED_ORIGINS="my-tunnel.example.com"` and restart the dev server.

### Troubleshooting: buttons do nothing in development

**Symptom:** the page looks right, but the menu button, portfolio filters and accordions don't respond, and the dev terminal shows `⚠ Blocked cross-origin request to Next.js dev resource /_next/hmr from "…"`.

**Cause:** Next.js 16 blocks cross-origin requests to its development resources unless the page is opened via `localhost` or an origin listed in `allowedDevOrigins`. The server-rendered HTML and CSS still load, so the page looks normal. But React never hydrates, so no click handlers are attached.

**Fix:** open the site at `http://localhost:3000`. To use another address, make sure it is covered by `allowedDevOrigins` (or `NEXT_DEV_ALLOWED_ORIGINS`), then **restart** `npm run dev`; config changes are only read at startup. This setting affects development only. The static export in `/out` works from any hostname.

Also, don't open `out/index.html` directly from disk (`file://`). The export uses root-relative `/_next/…` paths, so it must be served by a web server. Use `npm run preview` locally.

## Building for production

```bash
cp .env.example .env.production   # then fill in the values (see below)
npm run build
```

The build writes the finished website to **`/out`**:

```
out/
  index.html            /
  work/index.html       /work/
  work/orbit/index.html …and each case study
  services/index.html
  studio/index.html
  contact/index.html
  404.html
  sitemap.xml  robots.txt  manifest.webmanifest  favicon.ico  icon.svg
  .htaccess             (Apache / cPanel settings)
  _next/static/…        hashed CSS, JS and font files
  images/  icons/
```

Preview the exported site locally with any static file server, for example:

```bash
npm run preview      # serves /out at http://localhost:4173 (uses python3)
```

To build **and** create a ready-to-upload zip of the contents of `/out`:

```bash
npm run package      # → reyva-static-site.zip
```

> Do **not** use `next start` for production. The static files in `/out` are the deployable website.

## Static export configuration

`next.config.js`:

```js
const nextConfig = {
  output: 'export',      // write a static site to /out
  trailingSlash: true,   // /work/ → /work/index.html (works on any static host)
  images: { unoptimized: true }
};
export default nextConfig;
```

The project deliberately uses **none** of the features that need a server: no API routes or runtime route handlers, Server Actions, middleware/proxy, request-time SSR, ISR, database or authentication. Dynamic case-study routes use `generateStaticParams` with `dynamicParams = false`, so every page exists as a file at build time. `sitemap.xml`, `robots.txt` and the manifest are generated once during the build (`dynamic = 'force-static'`).

## Environment variables

Copy `.env.example` to `.env.production` before building (or `.env.local` for development).

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | **Yes, before launch** | The live domain, e.g. `https://www.reyva.example`. Used for canonical URLs, Open Graph and `sitemap.xml`. The build prints a warning if it is missing. |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | **Yes, before launch** | Public endpoint of a hosted form service, e.g. `https://formspree.io/f/abcdwxyz`. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | A public email address, shown on the contact page and in the footer. |
| `NEXT_DEV_ALLOWED_ORIGINS` | Optional, dev only | Comma-separated extra hostnames allowed to load the dev server's scripts (e.g. a tunnel). Not used by the build. |

> `NEXT_PUBLIC_*` values are embedded in the static JavaScript **at build time** and are visible to anyone. Never put private API keys, passwords or SMTP credentials in them. **If you change a value, rebuild and re-upload.**

## Configuring the contact form

The site has no backend, so the enquiry form sends submissions straight from the visitor's browser to a hosted form service. [Formspree](https://formspree.io) works out of the box; any service that accepts a `multipart/form-data` POST and returns JSON will also work.

1. Create a Formspree account and a new form. Set the notification email to Reyva's inbox.
2. Copy the form's endpoint URL. It looks like `https://formspree.io/f/abcdwxyz`.
3. Add it to `.env.production`:
   ```
   NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/abcdwxyz
   ```
4. In Formspree's form settings, restrict submissions to your live domain if your plan allows it.
5. Run `npm run build` and upload the new `/out`.
6. Send a test enquiry from the live site and confirm it arrives.

**How the form behaves**

- It validates in the browser: name, a valid email, project type, budget, timeline, and a description of at least 30 characters. Errors appear inline, are announced to screen readers, and focus moves to the first problem.
- It sends `name`, `email`, `company`, `projectType`, `budget`, `timeline`, `details` and a `_subject` line. A hidden `_gotcha` honeypot field catches spam bots.
- It shows a success message **only** when the service confirms receipt (HTTP 2xx). Service errors and network failures show a clear error and keep what the visitor typed.
- **If no endpoint is configured**, the form displays a "Form not connected yet" notice. On submit it states plainly that the enquiry has **not** been sent. It never fakes a success.

Budget ranges use the currency symbol set in `data/contact.js` (`CURRENCY`, currently `$`). Change it, and the ranges, to match how Reyva quotes.

## Deploying to Porkbun Static Hosting

> **Upload only the contents of `/out`**: the files and folders *inside* it, not the `out` folder itself. Never upload the project source, `node_modules`, `.next` or `.env` files.

**Option A — Zip upload**

1. Set the values in `.env.production`.
2. Run `npm run package`. This builds the site and creates `reyva-static-site.zip` from the **contents** of `/out`, so `index.html` sits at the top level of the zip.
3. In your Porkbun account, open **Hosting** and find your domain's **Static Hosting**.
4. Use **Upload Zip File** and select `reyva-static-site.zip`. Porkbun documents a 40 MB upload limit; this site is roughly 2–3 MB.
5. Visit your domain and check `/`, `/work/`, `/services/`, `/studio/` and `/contact/`, including after a page refresh.

You can also upload the files with an FTP client such as FileZilla, using the FTP details on the Static Hosting page. Upload the contents of `/out` into the site root.

**Option B — GitHub Connect (automatic deploys)**

Porkbun's GitHub Connect serves the files at the **root** of the connected branch. This repository's root is source code, not the built site, so use the included workflow:

1. Push this project to GitHub (branch `main`).
2. In the repository, open **Settings → Secrets and variables → Actions → Variables**. Add `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_FORMSPREE_ENDPOINT` and, optionally, `NEXT_PUBLIC_CONTACT_EMAIL`.
3. Each push to `main` runs `.github/workflows/deploy-static.yml`. It builds the site and force-pushes the contents of `/out` to a branch called **`porkbun-deploy`**.
4. In Porkbun Static Hosting, use **GitHub Connect** and select this repository and the **`porkbun-deploy`** branch.

Static hosting may not use `.htaccess`. Whether it serves `404.html` for unknown URLs depends on Porkbun's platform. All real pages work either way, because each one is its own `index.html`.

## Deploying to Porkbun cPanel hosting

1. Set the values in `.env.production` and run `npm run build`, or `npm run package` to get a zip.
2. Log in to cPanel from your Porkbun hosting dashboard and open **File Manager**.
3. Open the document root, usually **`public_html`**. If the domain is an addon domain, use that domain's own document root folder.
4. Back up and remove the old site files in that folder. Keep any files your host needs, such as `.well-known` and `cgi-bin`.
5. Upload the **contents** of `/out` into `public_html`:
   - **With the zip:** upload `reyva-static-site.zip`, right-click it and choose **Extract**, then delete the zip. `index.html` should be directly inside `public_html`, not inside a sub-folder.
   - **With FTP:** connect with FileZilla using an FTP account whose directory is `public_html`, and upload everything inside `/out`.
6. Hidden files: `/out` contains an **`.htaccess`** file. In File Manager, turn on **Settings → Show Hidden Files (dotfiles)** to confirm it uploaded. It sets the custom 404 page, MIME types, compression and long-term caching for the hashed `_next/static` assets. Optional HTTPS redirect rules are included, commented out.
7. Visit the site, refresh a few inner pages and try a made-up URL to confirm the 404 page appears.

**Updating the site later:** change the code or content, rebuild, then replace the files in `public_html` with the new contents of `/out`. Replace the `_next` folder entirely: file names are content-hashed, so old files are simply unused.

## Editing content

- **Text, services, FAQs and form options** live in `data/`. Edit them, rebuild, and re-upload.
- **Portfolio**: `data/projects.js`. To add a project, add an entry with a new `slug`. A page `/work/<slug>/` is generated automatically. Add matching artwork in `components/portfolio/ProjectArt.jsx` and `ProjectGallery.jsx`, or use real imagery in `public/images/`.
- **Social sharing image**: `public/images/reyva-og.png` (1200×630).
- **Colours and type tokens**: `styles/base.css` (`:root`).

## Before launch checklist

- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real domain. Until then, canonical URLs and the sitemap point to a placeholder.
- [ ] Connect the form (`NEXT_PUBLIC_FORMSPREE_ENDPOINT`) and send a test enquiry.
- [ ] Optionally add `NEXT_PUBLIC_CONTACT_EMAIL`.
- [ ] Confirm the budget currency and ranges in `data/contact.js`.
- [ ] **Portfolio:** Orbit, Forma, Pulse and Common Ground are *illustrative concept studies*, not client commissions, and the site says so clearly. Replace them with approved client work, and only state results that are verified, before presenting any work as client work.
- [ ] Confirm the listed services match Reyva's actual capabilities.
- [ ] Add a privacy notice (the form collects personal data), legal pages and social links.
- [ ] Test on target browsers and devices, and run an accessibility check.
