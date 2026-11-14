# ScanSell POS website

Marketing and SEO website for the **ScanSell POS** Android app
(Google Play package `com.scansellpos.app`). Next.js 16 (App Router, Cache
Components), React 19, Tailwind CSS 4. Every page is prerendered to static HTML
at build time (`ensureStatic = "navigation"` in `src/app/layout.tsx`: the build
fails if a page stops being static).

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build (type-check included)
npm run start        # serve the production build
npm run lint
```

## Before you go live

1. **Domain.** Set `NEXT_PUBLIC_SITE_URL` to the real address (no trailing
   slash). It feeds canonical URLs, `sitemap.xml`, `robots.txt`, Open Graph and
   structured data. The default `https://scansell.app` comes from the product
   spec and is **not confirmed as registered**.
2. **Legal links.** Set `NEXT_PUBLIC_PRIVACY_POLICY_URL`,
   `NEXT_PUBLIC_DELETE_ACCOUNT_URL` (the published `legal-website/` pages) and
   `NEXT_PUBLIC_SUPPORT_EMAIL`. Footer links appear only when set.
3. **Google Play listing must be live.** Every download button points to
   `https://play.google.com/store/apps/details?id=com.scansellpos.app`.
4. Copy `.env.example` to `.env.local` locally, or set the same variables in
   your host's dashboard.

### Deploy on Vercel (recommended)

Import the folder in Vercel (framework: Next.js, no settings to change), add
the environment variables, then add your domain under *Settings → Domains*.
Any Node.js host that runs `next start` also works.

## SEO: what is built in

| Area | Where |
|---|---|
| 29 indexable pages: home, features, download, FAQ, 10 keyword pages, 8 industry pages, 5 guides, 2 index pages | `src/app/`, copy in `src/content/` |
| Unique `<title>` (≤ 60 chars) and meta description (140–155) per page, canonical URL, Open Graph + Twitter cards | `src/lib/seo.ts` → `pageMetadata()` |
| Structured data (JSON-LD): Organization, WebSite, SoftwareApplication/MobileApplication, WebPage, BreadcrumbList, FAQPage, Article, CollectionPage | `src/lib/seo.ts` |
| `sitemap.xml` (with image entries), `robots.txt`, web manifest with `related_applications` → Play | `src/app/sitemap.ts`, `robots.ts`, `manifest.ts` |
| One H1 per page, semantic landmarks, breadcrumbs, skip link, alt text on every image | components |
| Internal linking: header menus, footer hub, related-page cards on every page | `src/components/` |
| Speed: static HTML, AVIF/WebP images via `next/image`, self-hosted Inter font, ~1 small client component (mobile menu); FAQ accordions work without JavaScript | |
| Play install attribution: each button sends `utm_campaign=<placement>` as the Play `referrer` | `src/config/site.ts` → `playStoreLink()` |

No ratings, review counts or download numbers are in the structured data on
purpose: Google penalises invented ratings. Add `aggregateRating` in
`softwareApplicationLd()` only from real Google Play figures.

## After launch (this is what moves rankings)

Technical SEO gets the site indexed and eligible; it does not by itself put a
new domain first for "POS" or "point of sale", which are dominated by large,
long-established brands. Realistic early wins are brand searches
("ScanSell", "ScanSell POS") and long-tail terms the pages target, such as
"free offline POS app Android", "GST billing app for kirana store" or
"food truck POS app free".

1. **Google Search Console**: add the domain, paste the HTML-tag code into
   `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, redeploy, verify, then submit
   `https://<domain>/sitemap.xml`. Use *URL inspection → Request indexing* for
   the home page and the main keyword pages.
2. **Bing Webmaster Tools**: import from Search Console (also feeds other engines).
3. **Link the Play listing to the site**: Play Console → Store settings →
   *Website*. Google connects the app and the site.
4. **Backlinks**: list the app on small-business, Android app and SaaS
   directories; get mentioned by local business associations, market-trader
   groups and Indian kirana/retail communities.
5. **Keep publishing guides** (one or two a month). The spec's plan
   (`ScanSell-POS-Product-Spec.md` §3.7) lists topics per market.
6. **Localised versions** (`/de/`, `/fr/`, `/hi/` …, with `hreflang`) for the
   app's other markets.
7. **Reviews**: once the app has real Play ratings, add them to the structured
   data for star snippets.
8. Watch *Search Console → Performance* monthly and improve the pages that
   get impressions but few clicks (title and description first).

## Editing content

All copy lives in `src/content/` as typed data, and pages are generated from it.

- Read **`CONTENT_GUIDE.md`** first: what the app does and does not do, and
  writing rules. Every claim must match the shipping app.
- Add a keyword page: add an object to `solutions-a.ts` / `solutions-b.ts`
  (or `industries.ts`), then add its label in `src/content/index.ts`
  (`navLabels`, `pageImages`). It appears in the sitemap, menus and footer
  automatically.
- Add a guide: add a `Guide` to `guides-a.ts` / `guides-b.ts`.

## Assets

- `public/screenshots/` are WebP versions of the store art in
  `scansell_pos/assets/store_listing/` (full images, plus `phone-*` crops).
- `public/badges/google-play.png` is Google's official badge (transparent
  margin trimmed). Google's brand rules require the official artwork; keep
  the trademark line in the footer.
- `src/app/icon.png`, `apple-icon.png`, `favicon.ico`, `opengraph-image.png`
  are generated from the app icon and feature graphic.
