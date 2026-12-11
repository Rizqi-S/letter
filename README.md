# A Little World for Cyell

An interactive pastel scrapbook birthday website built with Vite, React, TypeScript, and Tailwind CSS.

## Local Development

```bash
npm install
npm run dev
```

Run checks and production build:

```bash
npm test
npm run build
```

You can preview any Asia/Jakarta (`WIB`) date branch locally using `?date=`:
- Countdown day (`10 Dec 2026`): `http://localhost:5173/?date=2026-12-10T23:59:50%2B07:00`
- Birthday (`11 Dec 2026`): `http://localhost:5173/?date=2026-12-11T10:00:00%2B07:00`
- Belated (`12 Dec 2026+`): `http://localhost:5173/?date=2026-12-12T10:00:00%2B07:00`

## Photos

`src/data/photos.ts` holds the 12 Polaroid image URLs (`lh3.googleusercontent.com/pw/...`). If you ever prefer bundling local copies instead, place `.jpg`/`.webp` files in `public/photos/` and update the `url` entries in `src/data/photos.ts` (keep the GitHub repo private if storing personal photos inside it).

## Deploying to Vercel

1. Push your repository to GitHub (`origin`).
2. Import the repository in [Vercel](https://vercel.com/new) (Hobby plan is free for personal sites).
3. `vercel.json` automatically configures:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
   - Search-engine privacy headers (`X-Robots-Tag: noindex, nofollow`)
4. Click **Deploy**.
