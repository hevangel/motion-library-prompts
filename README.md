# motion-library

Clone of the KittenJam **Motion Library 動態收藏** — every AI prompt and every
animated example extracted from the source site
(<https://motion.kittenjam.com>, mirrored at
<https://kittenjam-motion-library.vercel.app>).

**▶ Live on GitHub Pages: <https://hevangel.github.io/motion-library-prompts/>**
— the animated demo runs at
<https://hevangel.github.io/motion-library-prompts/site/> (中文版） and
<https://hevangel.github.io/motion-library-prompts/site/en/> (English,
the source site's own official English version).

> Source credit: collected and curated by **Hannah** (UI/UX Designer,
> [portfolio](https://hannahchao-portfolio.vercel.app/)). Per the source
> site's footer, the names and descriptions are the original author's
> curation and the preview animations are recreations, provided for personal
> reference and learning. This repo preserves that attribution.

## What's inside — 348 effects

Refreshed 2026-12-24 (first extracted 2026-10-28 at 327 effects;
full-shell refresh 2026-12-09 at 347). The source numbers its effects
1–348 with no gaps, and ships its own
English version, per-effect share pages, favorites and a FAQ — this clone
mirrors all of it.

| File / folder | Contents |
|---|---|
| [`prompts.md`](prompts.md) | The whole catalog in one readable document, grouped by component — names (中文 + English), description, timing, tech, uses, example text, and the full AI prompt for all 348 effects. |
| [`prompts.json`](prompts.json) | The same catalog as structured data, including each effect's example JavaScript (`FX[id]`) and direct CSS. Start here for programmatic use. |
| [`prompts.csv`](prompts.csv) | Flat table version (348 rows) for spreadsheets. |
| [`examples/`](examples/README.md) | One file per effect, grouped by component (e.g. [`examples/text/001-lightning-strike.md`](examples/text/001-lightning-strike.md)): full prompt + preview settings + its own animated-example code. |
| [`prompts_en.md`](prompts_en.md) / [`prompts_en.json`](prompts_en.json) / [`prompts_en.csv`](prompts_en.csv) | The whole catalog in English, built from the source site's **official** English data (`data.en.js` in `site/`). |
| [`examples_en/`](examples_en/README.md) | All 348 example files in English, mirroring `examples/`. |
| [`site/`](site/README.md) | A runnable mirror of the whole site — both home pages, FAQ, and all 694 per-effect pages, with search, filters, favorites and the animated previews. |
| [`tools/extract.py`](tools/extract.py) | The extractor that produced all of the above. Re-run it to refresh from the live site. |

Every Chinese prompt is stored exactly as the site's 「複製 AI 提示詞」
button copies it: `「<中文名>（<English>）」動態效果：<prompt>` plus the
site's standard palette line 「配色：請依照網站既有的主題色與風格自行搭配，
不要另外指定顏色。」The English copy format is the site's own:

```text
"<English name>" motion effect: <English prompt>
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

The raw prompt without that wrapper is in the `prompt` field of the JSON /
CSV files.

## Breakdown

By component （元件）:

| Component | Count |
|---|---:|
| 文字 Text | 106 |
| 卡片・群組 Card / Group | 45 |
| 版面・頁面 Layout / Page | 40 |
| 背景・氛圍 Background | 36 |
| 圖形・SVG Shape / SVG | 35 |
| 按鈕 Button | 26 |
| 圖片・媒體 Media | 25 |
| 表單・控制項 Control | 19 |
| 游標 Cursor | 16 |

By technology: CSS 196 · GSAP 135 · Canvas 17

## Run the examples

Live: <https://hevangel.github.io/motion-library-prompts/site/> — or locally:

```bash
cd site
python3 -m http.server 8000
# open http://localhost:8000  (English: http://localhost:8000/en/)
```

GSAP and web fonts load from CDNs, so the demo needs an internet
connection. See [`site/README.md`](site/README.md) for the file inventory
and the clone's patches.

## Re-extract / refresh

```bash
python3 tools/extract.py              # fetch the live site and rebuild everything
python3 tools/extract.py --local DIR  # rebuild from a saved mirror (same paths as site/)
```

One command does it all: it mirrors the site (720 files), re-applies the
clone patches below, and regenerates both catalogs and both example sets.
The extractor parses `data.js` (`ITEMS`) and `data.en.js` (`EN_ITEMS`),
pulls each effect's `FX[id]` function out of `fx.js` (brace-balanced,
string-aware), and collects the direct `.fx<id>` rules plus their
referenced `@keyframes` from `fx.css`.

## Notes

- **Clone patches** (the only deviations from upstream; `extract.py`
  re-applies them on every refresh, and they are also listed in
  [`site/README.md`](site/README.md)):
  1. The original page's 「我要投稿」 submission form was **removed**
     (owner's decision, 2026-10-28): it posted through FormSubmit to the
     original author's email, and this clone does not collect
     submissions. Button, dialog, its CSS, and the FormSubmit logic in
     `app.js` are stripped.
  2. **Deployment paths**: upstream serves from a domain root and uses
     root-absolute URLs; in this copy the HTML uses relative paths and
     `site/i18n.js` computes a `BASEP` prefix for the few links/fetches
     built in JS, so the mirror also works under a subpath (GitHub
     Pages). Canonical, OG and share URLs still point at the upstream
     domain, as upstream designed them, and the per-effect `og.jpg`
     social-preview images are not mirrored (the pages reference them
     by absolute upstream URL).
- History: the 2026-10-28 version of this repo carried a hand-built
  English translation and a 中文/EN toggle injected into the old shell.
  Both were retired in the 2026-12-09 refresh — upstream now ships its
  own English version, which this clone adopts as-is. Note that upstream
  also renumbered its effects when it filled the old id gaps
  (225/259/300/303): the current catalog follows the new numbering.
- `site/tracking.js` and the `/_vercel/insights/` script tag are the
  original site's analytics plumbing; they are inert outside Vercel.
