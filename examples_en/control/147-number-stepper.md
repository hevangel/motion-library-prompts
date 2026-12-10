# 147 · Number Stepper — 數量步進器

The buttons respond and the number rolls up or down

- Component: Form & control (`control`)
- Timing: Hover & click, Switch
- Tech: CSS
- Uses: App UI, UI interaction, Numbers & data
- Style / keywords: 數量 加減 步進器 購物車 計數 Stepper Counter Quantity Plus Minus Cart App 手機 行動裝置 微互動 Mobile App Micro-interaction
- Tag: Stepper
- Example text: "QUANTITY" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Number Stepper" motion effect: A cart quantity selector: round minus and plus buttons on either side with the number in the middle. Pressing a button shrinks it and switches it to the accent color as feedback, and the number rolls in that direction: when adding, the old number slides out the top and the new one in from below; when subtracting, the reverse; about 0.3 s. At the minimum or maximum the number stops changing. (CSS: number container overflow:hidden, old and new numbers enter/exit with translateY ±100% keyframes, remove the old element afterward)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx147">`, preview text "QUANTITY". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Number Stepper".

### JavaScript — `FX[147]` from `site/fx.js`

```js
147(s,x,card){const w=el('div','stw');w.innerHTML=TL('<span class="sl2"></span><div class="stp2"><button aria-label="減少">−</button><div class="nv2"><b>1</b></div><button aria-label="增加">+</button></div>','<span class="sl2"></span><div class="stp2"><button aria-label="Decrease">−</button><div class="nv2"><b>1</b></div><button aria-label="Increase">+</button></div>');w.querySelector('.sl2').textContent=x;s.append(w);
  const box=w.querySelector('.nv2'),[m,p]=w.querySelectorAll('button');let n=1,real=0,dir=1;
  const set=(d,btn)=>{btn.classList.add('pr');setTimeout(()=>btn.classList.remove('pr'),150);const nn=Math.max(0,Math.min(9,n+d));if(nn===n)return;const o=box.lastChild;const nb=el('b',d>0?'in-up':'in-dn');nb.textContent=nn;o.className=d>0?'out-up':'out-dn';box.append(nb);setTimeout(()=>o.remove(),300);n=nn};
  m.onclick=()=>{real=Date.now();set(-1,m)};p.onclick=()=>{real=Date.now();set(1,p)};card._timers.push(setInterval(()=>{if(Date.now()-real<3000)return;if(n>=4)dir=-1;if(n<=1)dir=1;set(dir,dir>0?p:m)},900))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx147` rules from `site/fx.css`

_No dedicated `.fx147` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #147
