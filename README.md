# The Backpacker website

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide

## Run locally (Windows, VS Code)
1. Install Node.js 20 or newer from nodejs.org
2. Open this folder in VS Code, then open the terminal (Ctrl + `)
3. `npm install`
4. `npm run dev`  → open http://localhost:3000

## Things to edit
- `data/site.ts`   phone, WhatsApp number (digits only, with 91), email, stats
- `data/trips.ts`  all trip packages (copy a block to add a trip)
- `data/states.ts`, `data/categories.ts`, `data/testimonials.ts`
- `public/videos/hero.mp4`  add your hero video (the site works without it)
- `public/images/`  your own photos; use paths like "/images/spiti.jpg" in the data files

## Before going live
`npm run build` then deploy to Vercel. Set `url` in `data/site.ts` to your real domain.


## Trips (22 itineraries)
- Trip data lives in `data/trips/<state>.ts` (himachal, uttarakhand, rajasthan, kashmir); `data/trips.ts` combines them.
- Edit or add a trip by copying a block. Optional fields (pricing, batches, thingsToCarry, importantInfo...) are hidden on the site when empty.
- `price: null` shows "Price on request". `sourceNotes` are internal notes, never shown.
- Pages: `/trips`, `/destinations/<state>`, `/trips/<slug>` (static, with SEO metadata, canonical, JSON-LD, sitemap).
- Images: `public/images/<slug>/cover.jpg`. Placeholders are included; overwrite with real photos.
- See `INTEGRATION_REPORT.md` for missing information in the source document.
