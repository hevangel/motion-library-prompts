# 167 · Sliding Nav Highlight — 選單滑塊跟隨

Hovering menu items slides a pill highlight to that item

- Component: Layout & page (`layout`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 選單 導覽 滑塊 膠囊 highlight 跟隨 nav pill hover indicator tabs hover 懸停 滑鼠移入 滑過 互動
- Tag: CSS + JS
- Example text: "HOME WORK SERVICES BLOG CONTACT" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Sliding Nav Highlight" motion effect: A pill-shaped nav bar; when the mouse moves onto an item, a pill-shaped background slider glides over from its current position and resizes to fit that item, while the text switches to a color that contrasts with the slider; when the mouse leaves the whole menu, the slider returns to the current page's item. About 0.4 s with a tiny overshoot. (How: on pointerenter read the item's offsetLeft and offsetWidth and set the slider's translateX and width, transition cubic-bezier(.2,.9,.3,1.1))
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx167">`, preview text "HOME WORK SERVICES BLOG CONTACT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Sliding Nav Highlight".

### JavaScript — `FX[167]` from `site/fx.js`

```js
167(s,x,card){const n=el('nav','npw');const pill=el('i','npl');n.append(pill);const its=words(x).slice(0,5).map(v=>{const a=el('span','npi');a.textContent=v;n.append(a);return a});s.append(n);let real=false,k=0;
  const go=i=>{const a=its[i];pill.style.width=a.offsetWidth+'px';pill.style.transform=`translateX(${a.offsetLeft}px)`;its.forEach(o=>o.classList.toggle('on',o===a))};
  its.forEach((a,i)=>a.addEventListener('pointerenter',()=>{real=true;go(i)}));n.addEventListener('pointerleave',()=>{real=false;go(0)});requestAnimationFrame(()=>go(0));card._timers.push(setInterval(()=>{if(!real)go(++k%its.length)},1000))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx167` rules from `site/fx.css`

_No dedicated `.fx167` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #167
