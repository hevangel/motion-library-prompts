# 311 · Push Navigation — 推入換頁

Tapping a list item pushes a new page in from the right as the old one recedes left; back reverses it

- Component: Layout & page (`layout`)
- Timing: Switch
- Tech: GSAP
- Uses: Transition, App UI
- Style / keywords: 推入 換頁 返回 導覽 iOS 堆疊 Push Pop Navigation Stack Page Transition App 版面 頁面
- Tag: GSAP
- Example text: "SETTINGS NOTIFICATIONS PRIVACY ABOUT" (stage background: dark)
- Added: 2026-10-21

**AI prompt (site copy format):**

```text
"Push Navigation" motion effect: Simulated app page-stack navigation: tapping an item in a list pushes a detail page in from the right (with a shadow on its left), while the list page moves left about 30% and darkens as if covered by the new page; tapping “‹ Back” at the top left reverses it: the detail page exits to the right and the list page moves back and brightens. About 0.5 s, ease-in-out. (GSAP: new page xPercent 100 → 0, old page xPercent 0 → −30 with filter: brightness(.6); the reverse on back)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx311">`, preview text "SETTINGS NOTIFICATIONS PRIVACY ABOUT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Push Navigation".

### JavaScript — `FX[311]` from `site/fx.js`

```js
311(s,x,card){const f=lyPage(s);const ws=words(x);const vw=el('div','pg-vw');vw.innerHTML=TL('<div class="pg-p a"><ul></ul></div><div class="pg-p b"><button class="pg-back">‹ 返回</button><div class="pg-hero">','<div class="pg-p a"><ul></ul></div><div class="pg-p b"><button class="pg-back">‹ Back</button><div class="pg-hero">')+mdImg(2)+'</div><b></b><i class="ly-bl"></i><i class="ly-bl s"></i></div>';const ul=vw.querySelector('ul');ws.slice(0,4).forEach((t,i)=>{const li=el('li');li.innerHTML='<i></i><b></b><span>›</span>';li.querySelector('b').textContent=t;ul.append(li)});f.append(vw);
  const A=vw.querySelector('.a'),B=vw.querySelector('.b'),bt=B.querySelector('b');let inB=false,busy=false,real=0;gsap.set(B,{xPercent:100});
  const push=t=>{if(busy||inB)return;busy=true;inB=true;bt.textContent=t;gsap.timeline({onComplete:()=>busy=false}).to(A,{xPercent:-30,filter:'brightness(.6)',duration:.5,ease:'power3.inOut'},0).to(B,{xPercent:0,duration:.5,ease:'power3.inOut'},0)};
  const pop=()=>{if(busy||!inB)return;busy=true;inB=false;gsap.timeline({onComplete:()=>busy=false}).to(A,{xPercent:0,filter:'brightness(1)',duration:.45,ease:'power3.inOut'},0).to(B,{xPercent:100,duration:.45,ease:'power3.inOut'},0)};
  ul.querySelectorAll('li').forEach(li=>li.onclick=()=>{real=Date.now();push(li.querySelector('b').textContent)});B.querySelector('.pg-back').onclick=()=>{real=Date.now();pop()};let k=0;
  card._timers.push(setInterval(()=>{if(Date.now()-real<5000)return;inB?pop():push(ws[k++%ws.length])},1700))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx311` rules from `site/fx.css`

_No dedicated `.fx311` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #311
