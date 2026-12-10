# 280 · Split Text Hover — 上下切開文字

On hover the headline splits along its middle into halves that shift apart, revealing small text

- Component: Text (`text`)
- Timing: Hover & click
- Tech: CSS
- Uses: Headline & hero, Emphasis
- Style / keywords: 切開 分割 上下 錯開 標題 clip-path Split Text Slice Hover Reveal hover 懸停 滑過
- Tag: clip-path
- Example text: "SPLIT" (stage background: dark)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Split Text Hover" motion effect: A big headline that, on hover, splits along its horizontal midline into top and bottom halves: the top shifts up-left and the bottom down-right (about 0.5 s, ease-in-out), and in the gap between them a line of small text (e.g. OPEN) unfolds vertically and fades in; leaving brings the halves back together. (CSS: two stacked copies of the text, one with clip-path: inset(0 0 50% 0) showing the top half, the other inset(50% 0 0 0) showing the bottom, each translated in opposite directions on :hover)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx280">`, preview text "SPLIT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Split Text Hover".

### JavaScript — `FX[280]` from `site/fx.js`

```js
280(s,x,card){const w=el('div','ho-sp');w.style.fontSize=Math.min(15,64/chars(x).length)+'cqw';['up','dn','m'].forEach(k=>{const d=el('span','ho-'+k);d.textContent=k==='m'?'':x;w.append(d)});w.querySelector('.ho-m').textContent='OPEN';s.append(w);autoHover(w,[w],card,1500)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx280` rules from `site/fx.css`

_No dedicated `.fx280` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #280
