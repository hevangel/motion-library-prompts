# 103 · Direction-aware Fill Button — 游標擴散填滿按鈕

Fills from where the mouse enters and retracts toward where it leaves

- Component: Button (`button`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, Emphasis
- Style / keywords: 按鈕 hover 方向感知 擴散 填色 漣漪 從滑鼠位置 Direction Aware Hover Fill Ripple Button CTA
- Tag: CSS + JS
- Example text: "CONTACT US" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Direction-aware Fill Button" motion effect: An outlined pill button. On mouse enter, an accent-colored circle grows from the exact point where the cursor entered the button until it fills the whole button, and the text switches to a color that contrasts with the fill. On mouse leave, the circle shrinks away toward the point where the cursor exited, so the color retracts in the direction you leave. About 0.55 s, ease-in-out. (How: button overflow:hidden; on pointerenter / pointerleave use getBoundingClientRect to get the cursor position within the button, write it to CSS variables --x, --y; the circle's diameter is twice the distance to the farthest corner so it always covers; the circle transitions transform:scale(0→1))
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx103">`, preview text "CONTACT US". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Direction-aware Fill Button".

### JavaScript — `FX[103]` from `site/fx.js`

```js
103(s,x,card){const b=el('button','fbtn');b.setAttribute('aria-label',x);b.style.fontSize=Math.min(5,40/chars(x).length)+'cqw';const f=el('span','fl');const t=el('span','ft2');t.textContent=x;b.append(f,t);
  const cur=el('div','vcur');cur.style.transition='transform .35s ease,opacity .2s';cur.innerHTML='<svg viewBox="0 0 24 24"><path d="M3 2l17 9-7.5 2L9 20z" fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/></svg>';s.append(b,cur);
  // 把圓心設在進入（或離開）的位置，半徑取到最遠的角，保證能蓋滿整顆按鈕
  const at=(px,py,on)=>{const W=b.offsetWidth,H=b.offsetHeight,r=Math.hypot(Math.max(px,W-px),Math.max(py,H-py));b.style.setProperty('--x',px+'px');b.style.setProperty('--y',py+'px');b.style.setProperty('--r',r*2+'px');b.classList.toggle('on',on)};
  const rel=e=>{const r=b.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};let real=false,on=false;
  b.addEventListener('pointerenter',e=>{real=true;cur.style.opacity=0;at(...rel(e),true)});b.addEventListener('pointerleave',e=>{at(...rel(e),false);real=false;on=false;cur.style.opacity=''});
  // 示範：游標從按鈕隨機一邊進來、再從另一邊出去
  const edge=()=>{const W=b.offsetWidth,H=b.offsetHeight,k=Math.floor(Math.random()*4),r=Math.random();return[[0,r*H],[W,r*H],[r*W,0],[r*W,H]][k]};
  card._timers.push(setInterval(()=>{if(real)return;const[px,py]=edge();on=!on;cur.style.transform=`translate(${b.offsetLeft+px}px,${b.offsetTop+py}px)`;setTimeout(()=>{if(!real)at(px,py,on)},350)},1400))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx103` rules from `site/fx.css`

_No dedicated `.fx103` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #103
