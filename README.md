# Ahmed Atef | Shopify Designer & Developer

Single-file animated portfolio built on the open-source template by **Abdallah Mahmoud** ([abdallah278.github.io](https://abdallah278.github.io)) — customized with Ahmed Atef's identity, stores, and a burgundy signature (`#B23A4E`).

## Features

- Cinematic intro sequence (name lock-in, shockwaves, curtain reveal)
- Magnetic hero name — letters follow the cursor
- Photo-framing tuner (separate crop values for desktop & mobile, press `F` to open)
- Scroll-lit manifesto + animated stat counters
- Physics-based skill cloud (push pills around with the cursor)
- Horizontal-scroll Focus section + Selected Work showcase with live store screenshots
- Custom cursor, scroll progress, marquee, ghost text, tilt cards
- Honours `prefers-reduced-motion`
- Fully responsive

## Assets you need (put next to `index.html`)

| File | Purpose |
|---|---|
| `photo.jpg` | Hero shatter background + profile portrait |
| `CV.pdf` | Download buttons in the CV and Contact sections |

If a file is missing that section degrades gracefully — the site doesn't break.

## Run locally

Static site — any static server works:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`. Don't open the file via double-click; some browsers block local canvas/image access.

## Deploy on Render

1. Push this repo to GitHub.
2. In [Render](https://render.com): **New → Static Site** and link the repo (Publish Directory: `.`).
3. Or use the Blueprint in `render.yaml`: **New → Blueprint** and pick the repo.
4. No build command needed — it's plain static files.

## Project structure

```
index.html      — full page (HTML + CSS + JS in one file)
render.yaml     — Render Blueprint (static, publish dir = .)
```

## Customize

All content lives in `index.html`:
- **Name**: `data-l1="Ahmed"` / `data-l2="Atef"` (intro + hero)
- **Colors**: CSS variables in `:root` (accent is `--lime`, set to `#B23A4E`)
- **Stores**: the Selected Work section (screenshots via `image.thum.io`)
- **Contact**: WhatsApp + Email + CV links in the Contact section
- **Skills**: stack tiles + the 20-label pill cloud (`LABELS` array in the JS)
