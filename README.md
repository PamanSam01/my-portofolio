# Mr SamWeb3 — Portfolio

Personal portfolio of Ferdy Afrizal (Mr SamWeb3), AI filmmaker and Web3 builder.

Live site: https://my-portofolio-flame-six.vercel.app/

## What's on the site

- **Films** — selected AI short films, spec ads, and music videos. Hover a film still to play a muted preview inline; click Watch to open the full video on YouTube. On touch devices, tap the still to start or stop the preview.
- **Auto YouTube sync** — new uploads on the [@Mrsamweb3](https://www.youtube.com/@Mrsamweb3) channel appear in the Films list automatically, marked "New". No manual edit needed (details below).
- **About, Web3 work, journey, contact** — background, shipped projects, and how to reach me.
- English / Indonesian language toggle.

## How the YouTube auto-sync works

`app/api/youtube/route.ts` reads the channel's public YouTube RSS feed
(`https://www.youtube.com/feeds/videos.xml?channel_id=...`). No API key is
required; the channel ID is resolved from the `@Mrsamweb3` handle on the
server and cached for a day, and the feed response is cached for one hour.

The Films section fetches `/api/youtube` in the browser and merges the result
with the curated list in `lib/data.ts`:

- Uploads already in the curated list (including behind-the-scenes videos)
  are deduplicated by video ID and never shown twice.
- New uploads appear first, up to six, with their real title and thumbnail.
- The curated films keep their written descriptions and order.
- If the feed is unreachable, the section simply shows the curated list.

Because of the one-hour cache (and YouTube's own feed delay), a new upload
can take up to about an hour to show up on the site.

## Stack

- Next.js 14 (App Router) + React 18 + TypeScript
- Tailwind CSS 3
- Framer Motion, GSAP, Lenis for motion and smooth scrolling
- Three.js / React Three Fiber for the hero scene
- Lucide icons
- Deployed on Vercel

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts from `package.json`:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint (next lint)
npm run typecheck  # tsc --noEmit
npm run dev:host   # dev server on 0.0.0.0
npm run start:host # production server on 0.0.0.0
```

Optional environment variable: `YOUTUBE_CHANNEL_ID` overrides the channel ID
used by the auto-sync route (by default it is resolved from the handle).

## Deployment

The site deploys on Vercel from the `main` branch of this repository.
Pushing to `main` triggers a new production deployment at
https://my-portofolio-flame-six.vercel.app/

## Author

Ferdy Afrizal — Mr SamWeb3

- YouTube: https://www.youtube.com/@Mrsamweb3
- X: https://x.com/MrSamweb3
- LinkedIn: https://www.linkedin.com/in/ferdy-afrizal-076a78407/
