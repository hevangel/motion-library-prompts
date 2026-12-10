# 049 · Vertical Typography — 直書逆走

Vertical text flows in opposite directions

- Component: Background (`bg`)
- Timing: Idle loop
- Tech: CSS
- Uses: Background decor
- Style / keywords: 流動背景
- Tag: East Asian · Still & motion
- Example text: "SILENCE" (stage background: acc)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Vertical Typography" motion effect: Several columns of vertical text alternate between wide and narrow, with neighboring columns flowing in opposite directions, one up and one down, in a serif face. Wide columns move slowly (about 11 s), narrow ones fast (about 6 s), an East Asian mix of stillness and motion.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage acc fx49">`, preview text "SILENCE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Vertical Typography".

### JavaScript — `FX[49]` from `site/fx.js`

```js
49(s,x){const c=el('div','cols');for(let i=0;i<6;i++){const e=el('div','col'+(i%2?' rev':''));const w=i%2?TL('疾走','DASH'):x;e.innerHTML=chars(rep(w+'　',8)).join('<br>');e.style.fontSize=(i%2?5:9)+'cqw';e.style.setProperty('--dur',(i%2?6:11)+'s');c.append(e)}s.append(c)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx49` rules from `site/fx.css`

```css
.fx49 .cols{position:absolute;inset:0;display:flex;justify-content:space-around;overflow:hidden}
.fx49 .col{align-self:flex-start;text-align:center;font-family:"Noto Serif TC",serif;font-weight:900;color:#111;line-height:1;white-space:nowrap;animation:mqv var(--dur) linear infinite}
.fx49 .col.rev{animation-direction:reverse}
@keyframes mqv{to{transform:translateY(-50%)}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #49
