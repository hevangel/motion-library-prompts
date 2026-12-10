# 207 · Directional Tabs — 分頁標籤切換

The underline slides to the new tab and content slides in the direction of the switch

- Component: Layout & page (`layout`)
- Timing: Switch
- Tech: GSAP
- Uses: UI interaction, App UI
- Style / keywords: 分頁 頁籤 標籤 tab 切換 方向 內容 Tabs Directional Slide Indicator 版面 頁面 網頁結構
- Tag: GSAP
- Example text: "DESIGN BUILD MARKETING" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Directional Tabs" motion effect: A set of tabs; selecting another tab slides the underline indicator smoothly to it and resizes it to the tab's width, while the content slides in the direction of the switch: moving to a tab on the right, the old content slides out left and fades while the new content slides in from the right; moving left does the opposite, so users sense the tabs' order. About 0.45 s. (GSAP: compare old and new indexes for direction d, the old content goes to xPercent -30×d and fades before removal, the new content comes from xPercent 30×d; the indicator uses offsetLeft / offsetWidth for transform and width)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx207">`, preview text "DESIGN BUILD MARKETING". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Directional Tabs".

### JavaScript — `FX[207]` from `site/fx.js`

```js
207(s,x,card){const ws=words(x).slice(0,3);const w=el('div','ly-tabs');w.innerHTML='<div class="ly-th"><i class="ly-ti"></i></div><div class="ly-tp"></div>';const th=w.firstChild,tp=w.lastChild;const hs=ws.map(v=>{const b=el('button');b.textContent=v;th.append(b);return b});s.append(w);let cur=0,real=0;
  const panel=i=>{const p=el('div','ly-pn');p.innerHTML='<b></b><i class="ly-bl"></i><i class="ly-bl s"></i><div class="ly-gr"><i></i><i></i><i></i></div>';p.querySelector('b').textContent=ws[i]+TL(' 的內容',' content');p.querySelectorAll('.ly-gr i').forEach((e,j)=>e.style.background=GC[(i+j)%5]);return p};
  tp.append(panel(0));const ind=th.querySelector('.ly-ti');const mv=i=>{ind.style.width=hs[i].offsetWidth+'px';ind.style.transform=`translateX(${hs[i].offsetLeft}px)`;hs.forEach((h,j)=>h.classList.toggle('on',j===i))};requestAnimationFrame(()=>mv(0));
  const go=i=>{if(i===cur)return;const d=i>cur?1:-1;const old=tp.firstChild,nw=panel(i);tp.append(nw);gsap.to(old,{xPercent:-30*d,opacity:0,duration:.35,ease:'power2.in',onComplete:()=>old.remove()});gsap.fromTo(nw,{xPercent:30*d,opacity:0},{xPercent:0,opacity:1,duration:.45,ease:'power3.out',delay:.15});mv(i);cur=i};
  hs.forEach((h,i)=>h.onclick=()=>{real=Date.now();go(i)});card._timers.push(setInterval(()=>{if(Date.now()-real>4000)go((cur+1)%hs.length)},1700))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx207` rules from `site/fx.css`

_No dedicated `.fx207` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #207
