# Rudra Karpe – portfolio

The portfolio, moved from Framer to Next.js and hosted for free on GitHub Pages at https://grainage.github.io/.

## Run it locally

```bash
npm install
npm run dev     # http://localhost:3000
```

## Where things are

- `app/` – one folder per page (`app/page.tsx` is Home, `app/boyhood/page.tsx` is /boyhood, ...).
- `components/` – the interactive book, vinyl player, logomark cycler, charm cursor and nav, ported from the Framer code components.
- `public/media/` – every image and the song, pre-sized and converted to WebP. File names are the Framer asset ids.
- `app/globals.css` – colour tokens and text styles, named like the Framer presets.

## Fonts

Neue Haas Unica Pro is licensed. Its files live at
`public/fonts/NeueHaasUnicaPro-Regular.woff2` and `public/fonts/NeueHaasUnicaPro-Bold.woff2`
(Regular 400 and Bold 700, the only weights the site uses).
Array (Fontshare) and Intel One Mono (Google Fonts) load from their free CDNs.

## Hosting on GitHub Pages

`.github/workflows/pages.yml` builds a static export (`output: "export"` in `next.config.mjs`) on every push to `main`
and publishes it to https://grainage.github.io/ (repo Settings → Pages → Source: GitHub Actions).

The base path comes from the deploy (`PAGES_BASE_PATH`) and is empty at the domain root. Files in `public/` should
still be linked through `m()` or `BASE` from `lib/media.ts`, so the site keeps working if it ever moves under a sub-path.
There are no server routes, image optimisation or response headers on Pages.
