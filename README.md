# HandBridge

A cinematic, community-first service and volunteer marketplace **Next.js prototype**, based on the approved original HandBridge hero mockup.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run build` to check the production build.

## Screens

- `/` — original approved HandBridge hero, pointer-responsive glow, interactive navigation and service sections
- `/requests` — discover requests, full-text search, category and volunteer/paid filters
- `/requests/new` — post a help request with client-side validation
- `/requests/[id]` — read a request, copy/share its link, demo interest CTA
- `/volunteers` — register a volunteer profile and select preferred help categories
- `/how-it-works` — product walkthrough and trust guidance
- `/about` — business concept and mission
- `/dashboard` — see requests and volunteer profile saved in the browser

## Original visual asset

`public/handbridge-hero.webp` should contain the **approved original HandBridge mockup** (1671 × 941). Add the optimized hero image from the downloadable project ZIP before deploying the GitHub branch. The homepage uses the real provided art instead of trying to remake the characters with unrelated stock assets. On desktop, accessible clickable overlays match the locations of the original buttons and navigation. The approved art is a **single flattened illustration**, not a rigged 3D model, so it can't support independent hand/finger motion; subtle entrance, glow and parallax effects are implemented instead. Mobile has functional live-text content alongside the original visual.

## Prototype boundaries

The app uses `localStorage` for posted help requests and volunteer profile data. The seeded listings are fictional sample data. Real accounts, verification, secure messaging, backend, booking, payments, admin tools and moderation **are not implemented**. The 'I can help' CTA explicitly says messaging is a future feature. Do not use this prototype with real personal information or present it as a live marketplace.

## Tech

Next.js App Router, React, TypeScript, CSS, lucide-react. Animations use CSS for small bundle size. A later animation pass can integrate Three.js / React Three Fiber once separate rigged 3D character models exist.

## Deploy

Import the repo into Vercel and use the Next.js framework preset. No environment variables are required for this prototype.
