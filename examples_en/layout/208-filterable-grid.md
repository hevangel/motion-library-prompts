# 208 · Filterable Grid — 作品篩選重排

Switching categories shrinks away items that don't match as the rest smoothly fill in

- Component: Layout & page (`layout`)
- Timing: Switch
- Tech: GSAP
- Uses: UI interaction
- Style / keywords: 篩選 分類 作品集 格狀 重排 補位 Filter Grid Portfolio Isotope Reflow Flip 版面 頁面 網頁結構
- Tag: Flip
- Example text: "BRAND WEB ILLUSTRATION" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Filterable Grid" motion effect: Category tabs above a portfolio (All / Brand / Web / Illustration); choosing a category shrinks and fades the items that don't match while the matching items glide from their old positions into the new layout to fill the gaps, and reappearing items grow and fade in; the selected tab switches to its active state. About 0.6 s. (GSAP: Flip.getState to record all cards → toggle display → Flip.from with absolute:true, using onEnter / onLeave for the scale-and-fade in and out)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx208">`, preview text "BRAND WEB ILLUSTRATION". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Filterable Grid".

### JavaScript — `FX[208]` from `site/fx.js`

```js
208(s,x,card){const cats=words(x).slice(0,3);const w=el('div','ly-fw');w.innerHTML='<div class="ly-fc"></div><div class="ly-fg"></div>';const fc=w.firstChild,fg=w.lastChild;const all=[TL('全部','All'),...cats];const chs=all.map(v=>{const b=el('button');b.textContent=v;fc.append(b);return b});
  const tiles=[...Array(9)].map((_,i)=>{const t=el('div','ly-ft');t.dataset.c=cats[i%cats.length];t.style.background=`linear-gradient(140deg,${GC[i%3]},${GC[(i%3)+2]})`;t.innerHTML='<span></span>';t.querySelector('span').textContent=cats[i%cats.length];fg.append(t);return t});s.append(w);let k=0,real=0;
  const go=i=>{chs.forEach((b,j)=>b.classList.toggle('on',j===i));const st=Flip.getState(tiles);tiles.forEach(t=>t.style.display=(i===0||t.dataset.c===all[i])?'':'none');Flip.from(st,{duration:.6,ease:'power2.inOut',scale:true,absolute:true,onEnter:e=>gsap.fromTo(e,{opacity:0,scale:.6},{opacity:1,scale:1,duration:.5}),onLeave:e=>gsap.to(e,{opacity:0,scale:.6,duration:.4})})};
  chs.forEach((b,i)=>b.onclick=()=>{real=Date.now();go(i)});go(0);card._timers.push(setInterval(()=>{if(Date.now()-real>4000)go(++k%all.length)},1900))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx208` rules from `site/fx.css`

_No dedicated `.fx208` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #208
