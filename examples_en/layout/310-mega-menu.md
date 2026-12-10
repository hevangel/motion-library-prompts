# 310 · Mega Menu — 大型下拉選單

Hovering a nav item opens a big multi-column menu below, the columns sliding in turn

- Component: Layout & page (`layout`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction
- Style / keywords: 大型選單 下拉 導覽列 多欄 mega menu Dropdown Navigation Header 版面 頁面
- Tag: CSS transition
- Example text: "BRANDING WEB MOTION SOCIAL CASES GUIDES" (stage background: dark)
- Added: 2026-10-21

**AI prompt (site copy format):**

```text
"Mega Menu" motion effect: A site nav bar: when the mouse moves onto “Products”, a full-width large menu panel opens below it (sliding down from slightly above and fading in), split into three columns: two lists of links with small icons and one featured image card; the three columns slide up in turn (about 0.06 s apart); leaving the nav area closes the panel. (CSS: the panel defaults to opacity 0, translateY(−8px), pointer-events:none and restores on parent :hover or .open; each column has a transition-delay so they appear in order)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx310">`, preview text "BRANDING WEB MOTION SOCIAL CASES GUIDES". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Mega Menu".

### JavaScript — `FX[310]` from `site/fx.js`

```js
310(s,x,card){const f=lyPage(s,true);const ws=words(x);const nav=el('div','pg-mn');nav.innerHTML=TL('<span class="pg-mi">產品 ▾</span><span>方案</span><span>關於</span>','<span class="pg-mi">Products ▾</span><span>Pricing</span><span>About</span>');const pn=el('div','pg-mp');pn.innerHTML=[0,1,2].map(c=>'<div class="pg-mc"><small>'+[TL('服務','Services'),TL('資源','Resources'),TL('精選','Featured')][c]+'</small>'+(c<2?[0,1,2].map(r=>'<p><i></i><b></b></p>').join(''):'<div class="pg-mf">'+mdImg(1)+'</div>')+'</div>').join('');pn.querySelectorAll('p b').forEach((b,i)=>b.textContent=ws[i%ws.length]);f.querySelector('.ly-bar').append(nav);f.append(pn);
  const mi=nav.querySelector('.pg-mi');let real=0;const open=o=>f.classList.toggle('pg-open',o);mi.addEventListener('pointerenter',()=>{real=Date.now();open(true)});f.addEventListener('pointerleave',()=>open(false));pn.addEventListener('pointerenter',()=>real=Date.now());
  card._timers.push(setInterval(()=>{if(Date.now()-real>5000)open(!f.classList.contains('pg-open'))},1800))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx310` rules from `site/fx.css`

_No dedicated `.fx310` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #310
