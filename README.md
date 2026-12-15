# Ahmed Atef | E-Commerce Specialist

Static portfolio for Ahmed Atef in Cairo. Run from this directory with
`python3 -m http.server 3000` and open http://localhost:3000/. Render serves
the repository root with no build step.

## Editing the site

- Edit the content and project links in `index.html`. The Alignd store
  (https://wearalignd.com/) showed a Shopify “Store unavailable” page during
  development, so its credit is displayed without a live link.
- Replace `CV.pdf` to update both download buttons.
- Layout, typography and motion styles live in `style.css`. The navigation,
  Cairo clock, motion preferences and WebGL availability check live in `main.js`.
- `bag.js` builds the shopping bag, hardware, initials, tag and stars from
  geometry. Drag horizontally or use the arrow keys when focused. Home resets
  the angle. The renderer sleeps offscreen. Motion starts paused for visitors
  with reduced motion enabled. Without WebGL 2, `assets/bag.webp` displays
  the same design as a static image.

## Assets

The project covers use imagery from the linked stores. The Shopify mark is
from Simple Icons. DM Sans, Instrument Serif and Three.js are served locally
with licenses in `assets/`. To rebuild the vendored Three.js module after
changing the exports in `vendor.js`, run:

```sh
npm install --no-save --package-lock=false three@0.180.0 esbuild@0.28.2
npx esbuild vendor.js --bundle --minify --format=esm --outfile=assets/three.js
```

The earlier portfolio was based on a template by [Abdallah Mahmoud](https://abdallah278.github.io).
