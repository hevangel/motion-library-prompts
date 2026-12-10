# 062 · Split Flap — 翻牌

Flips into place like a station departure board

- Component: Text (`text`)
- Timing: Switch
- Tech: CSS
- Uses: Numbers & data
- Style / keywords: 文字切換
- Tag: Retro · Station
- Example text: "ON TIME" (stage background: dark)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Split Flap" motion effect: Each character sits in a split-flap cell (with a divider in the middle) and flips rapidly through random characters like a station departure board, stopping on the right one from left to right; after a pause it flips again. Flips fast; all cells settle in about 1.5 s.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx62">`, preview text "ON TIME". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Split Flap".

### JavaScript — `FX[62]` from `site/fx.js`

```js
62(s,x,card){const tg=chars(x).slice(0,6);const w=el('div','w');const cells=tg.map(()=>{const c=el('div','fl');c.innerHTML='<span></span>';w.append(c);return c});s.append(w);const pool=[...TL('準時延誤出發抵達東西南北甲乙丙丁一二三四五ABC0123','ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789')];let f=0;
  card._timers.push(setInterval(()=>{f=(f+1)%70;cells.forEach((c,i)=>{const stop=12+i*7;if(f<stop){c.firstChild.textContent=pool[Math.floor(Math.random()*pool.length)];c.classList.remove('f');void c.offsetWidth;c.classList.add('f')}else c.firstChild.textContent=tg[i]})},85))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx62` rules from `site/fx.css`

```css
.fx62 .w{display:flex;gap:1.2cqw}
.fx62 .fl{position:relative;width:15cqw;height:18cqw;background:#f4f4f0;color:#111;border-radius:1.2cqw;display:grid;place-items:center;font-weight:900;font-size:12cqw;line-height:1;overflow:hidden}
.fx62 .fl::after{content:"";position:absolute;left:0;right:0;top:50%;height:.3cqw;background:#2b2b2b}
.fx62 .fl.f span{animation:flap .09s}
@keyframes flap{from{transform:rotateX(70deg) scaleY(.6)}to{transform:none}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #62
