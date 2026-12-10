# 230 · Floating Shapes — 漂浮幾何

Circles, squares, triangles and rings float and rotate randomly in the background

- Component: Background (`bg`)
- Timing: Idle loop, Enter
- Tech: GSAP
- Uses: Background decor, Headline & hero
- Style / keywords: 漂浮 幾何 圖形 隨機 裝飾 背景 Floating Shapes Geometric Random Decoration 背景 氛圍
- Tag: repeatRefresh
- Example text: "Shapes" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Floating Shapes" motion effect: A dozen or so simple geometric shapes are scattered across the background: solid circles, rounded squares, triangles, outlined rings and crosses of various sizes. On entrance they pop in one by one with a spring; afterward each keeps drifting slowly in a random direction while rotating, picking a new random target on every back-and-forth so it looks natural and never repeats; the headline sits in the middle. (GSAP: each shape gsap.to x / y / rotation with "random(-40,40)" strings, duration random(3,6), ease sine.inOut, repeat:-1, yoyo:true, repeatRefresh:true; entrance gsap.from scale:0 with back.out)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx230">`, preview text "Shapes". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Floating Shapes".

### JavaScript — `FX[230]` from `site/fx.js`

```js
230(s,x){const w=el('div','abs bga-fs');const K=['c','q','t','ring','c','q','t','ring','c','plus','q','plus'];const es=K.map((k,i)=>{const e=el('i','bga-'+k);e.style.cssText=`left:${rnd(4,90)}%;top:${rnd(6,82)}%;--z:${rnd(3,7)}cqw;color:${i%3?'var(--a)':GC[i%5]}`;w.append(e);return e});s.append(w,T(x,Math.min(12,56/chars(x).length)));
  es.forEach(e=>{gsap.to(e,{x:'random(-40,40)',y:'random(-30,30)',rotation:'random(-120,120)',duration:'random(3,6)',ease:'sine.inOut',repeat:-1,yoyo:true,repeatRefresh:true});gsap.from(e,{scale:0,opacity:0,duration:.8,ease:'back.out(2)',delay:rnd(0,.8)})})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx230` rules from `site/fx.css`

```css
.fx222 .t,.fx224 .t,.fx226 .t,.fx230 .t{color:#fff;z-index:1;text-shadow:0 .4cqw 2cqw #0006}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #230
