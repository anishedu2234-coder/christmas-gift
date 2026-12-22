# Christmas Wish Machine

An interactive, dark-gallery **Christmas greeting card collection** built with **React**, **TypeScript**, **Tailwind CSS**, and a custom **WebGL2 Infinite Gallery**.

Explore illustrated holiday cards under a cinematic cursor spotlight, switch on the floating lamp to illuminate the full collection, and send any card via its own shareable `/card/<id>` gift-unwrapping link.

---

## Features

- **Infinite WebGL2 Card Gallery** ([`components/ui/infinite-gallery.tsx`](components/ui/infinite-gallery.tsx))
  - Smooth pointer dragging, throw momentum, wheel scrolling, and pincushion edge bending.
  - Full-screen card expansion with keyboard accessibility and an automatic grid fallback when WebGL2 is unavailable or `prefers-reduced-motion` is enabled.
- **Cinematic Spotlight & Floating Lamp** ([`src/App.tsx`](src/App.tsx))
  - **Spotlight Mode (Default):** Deep dark canvas (`#070909`) where a lerp-smoothed, velocity-reactive candlelight beam follows your cursor, illuminating drifting golden dust motes and the artwork beneath.
  - **Gallery Lamp:** A floating circular lamp button in the bottom-right corner toggles the entire gallery into view.
- **11 Illustrated Cards & Unique Share Routes** ([`src/data/christmas-cards.ts`](src/data/christmas-cards.ts))
  - Each card has its own unique ID and shareable URL (e.g. `/card/merry-gathering`, `/card/journey-of-light`, `/card/home-for-the-holidays`).
  - Expanded preview includes an editorial **Share** button (`"Link copied!"`) and **Open Card** action.
- **Recipient Gift-Unwrapping Experience** ([`src/components/GiftUnwrap.tsx`](src/components/GiftUnwrap.tsx))
  - Opening any `/card/:id` or `/gift` route presents a wrapped crimson-and-gold parcel.
  - Clicking **Unwrap Your Gift** animates the ribbon and wrapping away to reveal the card, wish message, **Share Link**, and isolated image-only **Print Keepsake**.
- **Web Audio Festive Music Box** ([`src/lib/audio.ts`](src/lib/audio.ts))
  - Synthesizes gentle holiday chimes via the Web Audio API, with an `AUDIO_FILE_URL` constant ready for dropping in an `.mp3` file later.

---

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Bundler:** Vite 7
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Graphics:** Custom WebGL2 + GLSL (`InfiniteGallery`)
- **Icons:** `lucide-react`

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Type-check and build for production
npm run build
```

---

## Project Structure

```text
├── components/
│   └── ui/
│       └── infinite-gallery.tsx   # WebGL2 infinite gallery & fallback grid
├── design/
│   └── design.md                  # Colour, typography & component tokens
├── public/
│   └── assets/                    # Static image assets
├── src/
│   ├── components/
│   │   └── GiftUnwrap.tsx         # Wrapped parcel & keepsake reveal
│   ├── data/
│   │   └── christmas-cards.ts     # 11 card templates & share URL helpers
│   ├── lib/
│   │   └── audio.ts               # Web Audio music-box engine (MP3-ready)
│   ├── App.tsx                    # Routing, spotlight, lamp & card overlay
│   ├── index.css                  # Tailwind CSS & typography tokens
│   └── main.tsx                   # React entry point
├── components.json                # shadcn configuration
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```
