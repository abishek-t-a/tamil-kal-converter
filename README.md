# Tamil Unicode ⇄ KAL converter

Static site (index.html + converter.js). No build step, no dependencies.

## Run locally
Open `index.html` in a browser.

## Deploy free on GitHub Pages
1. Create a public repo (e.g. `tamil-kal-converter`).
2. Upload `index.html`, `converter.js` (and optionally `README.md`, `tests/`).
3. Settings → Pages → Source: *Deploy from a branch* → Branch `main`, folder `/ (root)` → Save.
4. Open `https://<your-username>.github.io/<repo-name>/` after about a minute.

## Font preview
Click "Load KAL font" once and pick any KAL .ttf. It is stored in your browser only.
The font is not included in this repo on purpose (public repo = public download, and its licence is unknown).
If you do want it on the site, add it as `fonts/KAL.ttf` and it will load automatically.

## Tests
`node tests/test.js`
