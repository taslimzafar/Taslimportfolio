# MD Taslim’s portfolio

A static Next.js portfolio. Node 22.14+ and npm are required for development. No account, environment file, API token, external model download or server function is required.

## Local use

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Stop the development process before using that port for the production preview.

```sh
npm test
npm run lint
npm run build
npm start
```

The build writes out/ for any origin-root static host. Vercel can use the Next.js preset. For a future domain cutover, set SITE_URL to the full HTTPS origin before rebuilding. The default canonical origin is https://taslimportfolio.vercel.app. This setting changes metadata only.

## Editing

- Update the project records in src/lib/portfolio.ts. The page and guide share them.
- Update public résumé facts and answer rules in src/lib/guide.ts. Topic aliases live in scripts/index_guide.py. After editing project or alias data, run npm run index with Python 3.9+ and Node 22.14+, then commit src/lib/search-index.ts. Run python scripts/index_guide.py --check to verify it. The deployed site needs no Python runtime.
- The guide ranks matching terms by inverse document frequency, follows the most recent project, and compares projects. It does not generate new facts. Messages stay in browser memory until cleared or reloaded.
- The contribution chart uses a dated snapshot in src/lib/activity.json from https://github-contributions-api.jogruber.de/v4/taslimzafar?y=last. Replace it with the latest 182 [date, count] pairs when refreshing the portfolio. The GitHub link shows current activity.
- The résumé is served from public/MD-Taslim-Resume.pdf. External project links require connectivity. Images, styles, scripts and the guide are served with the site.
- Use Ctrl+K or Command+K to open the guide. Click drawKnot to switch between three parametric curves. The sketch respects reduced motion and stops rendering offscreen.
- The original unused UI components and full-size assets are recoverable from Git history. The public folder contains optimized WebP versions.
