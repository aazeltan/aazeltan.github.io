# aazeltan.github.io: redesign

A plain static site with no build step. To preview, run `python3 -m http.server` in this folder and open http://localhost:8000.

- `index.html`: home page, with the Market Mood and Exponent case studies
- `playground.html`: the pixel apartment you can walk around
- `js/dc.js`: a small runtime that fills each page template from its script, rendered with Preact (`js/preact.min.js`, MIT licence in `js/preact.LICENSE`)
- `assets/`: images and videos

The previous React site is still on the `main` branch.
