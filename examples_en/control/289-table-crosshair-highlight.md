# 289 · Table Crosshair Highlight — 表格十字高亮

Hovering a table cell faintly lights its row and column and enlarges the cell

- Component: Form & control (`control`)
- Timing: Hover & click
- Tech: CSS
- Uses: Numbers & data, UI interaction
- Style / keywords: 表格 資料 列 欄 高亮 十字 Table Row Column Highlight Crosshair Hover Data hover 懸停 滑過
- Tag: JS + CSS
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Table Crosshair Highlight" motion effect: A data table: hovering a cell faintly lights its entire row and column into a crosshair, and the pointed cell fills with the accent color, its text bolds and grows slightly, making it quick to match row and column headers; moving to another cell moves the crosshair, and leaving the table restores everything. (JS: on pointerover find the td's cellIndex and its tr, and add classes; CSS: .row and .col use a very faint semi-transparent background, the pointed cell an accent background + scale(1.12), transition 0.25 s)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx289">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Table Crosshair Highlight".

### JavaScript — `FX[289]` from `site/fx.js`

```js
289(s,x,card){const t=el('table','ho-tb');const H=['',TL('一月','Jan'),TL('二月','Feb'),TL('三月','Mar'),TL('四月','Apr')],R=[[TL('網站','Web'),42,58,61,77],['App',31,36,52,49],[TL('商店','Store'),18,24,29,41]];t.innerHTML='<thead><tr>'+H.map(h=>`<th>${h}</th>`).join('')+'</tr></thead><tbody>'+R.map(r=>'<tr>'+r.map((v,i)=>i?`<td>${v}</td>`:`<th>${v}</th>`).join('')+'</tr>').join('')+'</tbody>';s.append(t);
  const cells=[...t.querySelectorAll('td')];const set=td=>{t.querySelectorAll('.r,.c,.x').forEach(e=>e.classList.remove('r','c','x'));if(!td)return;const ci=td.cellIndex;td.parentElement.classList.add('r');t.querySelectorAll('tr').forEach(tr=>tr.children[ci]&&tr.children[ci].classList.add('c'));td.classList.add('x')};
  let real=false,k=0;t.addEventListener('pointerover',e=>{real=true;set(e.target.closest('td'))});t.addEventListener('pointerleave',()=>{real=false;set(null)});card._timers.push(setInterval(()=>{if(!real)set(cells[(k=(k+5)%cells.length)])},900))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx289` rules from `site/fx.css`

_No dedicated `.fx289` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #289
