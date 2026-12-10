# 309 · Step Progress — 步驟進度條

Step dots above a multi-step form: done steps check off, the current one grows and the line fills

- Component: Layout & page (`layout`)
- Timing: Switch
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 步驟 進度 多步驟 表單 結帳 精靈 Stepper Multi Step Form Wizard Progress Checkout 版面 頁面
- Tag: CSS transition
- Example text: "ACCOUNT DETAILS PAYMENT DONE" (stage background: dark)
- Added: 2026-10-21

**AI prompt (site copy format):**

```text
"Step Progress" motion effect: A step indicator above a multi-step form (e.g. sign-up or checkout): a row of round step numbers joined by a line; completed steps fill in and show a check that springs in, the current step's ring lights up and grows slightly, and upcoming steps stay faint; the connector's fill length extends smoothly with the steps; “Back / Next” buttons sit below. (CSS: the connector's inner layer transform:scaleX(current index / (total − 1)) with a 0.5 s transition; steps switch styles with .done / .on classes, the check uses scale 0 → 1 keyframes)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx309">`, preview text "ACCOUNT DETAILS PAYMENT DONE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Step Progress".

### JavaScript — `FX[309]` from `site/fx.js`

```js
309(s,x,card){const ws=words(x).slice(0,4);const w=el('div','pg-st');w.innerHTML='<div class="pg-sl"><i></i></div>'+ws.map((t,i)=>`<div class="pg-sp"><b>${i+1}</b><span></span></div>`).join('')+TL('<div class="pg-sb"><button class="pv">上一步</button><button class="nx">下一步</button></div>','<div class="pg-sb"><button class="pv">Back</button><button class="nx">Next</button></div>');w.querySelectorAll('.pg-sp span').forEach((sp,i)=>sp.textContent=ws[i]);s.append(w);
  const ps=[...w.querySelectorAll('.pg-sp')],fill=w.querySelector('.pg-sl i');let cur=0,real=0;const go=i=>{cur=Math.max(0,Math.min(ps.length-1,i));ps.forEach((p,j)=>{p.classList.toggle('done',j<cur);p.classList.toggle('on',j===cur)});fill.style.transform=`scaleX(${cur/(ps.length-1)})`};go(0);
  w.querySelector('.nx').onclick=()=>{real=Date.now();go(cur+1)};w.querySelector('.pv').onclick=()=>{real=Date.now();go(cur-1)};card._timers.push(setInterval(()=>{if(Date.now()-real>5000)go(cur===ps.length-1?0:cur+1)},1300))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx309` rules from `site/fx.css`

_No dedicated `.fx309` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #309
