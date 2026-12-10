# 209 · Bento Grid Expand — Bento 格局展開

Hovering a cell of a bento grid enlarges it while the others make room

- Component: Layout & page (`layout`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, Headline & hero
- Style / keywords: Bento 便當盒 格局 網格 展開 放大 特色介紹 Bento Grid Expand Hover Feature 版面 頁面 網頁結構
- Tag: CSS grid
- Example text: "DESIGN BUILD STRATEGY BRAND DATA SOCIAL" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Bento Grid Expand" motion effect: A 3×2 bento-box grid; when the mouse moves over a cell, its column and row grow (column about 2.4× wider, row about 1.8× taller) while the other cells shrink to make room and the whole grid redistributes smoothly, with the enlarged cell's title growing too; leaving restores even sizes. About 0.55 s, ease-in-out. (CSS: container grid-template-columns / rows in fr units, JS rewrites the target column and row's fr on hover, with transitions on grid-template-columns and grid-template-rows)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx209">`, preview text "DESIGN BUILD STRATEGY BRAND DATA SOCIAL". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Bento Grid Expand".

### JavaScript — `FX[209]` from `site/fx.js`

```js
209(s,x,card){const w=el('div','ly-bn');const ws=words(x);const L=[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]];const tiles=L.map(([c,r],i)=>{const t=el('div','ly-bt');t.style.gridArea=`${r+1}/${c+1}`;t.style.background=i%2?'#22242b':`linear-gradient(140deg,${GC[i%5]},${GC[(i+1)%5]})`;t.innerHTML='<b></b>';t.querySelector('b').textContent=ws[i%ws.length];w.append(t);return t});s.append(w);let real=false,k=0;
  const big=i=>{const c=['1fr','1fr','1fr'],r=['1fr','1fr'];if(i!=null){c[L[i][0]]='2.4fr';r[L[i][1]]='1.8fr'}w.style.gridTemplateColumns=c.join(' ');w.style.gridTemplateRows=r.join(' ');tiles.forEach((t,j)=>t.classList.toggle('on',j===i))};
  tiles.forEach((t,i)=>t.addEventListener('pointerenter',()=>{real=true;big(i)}));w.addEventListener('pointerleave',()=>{real=false;big(null)});card._timers.push(setInterval(()=>{if(!real)big(k++%7<6?(k-1)%7:null)},1400))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx209` rules from `site/fx.css`

_No dedicated `.fx209` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #209
