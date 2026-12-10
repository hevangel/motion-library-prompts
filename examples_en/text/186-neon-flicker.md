# 186 · Neon Flicker — 霓虹閃爍

Text flickers irregularly, then lights up like a neon tube

- Component: Text (`text`)
- Timing: Idle loop, Enter
- Tech: CSS
- Uses: Headline & hero, Logo & brand, Emphasis
- Style / keywords: 霓虹 燈管 閃爍 發光 招牌 夜店 Neon Glow Flicker Sign Canva 風格 Canva Neon 霓虹 簡報 社群貼文 動畫
- Tag: CSS keyframes
- Example text: "OPEN" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Neon Flicker" motion effect: The text behaves like a neon tube just switched on: dark at first, then two quick irregular flickers, then a steady glow with layered outer glow (a brighter inner layer and a wider spread outer layer); after that it mostly glows steadily, with an occasional brief flicker for realism. Good for signs and night themes. (CSS: keyframes switch opacity and text-shadow at a few percentages for irregular flicker; the glow uses 2–3 text-shadows with different radii; rounded or bold fonts work best)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx186">`, preview text "OPEN". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Neon Flicker".

### JavaScript — `FX[186]` from `site/fx.js`

```js
186(s,x){const t=T(x,Math.min(15,60/chars(x).length));t.classList.add('neo');s.append(t)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx186` rules from `site/fx.css`

_No dedicated `.fx186` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #186
