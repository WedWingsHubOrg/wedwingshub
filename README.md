# WedWingsHub

Wedding photography portfolio built with Next.js (App Router), hosted on Cloudflare Pages.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serves ./out locally
```

## Where things live

| Folder | Purpose |
| --- | --- |
| `src/services/` | All site content (no database). Edit text, stories, contact details and photo lists here. |
| `src/components/` | UI, grouped by use: `layout`, `home`, `shared`, `gallery`, `contact`, `animation`. |
| `src/app/` | Routes: `/`, `/stories`, `/stories/[storySlug]`, `/portfolio`, `/about`, `/contact`. |
| `src/styles/` | Plain CSS, split by area. Design tokens are at the top of `base-design-tokens-and-typography.css`. |
| `public/images/` | Photos. These are placeholder Unsplash photos — replace them with your own work. |

### Adding your own photos
1. Put the JPG in `public/images/` (e.g. `my-photo.jpg`).
2. Add it to `ALL_PORTFOLIO_PHOTOS` in `src/services/portfolio-photo-service.ts` with id `my-photo`, its pixel size and a category.
3. Reference the id from a story in `src/services/wedding-stories-service.ts`, or from the hero list.

### Adding a wedding story
Add an object to `ALL_WEDDING_STORIES` in `src/services/wedding-stories-service.ts`. The page `/stories/<storySlug>/` is generated at build time.

## Deploying (Cloudflare)
The site is a static export. Cloudflare builds it from GitHub on every push to `main`.
`wrangler.jsonc` tells `npx wrangler deploy` to upload `out/` as static assets (no server needed).

| Setting | Value |
| --- | --- |
| Framework preset | None (or "Next.js (Static HTML Export)") |
| Build command | `npm run build` |
| Build output directory | `out` (Pages) — or deploy command `npx wrangler deploy` (Workers) |
| Node version | from `.node-version` (22) |

### Images
`npm run build` (and `npm run dev`) first runs `scripts/generate-optimized-images.mjs`, which turns every photo in
`public/images/` into WebP files at 256/480/828/1200/1800px in `public/optimized-images/` (git-ignored).
`<Image>` picks the right size through `src/image-loading/prebuilt-optimized-image-loader.ts`.
Keep originals around 1800px wide. Caching headers live in `public/_headers`.
