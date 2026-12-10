# 300 · Selectable Cards — 多選卡片

Selecting cards shows a border and check, and an “N selected” action bar pops up at the bottom

- Component: Card & group (`card`)
- Timing: Switch
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 選取 多選 勾選 卡片 操作列 Selectable Cards Multi Select Checkbox Action Bar 卡片 群組
- Tag: JS + CSS
- Example text: "BEACH FOREST NIGHT AFTERNOON" (stage background: dark)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Selectable Cards" motion effect: A row of multi-select image cards: tapping a card adds an accent border around it and shrinks it slightly, the image zooms a little inside its frame, and the round checkbox at the top right fills and draws a check (with a bounce); whenever anything is selected, a pill-shaped action bar pops up from the bottom of the screen showing “N selected” (the number rolls when it changes) and a “Next →” button; deselecting everything slides the bar back out of view. (JS toggles aria-pressed; CSS changes the border, scale and the check's stroke-dashoffset by [aria-pressed=true]; the bar transitions translateY and opacity)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx300">`, preview text "BEACH FOREST NIGHT AFTERNOON". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Selectable Cards".

### JavaScript — `FX[300]` from `site/fx.js`

```js
300(s,x,card){const ws=words(x);const w=el('div','cg-sw');w.innerHTML=TL('<div class="cg-sg"></div><div class="cg-bar"><b>已選 <span>0</span> 項</b><button>下一步 →</button></div>','<div class="cg-sg"></div><div class="cg-bar"><b><span>0</span> selected</b><button>Next →</button></div>');const sg=w.querySelector('.cg-sg'),bar=w.querySelector('.cg-bar'),cnt=bar.querySelector('span');
  const cs=[0,1,2,3].map(i=>{const c=el('button','cg-sc');c.setAttribute('aria-pressed','false');c.innerHTML=mdImg(i)+'<i class="cg-ck"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg></i><b></b>';c.querySelector('b').textContent=ws[i%ws.length];c.onclick=()=>{real=Date.now();tog(c)};sg.append(c);return c});s.append(w);let real=0;
  const tog=c=>{const on=c.getAttribute('aria-pressed')!=='true';c.setAttribute('aria-pressed',on);const n=cs.filter(x=>x.getAttribute('aria-pressed')==='true').length;cnt.textContent=n;bar.classList.toggle('on',n>0);gsap.fromTo(cnt,{y:on?'-60%':'60%',opacity:0},{y:0,opacity:1,duration:.3,ease:'back.out(3)'})};
  card._timers.push(setInterval(()=>{if(Date.now()-real<5000)return;tog(cs[Math.floor(Math.random()*4)])},1100))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx300` rules from `site/fx.css`

_No dedicated `.fx300` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #300
