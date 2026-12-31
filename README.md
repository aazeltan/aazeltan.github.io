# aazeltan.github.io

My portfolio site, built with React and Vite.

## Running it locally

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

## Where things live

- `src/content/` — the words and lists: work experience, projects, Market Mood slides. Edit these to change copy without touching layout.
- `src/home/` — the home page. `Home.jsx` holds the page and the walking sprite; `components/` has each section (nav, hero, work grid, projects, case studies, footer).
- `src/playground/` — the pixel apartment. `Playground.jsx` holds the room logic; `scenes/` has each corner (bookshelf, record player, TV, kitchen, table, coffee bar).
- `public/media/` — images and videos, served as `/media/...`.
- `public/Aazel_Tan_Resume.pdf` — the resume linked from the nav.

## Publishing

Every push to `main` builds the site and publishes it through GitHub Actions (`.github/workflows/deploy.yml`). Pages must be set to **Settings → Pages → Source: GitHub Actions**.

To check a production build before pushing:

```bash
npm run build
npm run preview
```

The older plain-HTML version of the site is kept on the `redesign` branch.

## Photo credits

The playground TV scene (`public/media/tv-room.webp`, `public/media/tv-candles.webp`) combines two photos, both
[CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), cropped, upscaled, recoloured and combined:

- Room: [Ksenia Osinceva](https://www.flickr.com/photos/92262587@N07/8386620316)
- Remote: [Sinchen.Lin](https://www.flickr.com/photos/linsinchen/15958374563)
