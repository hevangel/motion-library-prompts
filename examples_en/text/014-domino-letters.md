# 014 · Domino Letters — 骨牌倒下

Letters topple like dominoes

- Component: Text (`text`)
- Timing: Exit
- Tech: CSS
- Uses: Emphasis
- Style / keywords: 消散退場
- Tag: Humor · Chain
- Example text: "DOMINO" (stage background: acc)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Domino Letters" motion effect: Pivoting on their bottom-right corner, letters fall to the right one after another by about 72°, toppling like dominoes, then stand back up together after a pause. A floor line sits under the text. About 3.2 s per loop.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage acc fx14">`, preview text "DOMINO". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Domino Letters".

### JavaScript — `FX[14]` from `site/fx.js`

```js
14(s,x){s.append(split(x),el('div','floor'))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx14` rules from `site/fx.css`

```css
.fx14 .c{transform-origin:100% 100%;animation:dom 3.2s calc(var(--i)*.13s) infinite cubic-bezier(.5,0,.8,.6)}
.fx14 .c:nth-child(3n+2){color:#fff6ea}
.fx14 .floor{position:absolute;left:8%;right:8%;bottom:26%;height:2px;background:#0005}
@keyframes dom{0%,8%{transform:none}24%,74%{transform:rotate(72deg)}86%,100%{transform:none}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #14
