# Happy Birthday, Shalom — A Digital Blessing

A one-page, frontend-only birthday website built as a personal gift.
The theme is "A Life That Becomes a Blessing to Others" — it centers
on Shalom's character and impact rather than a corporate-style bio.

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build a production version you can host anywhere static (Vercel,
Netlify, GitHub Pages, etc.):

```bash
npm run build
npm run preview   # optional local check of the production build
```

## Project structure

```
shalom-blessing/
├── index.html                  Page shell, fonts, meta tags
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                React entry point
    ├── App.jsx                 Assembles all sections in order
    ├── index.css                All design tokens + styles
    ├── hooks/
    │   └── useScrollReveal.js  Fade-up-on-scroll observer hook
    └── components/
        ├── Hero.jsx             Opening screen + "Open Your Blessing"
        ├── Divider.jsx          The recurring gold "flame" divider
        ├── PersonSection.jsx    "The person behind the title"
        ├── ImpactCards.jsx      Compassion / Generosity / Leadership / Service
        ├── SpecialMessage.jsx   "For the Good You Do"
        ├── Blessing.jsx         The spiritual birthday blessing
        ├── ImpactStats.jsx      Lives Touched / Kindness Given / Impact Created
        ├── FinalMessage.jsx     Closing message + signature
        ├── RevealMessage.jsx    "One Last Thing…" wax-seal interaction
        └── MusicToggle.jsx      Optional background-music button
```

## Design notes

- **Palette:** midnight navy background, a warm gold thread that runs
  the length of the page, ivory/cream type.
- **Type:** Cormorant Garamond (a written blessing, not a poster) for
  headings and blessing text, Jost for everything else — loaded from
  Google Fonts in `index.html`.
- **Signature element:** a small gold flame divider recurs between
  every section, like a candle carried down through the page, and
  returns as a wax seal in the final interaction.
- **Motion:** fade-up reveals on scroll, a few floating embers in the
  hero, and gentle hover states — nothing overdone, and everything
  respects `prefers-reduced-motion`.

## Adding background music (optional)

The music button works out of the box with no audio file — it just
won't produce sound. To enable actual music, add an MP3 at:

```
public/blessing-music.mp3
```

Vite serves anything in `public/` at the site root, so the existing
`MusicToggle` component will pick it up automatically — no code
changes needed. Playback only ever starts when the visitor clicks the
button, never automatically, since browsers block autoplay anyway.

## Before sending the link

Run `npm run build` once to confirm there are no errors, then deploy
the `dist/` folder (or connect the repo) to your static host of
choice, and share that URL with Shalom.
