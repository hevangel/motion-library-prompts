# 306 · Stack to Grid — 照片堆展開

A messy pile of photos arranges into a neat grid on tap, and back into a pile

- Component: Card & group (`card`)
- Timing: Switch
- Tech: GSAP
- Uses: UI interaction, Headline & hero
- Style / keywords: 照片 堆疊 展開 網格 相簿 整理 Photo Pile Stack To Grid Spread Flip 卡片 群組
- Tag: Flip
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Stack to Grid" motion effect: A messy pile of photos (each with wide borders, tilted at random angles, stacked in the center): tapping sends the photos one after another (about 0.04 s apart) gliding into a neat 3 × 2 grid and straightening out; tapping again flies them back into a messy pile. About 0.7 s, ease-in-out. (GSAP Flip: Flip.getState(photos) → switch the container's class (from an absolutely positioned pile to a grid layout with rotation reset) → Flip.from(state, {absolute:true, stagger:.04}))
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx306">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Stack to Grid".

### JavaScript — `FX[306]` from `site/fx.js`

```js
306(s,x,card){const w=el('div','cg-sg2');const cs=[0,1,2,3,4,5].map(i=>{const c=el('div','cg-ph');c.innerHTML=mdImg(i);c.style.setProperty('--r',((i*37)%25-12)+'deg');w.append(c);return c});const lb=el('div','cg-lb',TL('點一下展開','Tap to spread'));s.append(w,lb);let open=false,real=0;
  const tog=()=>{const st=Flip.getState(cs);open=!open;w.classList.toggle('open',open);lb.textContent=open?TL('點一下收起','Tap to stack'):TL('點一下展開','Tap to spread');Flip.from(st,{duration:.7,ease:'power3.inOut',stagger:.04,absolute:true})};
  w.onclick=()=>{real=Date.now();tog()};card._timers.push(setInterval(()=>{if(Date.now()-real>5000)tog()},2400))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx306` rules from `site/fx.css`

_No dedicated `.fx306` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #306
