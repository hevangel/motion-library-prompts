# 322 · Organic Blob — 有機流動色塊

A soft, irregular blob keeps slowly changing shape, with a faint shadow behind it

- Component: Shape & SVG (`shape`)
- Timing: Idle loop
- Tech: CSS
- Uses: Background decor, Headline & hero, Emphasis
- Style / keywords: 有機 色塊 斑點 流動 變形 液態 Blob Organic Shape Morph Liquid 圖形 SVG
- Tag: JS + SVG
- Example text: "Blob" (stage background: dark)
- Added: 2026-10-21

**AI prompt (site copy format):**

```text
"Organic Blob" motion effect: An organic, irregular blob (like soft liquid or jelly) whose edges are driven by several sine waves of different frequencies, so it keeps slowly changing shape and never repeats; behind it a slightly larger, fainter shadow of the same color morphs to a different rhythm for depth; text sits in the middle of the blob. (JS requestAnimationFrame: 8 control points around a circle, radius = base + sum of several sin(time + index × phase), converted to a smooth cubic Bézier curve with Catmull-Rom and written to the path's d)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx322">`, preview text "Blob". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Organic Blob".

### JavaScript — `FX[322]` from `site/fx.js`

```js
322(s,x,card){const w=el('div','sv-blw');w.innerHTML='<svg viewBox="-60 -60 120 120"><path class="b2"/><path class="b1"/></svg>';const t=T(x,Math.min(11,50/chars(x).length));t.classList.add('sv-blt');w.append(t);s.append(w);const [p2,p1]=w.querySelectorAll('path');
  const shape=(t,R,seed)=>{const N=8,pts=[];for(let i=0;i<N;i++){const a=i/N*Math.PI*2,r=R+R*.16*Math.sin(t*1.1+i*1.7+seed)+R*.1*Math.sin(t*.7+i*2.9+seed*2);pts.push([Math.cos(a)*r,Math.sin(a)*r])}
    let d='';for(let i=0;i<N;i++){const p0=pts[(i-1+N)%N],a=pts[i],b=pts[(i+1)%N],c=pts[(i+2)%N];if(!i)d+=`M${a[0].toFixed(1)},${a[1].toFixed(1)}`;d+=`C${(a[0]+(b[0]-p0[0])/6).toFixed(1)},${(a[1]+(b[1]-p0[1])/6).toFixed(1)} ${(b[0]-(c[0]-a[0])/6).toFixed(1)},${(b[1]-(c[1]-a[1])/6).toFixed(1)} ${b[0].toFixed(1)},${b[1].toFixed(1)}`}return d+'Z'};
  ticks.set(card,t=>{p1.setAttribute('d',shape(t,40,0));p2.setAttribute('d',shape(t*.8,46,3))})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx322` rules from `site/fx.css`

_No dedicated `.fx322` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #322
