# 281 · Letter Spacing Expand — 字距展開

On hover the letter spacing slowly opens and the weight gets bolder, like a deep breath

- Component: Text (`text`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, Emphasis
- Style / keywords: 字距 拉開 字重 呼吸 選單 導覽 Letter Spacing Tracking Expand Weight Hover Menu hover 懸停 滑過
- Tag: letter-spacing
- Example text: "ABOUT WORK CONTACT" (stage background: dark)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Letter Spacing Expand" motion effect: Text in a nav bar or large menu: hovering an item smoothly opens its letter spacing from 0 to about 0.35em while its weight goes from thin to bold and it becomes clearer, expanding like a deep breath; leaving pulls it back. About 0.5 s with an ease-out curve. (CSS: transition letter-spacing and font-weight (smoothest with a variable font), changing the values on :hover)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx281">`, preview text "ABOUT WORK CONTACT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Letter Spacing Expand".

### JavaScript — `FX[281]` from `site/fx.js`

```js
281(s,x,card){const ws=words(x).slice(0,3);const w=el('div','ho-ls');const its=ws.map(t=>{const d=el('div','ho-li');d.textContent=t;w.append(d);return d});s.append(w);autoHover(w,its,card,1100)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx281` rules from `site/fx.css`

_No dedicated `.fx281` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #281
