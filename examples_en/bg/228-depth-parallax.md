# 228 · Depth Parallax — 景深視差圖層

Three layers of shapes move opposite the cursor by different amounts for depth

- Component: Background (`bg`)
- Timing: Hover & click
- Tech: CSS
- Uses: Headline & hero, Background decor
- Style / keywords: 視差 景深 圖層 立體 滑鼠 游標 Mouse Parallax Depth Layers 3D Hero 背景 氛圍
- Tag: JS parallax
- Example text: "Depth" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Depth Parallax" motion effect: A hero background made of three layers of decorative shapes: blurred large circles at the back, rounded squares in the middle and outlined rings in front, with the headline between the middle and front layers. As the cursor moves in the area, each layer moves opposite the cursor, nearer layers moving more (e.g. back 15%, middle 45%, front 100%), while the headline moves only slightly, creating a 3D sense of depth with smooth, lagging follow. (JS: on mousemove compute the cursor's position relative to the center as -0.5 to 0.5, each layer translate = -ratio × its factor, smoothed with a CSS transition or lerp)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx228">`, preview text "Depth". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Depth Parallax".

### JavaScript — `FX[228]` from `site/fx.js`

```js
228(s,x,card){const w=el('div','abs bga-dp');const L=[[.15,7,'o'],[.45,5,'s'],[1,4,'r']].map(([k,n,cl],li)=>{const l=el('div','abs bga-dl');l._k=k;for(let i=0;i<n;i++){const e=el('i','bga-'+cl);e.style.cssText=`left:${(i+.5)/n*100+rnd(-8,8)}%;top:${rnd(10,85)}%;--z:${(li+1)*3+rnd(0,3)}cqw;background:${cl==='r'?'transparent':li===1?'var(--a)':GC[(i+li)%5]}`;l.append(e)}w.append(l);return l});
  const t=T(x,Math.min(12,56/chars(x).length));t.classList.add('bga-dt');w.insertBefore(t,L[2]);s.append(w);
  vpointer(w,card,(px,py)=>{const W=w.offsetWidth,H=w.offsetHeight,dx=px/W-.5,dy=py/H-.5;L.forEach(l=>l.style.transform=`translate(${-dx*l._k*14}cqw,${-dy*l._k*9}cqw)`);t.style.transform=`translate(${-dx*3}cqw,${-dy*2}cqw)`})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx228` rules from `site/fx.css`

_No dedicated `.fx228` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #228
