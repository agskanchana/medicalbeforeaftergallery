# MBA Gallery — marketing site

Marketing, documentation and blog site for the **Medical Before After Gallery** WordPress plugin
(free) and its **Pro** add-on. Built with [Astro](https://astro.build), deployed free to GitHub
Pages at the apex domain `medicalbeforeaftergallery.com`.

## Develop

```powershell
# PowerShell (this machine intercepts TLS, so npm needs the system trust store)
$env:NODE_OPTIONS="--use-system-ca"; npm install
npm run dev          # local dev server at http://localhost:4321
npm run build        # production build to ./dist
npm run preview      # preview the production build
```

```bash
# bash / git-bash equivalent
NODE_OPTIONS=--use-system-ca npm install
```

> The `--use-system-ca` flag is only needed locally because this machine intercepts TLS.
> CI (GitHub Actions) is unaffected and uses a plain `npm install`.

## Project structure

```
public/            CNAME, favicon, robots.txt, OG image, logo, GSC verification, .nojekyll, old addresses (redirects)
  fonts/           Poppins 400-700, from our own server
  images/cases/    before and after pictures of the sample cases (generated people, no patients)
  images/looks/, map/, photo-app/   pictures of the looks, the figures of the body map, screens of the app
  images/dental/   the pictures of the Dental map (named in src/data/dental.ts)
  images/demos/    one screenshot per demo page (800×450 WebP)      ← scripts/capture-demo-shots.mjs
  images/features/ larger screenshots (1600×900)                    ← scripts/capture-demo-shots.mjs
  video/film/      the hero loop, the film with sound, captions, two still pictures     (named in src/data/film.ts)
src/
  components/      Header, Footer, Brand, Icon (own drawings, no icon font), Seo, Analytics,
                   HeroFilm, WorkingGallery, BodyMap, DentalTile, DentalMap, Covers, Stages, LineUp, Pair, Plans, FreemiusCheckout,
                   ComparisonTable, Faq, Testimonials, ContactForm, DemoCard, BlogCard, DocsSidebar
  scripts/         what the browser runs: gallery.ts (the working gallery), body-map.ts, line-up.ts
  layouts/         BaseLayout, BlogPostLayout, DocsLayout
  data/            site, nav, features, looks, demo-cases, dental, film, comparison, pricing, faq, testimonials,
                   demos (+ demo-check.json, demo-retired.json), specialties                (edit copy here)
  content/
    blog/          Markdown blog posts  (add a .md file = a new post)
    docs/          Markdown docs        (frontmatter: group, groupOrder, order, plan)
  pages/           index, features, photo-app, pricing, faq, demo, contact (+ thank-you), request-a-feature, privacy, terms, 404,
                   for/[slug] (specialty pages), llms.txt.ts,
                   blog/ (index, [slug], tags), docs/ (index, [...slug]), rss.xml.ts
  utils/           demos.ts joins the demo list with the last check: only working demos are linked; pair.ts: a before/after pair
  middleware.ts    draws the arrow sign, which the font does not have
  styles/          global.css: colours, blocks, tiles, buttons, forms, text. gallery.css: the working gallery only
scripts/           capture-demo-shots.mjs, check-site.mjs, gen-og.mjs, gen-logo.mjs, migrate-blog.mjs,
                   lib/static-server.mjs, video/ (the tool of the former feature video, see below)
```

## Design

Large rounded blocks in the blue of the logo (`#1e62d4` under white text), ink, two light tints and one green for the
main button; Poppins. All of it is in `src/styles/global.css`: `.block` with `.on-blue`, `.on-ink`, `.on-tint`,
`.on-tint2`, `.on-green`; `.tiles` with `.tile.span-5/6/7/12`; `.page-head`; `.btn` with `-accent`, `-white`, `-line`.
White text stands only on `--primary-dark` and `--ink`. Styles of one component stay in its own file.

The **working gallery** (`WorkingGallery.astro`, `scripts/gallery.ts`) is a light copy of the plugin's gallery with sixteen
sample cases, not the plugin itself. Names, sentences and settings of the looks are in `src/data/looks.ts`; when the
plugin changes one, change it there. The server draws the first look, so the page is complete without JavaScript.

## Editing content

- **Marketing copy / features / pricing / FAQ:** edit the files in `src/data/`.
- **Blog:** add a Markdown file to `src/content/blog/` with frontmatter
  (`title, description, date, tags, author, category, image`). It appears automatically with an
  index card, tag pages and RSS entry. `updated` shows an “Updated” date. No numbers without a source, no invented people.
  A post that goes needs a redirect in `public/blog/<slug>/index.html` and `public/blog/<slug>.html`, and so do its tag pages. Set `draft: true` to hide it in production.
- **Docs:** add a Markdown file to `src/content/docs/` with `title, description, group,
  groupOrder, order` and `plan` (`free`, `pro` or `both`: the Free/Pro line at the top of the page). The sidebar, breadcrumbs and prev/next update automatically.

## Demos, screenshots and the film

The demo site (`demo.medicalbeforeaftergallery.com`) is a static export of a WordPress site. When it
is rebuilt:

1. Update `src/data/demos.ts` (one entry per demo page: path, title, description, group; `of` puts a page on
   another demo’s card as a variant). `/demo/` is the one landing page: the demo site’s own home redirects to it.
2. Check every page and capture the screenshots — one Chrome, nothing leaves the machine:

   ```bash
   NODE_PATH=<folder with playwright-core> node scripts/capture-demo-shots.mjs --demo=<export folder>
   ```

   It serves the export, opens each page, checks that the gallery or embed renders, that a case
   window opens and closes (or the embed's control responds), that there are no console errors or
   failed requests, and writes `src/data/demo-check.json`. **Pages that fail are left off the site**
   (the `/demo/` page, the feature sections and the specialty pages only link pages that passed).
   Screenshots go to `public/images/demos/` and `public/images/features/`.
   Only ever point it at the demo export — never at a development site.
   `src/data/demo-retired.json` lists the demo pages of styles that Pro 1.7.0 no longer has. The site does not link
   them; take a page off the list once the demo site has dropped it.

**The film.** `public/video/film/` holds the silent loop at the top of the home page (`hero-loop.mp4`), the whole film
with sound (`film.mp4`), its captions (`film.vtt`) and the still picture in two sizes. `src/data/film.ts` names them,
with the title, the length and the second each scene of the loop starts at. A production build stops when a file is
missing or still the stand-in of December 2026 (`ALLOW_STANDIN_FILM=1` skips that check for a local build).
Nothing of the film is loaded before the page has loaded, and nothing by itself with reduced motion or data saving.

`scripts/video/` made the feature video before that (removed with its clips in December 2026: it showed styles that
Pro 1.7.0 no longer has). No page uses it.

`/llms.txt` is generated from `src/data/` at build time.

## Configuration / before going live

Edit `src/data/site.ts`:

1. **`web3formsKey`** — replace with a real access key from [web3forms.com](https://web3forms.com)
   (free). The contact form and the feature request form both use it (`src/components/ContactForm.astro`). Both also
   work without JavaScript: the browser then posts the form and comes back to `/contact/thank-you/`.
2. **Versions and WordPress.org figures** — `freeVersion`, `proVersion` and `wpOrg` (rating, number of
   reviews, active installations). Copy them from WordPress.org by hand; never round up.
3. **Testimonials** — `testimonials.ts` holds the WordPress.org reviews, quoted word for word with a
   link to each. Add new reviews the same way.
4. **Social profiles** — `site.social`: filled-in profiles appear in the footer and in the
   Organization structured data (`sameAs`).
5. Prices live in `src/data/site.ts` (`pricing`). The GA id is set; so are the Freemius ids (one
   paid plan, the same ids for monthly and yearly). A production build stops if one of them is empty;
   `ALLOW_INCOMPLETE_CHECKOUT=1` skips that check for a local build.

## Deploy (GitHub Pages, apex domain)

1. Push this project to the repo that owns `medicalbeforeaftergallery.com`.
2. Repo **Settings → Pages → Build and deployment → Source = GitHub Actions**.
3. Set the **custom domain** to `medicalbeforeaftergallery.com` (DNS apex A records →
   `185.199.108.153/.109/.110/.111`). `public/CNAME` keeps it bound on every deploy.
4. Pushing to `main` runs `.github/workflows/deploy.yml`, which builds with Astro and deploys.

The live demo at `demo.medicalbeforeaftergallery.com` is a separate repo and is unaffected.
