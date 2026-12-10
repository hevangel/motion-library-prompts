# 219 · Masonry Cascade — 瀑布流依序落下

Masonry cards of varying heights drop into place row by row with a slight tilt

- Component: Card & group (`card`)
- Timing: Enter
- Tech: GSAP
- Uses: UI interaction, Headline & hero
- Style / keywords: 瀑布流 masonry Pinterest 圖庫 進場 落下 Masonry Grid Cascade Gallery 卡片 群組
- Tag: Stagger
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Masonry Cascade" motion effect: A masonry gallery entrance: three columns of cards with varying heights drop one by one from about 30px above in reading order (top to bottom, left to right), each with a slight random rotation and fading in, bouncing a little as it lands (about 0.09 s apart), as if the gallery were laid out piece by piece. (GSAP: sort cards by row and column index, then stagger 0.09, fromTo y:-30 / opacity:0 / rotation:random(-6,6) → 0, ease back.out(1.4); on a real site lay it out with CSS columns or a masonry library)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx219">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Masonry Cascade".

### JavaScript — `FX[219]` from `site/fx.js`

```js
219(s){const H=[[14,9,12],[10,13,8],[12,8,11]];const w=el('div','kd-ms');const items=[];H.forEach((col,ci)=>{const c=el('div','kd-mc');col.forEach((h,ri)=>{const it=el('i');it.style.height=h+'cqw';it.style.background=`linear-gradient(150deg,${GC[(ci+ri)%5]},${GC[(ci+ri+2)%5]})`;c.append(it);items.push([it,ri,ci])});w.append(c)});s.append(w);
  const ord=items.sort((a,b)=>a[1]-b[1]||a[2]-b[2]).map(a=>a[0]);gsap.timeline({repeat:-1,repeatDelay:.4}).fromTo(ord,{y:-30,opacity:0,rotation:()=>gsap.utils.random(-6,6)},{y:0,opacity:1,rotation:0,duration:.6,ease:'back.out(1.4)',stagger:.09}).to(ord,{opacity:0,y:10,duration:.4,stagger:.03},'+=1.6')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx219` rules from `site/fx.css`

_No dedicated `.fx219` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #219
