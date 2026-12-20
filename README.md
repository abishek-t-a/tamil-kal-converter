# Tamil Unicode ⇄ KAL converter

Static site: `index.html` + `converter.js` + `fonts/` (KAL-001.ttf, KAL-002.ttf, used only for preview).
No build step. Open `index.html`, or host on GitHub Pages (Settings → Pages → Deploy from branch → main, / root).

Font file names are case-sensitive on GitHub Pages: keep them exactly `fonts/KAL-001.ttf` and `fonts/KAL-002.ttf`.
If the KAL licence does not allow redistribution, delete the `fonts/` folder; the "Use font file…" button still works.

Tests: `node tests/test.js`
