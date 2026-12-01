# WedWingsHub

Wedding photography portfolio built with Next.js (App Router), exported as a fully static site.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # writes the static site to ./out
npm start          # serves ./out for a production preview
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

## Deploying to Hostinger
`npm run build` produces `out/`. Upload the **contents** of `out/` to `public_html/` (File Manager or FTP).
`public/.htaccess` is included for the 404 page and caching. A GitHub Actions workflow can later run the build and upload `out/` over FTP.

### Automatic deploy (GitHub Actions)
`.github/workflows/deploy-to-hostinger.yml` builds the site and uploads `out/` on every push to `main`.
Add these repository secrets (GitHub → Settings → Secrets and variables → Actions):

| Secret | Value (from Hostinger hPanel → Files → FTP Accounts) |
| --- | --- |
| `HOSTINGER_FTP_SERVER` | FTP host, e.g. `ftp.wedwingshub.in` or the IP shown in hPanel |
| `HOSTINGER_FTP_USERNAME` | FTP username |
| `HOSTINGER_FTP_PASSWORD` | FTP password |
| `HOSTINGER_FTP_SERVER_DIRECTORY` | `public_html/` (must end with `/`) |
