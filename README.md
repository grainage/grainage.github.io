# Rudra Karpe – portfolio

The portfolio, moved from Framer to Next.js so it can be hosted for free on Vercel.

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

`.github/workflows/pages.yml` builds a static export on every push to `main` and publishes it to
https://spectrummag.github.io/rudra-portfolio/ . One-time setup: repo Settings → Pages → Source: **GitHub Actions**.

The Pages build sets `GITHUB_PAGES=true`, which turns on `output: "export"` and the `/rudra-portfolio` base path
(see `next.config.mjs`). Files in `public/` must be linked through `m()` or `BASE` from `lib/media.ts`
so they pick up the base path. Vercel Analytics is skipped on the Pages build.
