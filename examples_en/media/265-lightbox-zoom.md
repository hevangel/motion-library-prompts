# 265 · Lightbox Zoom — 點圖放大燈箱

Tap a thumbnail and it zooms smoothly from its spot to the center as the background dims

- Component: Image & media (`media`)
- Timing: Switch
- Tech: GSAP
- Uses: UI interaction, Transition
- Style / keywords: 燈箱 lightbox 放大 圖片檢視 相簿 Modal Zoom Gallery Photo Viewer Flip 圖片 媒體
- Tag: Flip
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Lightbox Zoom" motion effect: A row of square thumbnails; tapping one smoothly enlarges it from its position and size to a large size in the center of the screen (about 0.55 s, ease-in-out), while a semi-transparent overlay dims everything else behind it; tapping the large image or the overlay shrinks it smoothly back to its spot in the thumbnail row and fades the overlay. (GSAP Flip: Flip.getState to record the thumbnail → add an “expanded” class (absolutely positioned, centered and larger) → Flip.from; reverse to close; the overlay uses an opacity transition)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx265">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Lightbox Zoom".

### JavaScript — `FX[265]` from `site/fx.js`

```js
265(s,x,card){const w=el('div','md-lb');const ths=[0,1,2,3].map(i=>{const t=el('button','md-th');t.setAttribute('aria-label',TL('放大圖片 ','Enlarge image ')+(i+1));t.innerHTML=mdImg(i);w.append(t);return t});const bd=el('div','md-bd');w.append(bd);s.append(w);let open=null,real=0;
  const close=()=>{if(!open)return;const t=open;open=null;const st=Flip.getState(t);t.classList.remove('big');Flip.from(st,{duration:.5,ease:'power3.inOut',zIndex:5});bd.classList.remove('on')};
  const show=t=>{if(open)return close();open=t;const st=Flip.getState(t);t.classList.add('big');Flip.from(st,{duration:.55,ease:'power3.inOut',zIndex:5});bd.classList.add('on')};
  ths.forEach(t=>t.onclick=()=>{real=Date.now();open===t?close():show(t)});bd.onclick=()=>{real=Date.now();close()};let k=0;
  card._timers.push(setInterval(()=>{if(Date.now()-real<5000)return;open?close():show(ths[k++%4])},1700))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx265` rules from `site/fx.css`

_No dedicated `.fx265` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #265
