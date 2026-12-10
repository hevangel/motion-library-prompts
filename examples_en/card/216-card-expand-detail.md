# 216 · Card Expand Detail — 卡片展開詳情

Clicking a card smoothly expands it into a detail panel as the others fade

- Component: Card & group (`card`)
- Timing: Switch
- Tech: GSAP
- Uses: UI interaction, Transition
- Style / keywords: 卡片 展開 詳情 放大 共享元素 shared element transition Expand Detail Flip 卡片 群組
- Tag: Flip
- Example text: "ALPHA BETA GAMMA DELTA" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Card Expand Detail" motion effect: A row of portfolio cards; clicking one smoothly expands it from its position and size into a detail panel filling the whole area (large image on the left, title and description on the right) while the other cards fade out; the text inside fades in around the end of the expansion. Clicking again shrinks it back and the other cards fade back in. About 0.6 s, ease-in-out. (GSAP Flip: Flip.getState to record all cards → toggle the expanded card's class (absolutely positioned to fill the container with the new layout) → Flip.from, with nested:true so inner elements transform too)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx216">`, preview text "ALPHA BETA GAMMA DELTA". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Card Expand Detail".

### JavaScript — `FX[216]` from `site/fx.js`

```js
216(s,x,card){const ws=words(x);const g=el('div','kd-xg');const cs=[...Array(4)].map((_,i)=>{const c=el('div','kd-xc');c.innerHTML='<i class="kd-xi"></i><b></b><div class="kd-xd"><em></em><em></em><em class="s"></em></div>';c.querySelector('.kd-xi').style.background=`linear-gradient(140deg,${GC[i%5]},${GC[(i+2)%5]})`;c.querySelector('b').textContent=ws[i%ws.length];g.append(c);return c});s.append(g);let open=null,real=0,k=0;
  const tog=c=>{const st=Flip.getState(cs);if(open){open.classList.remove('big');g.classList.remove('has');open=open===c?null:c}else open=c;if(open){open.classList.add('big');g.classList.add('has')}Flip.from(st,{duration:.6,ease:'power3.inOut',absolute:true,nested:true});if(open)gsap.fromTo(open.querySelectorAll('.kd-xd em'),{opacity:0,y:8},{opacity:1,y:0,stagger:.06,delay:.35,duration:.35})};
  cs.forEach(c=>c.onclick=()=>{real=Date.now();tog(c)});card._timers.push(setInterval(()=>{if(Date.now()-real<4000)return;tog(open?open:cs[k++%4])},1600))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx216` rules from `site/fx.css`

_No dedicated `.fx216` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #216
