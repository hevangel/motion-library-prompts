# 291 · Weight Wave — 字重波浪

Each letter's weight changes in turn, like a wave sweeping left to right

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Headline & hero, Emphasis
- Style / keywords: 字重 粗細 可變字體 波浪 呼吸 Variable Font Weight Wave Breathing 文字 標題 動態文字
- Tag: variable font
- Example text: "WEIGHT" (stage background: dark)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Weight Wave" motion effect: Each letter of the headline cycles between its thinnest and boldest weight, with neighboring letters delayed in turn, so a wave of weight seems to sweep across from left to right continuously; at their boldest, letters also turn the accent color. (CSS: a variable-weight font, each letter split into its own element, sharing one keyframes animating font-weight 100 ↔ 900, with animation-delay increasing by index)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx291">`, preview text "WEIGHT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Weight Wave".

### JavaScript — `FX[291]` from `site/fx.js`

```js
291(s,x){const t=T(x,Math.min(15,64/chars(x).length));t.classList.add('tx-ww');s.append(t);const sp=SplitText.create(t,{type:'chars'});sp.chars.forEach((c,i)=>c.style.animationDelay=(i*.09-3)+'s')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx291` rules from `site/fx.css`

_No dedicated `.fx291` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #291
