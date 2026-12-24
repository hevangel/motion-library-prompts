# site/ — runnable mirror of the Motion Library

A complete, runnable mirror of <https://motion.kittenjam.com>
(also served at <https://kittenjam-motion-library.vercel.app>),
refreshed 2026-12-24 by `../tools/extract.py`. Everything is upstream's
own code and data except the two clone patches listed at the bottom.

## Layout

| Path | What it is |
|---|---|
| `index.html` | Home page （中文版） — all 348 effects, search + filters |
| `en/index.html` | Home page (English) — upstream's official English version |
| `faq/index.html`, `en/faq/index.html` | FAQ pages |
| `fx/<id>/index.html` | Per-effect share page （中文）, 348 pages |
| `en/fx/<id>/index.html` | Per-effect share page (English), 348 pages |
| `data.js` | Taxonomies + `ITEMS` (all effect data, Chinese) |
| `data.en.js` | Official English data (`EN_ITEMS` …), loaded by the /en/ pages |
| `fx.js`, `fx.css` | The 348 animated previews (`FX[id]`) and their CSS |
| `app.js` | Home-page logic (cards, filters, copy, favorites, sharing) |
| `fx-page.js` | Per-effect page logic (reads the inline `#fx-data`) |
| `i18n.js` | Language detection (`TL` / `LP`) — see patch 2 |
| `fav.js`, `fav.css` | Favorites (localStorage) |
| `switch.js`, `switch.css` | Light/dark theme switch |
| `page.css` | Shared CSS for the fx / faq pages |
| `popularity.json` | Popularity scores for the "hot" sort (upstream snapshot) |
| `tracking.js` | Upstream's analytics plumbing (inert outside Vercel) |
| `guide/` | The guide mascot images (bottom-left) |
| `img/` | Images used inside effect previews (e.g. #348's lamb) |
| `favicon.*`, `apple-touch-icon.png`, `og.png` | Icons / social image |

Run it:

```bash
cd site
python3 -m http.server 8000
# http://localhost:8000  ·  English: http://localhost:8000/en/
# one effect: http://localhost:8000/fx/1/
```

GSAP and Google Fonts load from CDNs — the demo needs internet.

## Clone patches (only deviations from upstream)

Applied by `tools/extract.py` on every refresh:

1. **Submission form removed** (owner's decision): the original's
   「我要投稿」 form posted through FormSubmit to the original author's
   email. The floating button, the dialog and its CSS (in both home
   pages) and the FormSubmit section of `app.js` are stripped. This
   clone does not collect submissions.
2. **Deployment paths**: upstream serves from a domain root and uses
   root-absolute URLs (`/fx.css`, `/en/`, …). Here, HTML asset/link
   URLs are rewritten relative to each page, and `i18n.js` computes a
   `BASEP` site-root prefix from the page URL (used by `app.js` card
   links + the popularity fetch, and by `fx-page.js`'s favorites
   link); its language detection is segment-based instead of
   root-anchored. Together these let the mirror run under a subpath
   such as GitHub Pages. Language detection note: a path segment
   exactly equal to `en` marks the English pages.

Not mirrored: the per-effect `og.jpg` social-preview images — the fx
pages reference them by absolute URL on the canonical domain, where
they resolve. Canonical / OG / share URLs throughout point at
`motion.kittenjam.com`, as upstream designed them (share buttons copy
the canonical upstream link).

Credit: collected and curated by **Hannah** (UI/UX Designer);
names/descriptions are the original author's curation, previews are
recreations for personal reference and learning.
