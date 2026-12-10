# 206 · Accordion FAQ — 手風琴問答

Opening a question smoothly expands the answer and turns + into ×, closing the others

- Component: Layout & page (`layout`)
- Timing: Hover & click, Switch
- Tech: CSS
- Uses: UI interaction, Numbers & data
- Style / keywords: 手風琴 常見問題 FAQ 展開 收合 摺疊 Accordion Collapse Expand Details 版面 頁面 網頁結構
- Tag: grid-template-rows
- Example text: "Ordering? Shipping? Returns?" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Accordion FAQ" motion effect: An FAQ list with a plus sign to the right of each question; opening one smoothly expands the answer's height from 0 to its content height (instead of popping in instantly) while the plus rotates 135° into an ×, and any other open question collapses at the same time, so only one is open at once. About 0.45 s, ease-in-out. (CSS: the answer wrapper display:grid with a grid-template-rows:0fr → 1fr transition, inner overflow:hidden; the plus is two lines rotated; details/summary with JS also works)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx206">`, preview text "Ordering? Shipping? Returns?". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Accordion FAQ".

### JavaScript — `FX[206]` from `site/fx.js`

```js
206(s,x,card){const ws=words(x);const w=el('div','ly-acc');const its=ws.slice(0,3).map(v=>{const it=el('div','ly-ai');it.innerHTML='<button><span></span><i></i></button><div class="ly-ab"><div><em></em><em class="s"></em></div></div>';it.querySelector('span').textContent=v;w.append(it);return it});s.append(w);let real=0,k=0;
  const open=i=>its.forEach((it,j)=>it.classList.toggle('on',j===i&&!it.classList.contains('on')));its.forEach((it,i)=>it.querySelector('button').onclick=()=>{real=Date.now();open(i)});
  card._timers.push(setInterval(()=>{if(Date.now()-real>4000)open(k++%3)},1600))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx206` rules from `site/fx.css`

_No dedicated `.fx206` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #206
