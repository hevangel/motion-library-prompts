# 271 · Scroll Rotating Cube — 捲動旋轉立方體

A 3D cube rotates as you scroll, with a different keyword on each face

- Component: Shape & SVG (`shape`)
- Timing: On scroll
- Tech: GSAP
- Uses: Scroll effect, Headline & hero
- Style / keywords: 立方體 3D 旋轉 方塊 cube 捲動 Scroll Rotate Cube Faces 捲動觸發 ScrollTrigger
- Tag: ScrollTrigger
- Example text: "DESIGN BUILD MOTION BRAND STRATEGY TEST" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Scroll Rotating Cube" motion effect: A 3D cube in the center of the screen with a keyword on each of its six faces, each face in a different theme color: as the user scrolls down, the cube is viewed slightly from above (rotateX −20°) and rotates around its vertical axis, turning 270° over the scroll so each face comes to the front in turn. (GSAP ScrollTrigger scrub: the cube transform-style:preserve-3d, six faces built with rotateY / rotateX ± 90° plus translateZ(half the edge length); tween rotationY on scroll)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx271">`, preview text "DESIGN BUILD MOTION BRAND STRATEGY TEST". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Scroll Rotating Cube".

### JavaScript — `FX[271]` from `site/fx.js`

```js
271(s,x){const{sc,wrap,view}=scrollBox(s);view.classList.add('cen','sx-pv');const ws=words(x);const c=el('div','sx-cb');['f','r','b','l','t','d'].forEach((k,i)=>{const f=el('div','sx-cf '+k);f.textContent=ws[i%ws.length];f.style.background=i%2?'var(--a)':GC[i%5];c.append(f)});view.append(c);
  gsap.fromTo(c,{rotationX:-20,rotationY:0},{rotationX:-20,rotationY:-270,ease:'none',scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:.6}});autoScroll(sc)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx271` rules from `site/fx.css`

_No dedicated `.fx271` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #271
