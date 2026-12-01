# WedWingsHub

Wedding photography portfolio built with Next.js (App Router), hosted on Vercel.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serves the production build locally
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

## Deploying (Vercel)
The project is connected to Vercel through its GitHub integration: every push to `main` deploys to production and every other branch gets a preview URL. No GitHub Actions workflow is needed.

Images in `public/images/` are served through the Next.js image optimizer (AVIF/WebP, resized per screen), so keep the originals large (about 1800px wide) and let Vercel do the rest.
