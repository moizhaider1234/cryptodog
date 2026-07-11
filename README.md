# $CRYPTODOG website

A multi-page, animated site for the $CRYPTODOG memecoin.

## Pages
- `index.html` — Home: hero "shrine" animation, live-style ticker, commandments, contract address, testimonials
- `prophecy.html` — Origin story / lore with a scroll-reveal timeline
- `tokenomics.html` — Supply, allocation bars (animate on scroll), contract address
- `roadmap.html` — Four-phase roadmap
- `join.html` — How to buy (step-by-step), socials, FAQ accordion

Shared assets: `style.css`, `script.js`.

## Adding your logo
Add your logo image to this repo as:

```
assets/logo.jpg
```

That exact path is already referenced everywhere (nav badge, favicon, the homepage "shrine" portrait, and every footer). As soon as the file exists at that path, it will show up across the whole site — no HTML edits needed.

## Editing the contract address
The CA `7LkxLUhdFJeyCor9tEK8fKdvPgqGm4Z9mWpR45yvpump` appears in four places — search for it across the HTML files if you ever need to update it:
- `index.html`, `tokenomics.html`, `join.html` (contract bars) and the ticker in `index.html`.

## Running locally
No build step — just open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8080
```

## Notes
- Fully responsive, keyboard-focus visible, and respects `prefers-reduced-motion`.
- Easter egg: type the letters "dog" anywhere on the site.
