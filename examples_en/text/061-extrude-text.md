# 061 · Extrude Text — 立體字

Extruded 3D text turns a full circle

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Logo & brand, Headline & hero
- Style / keywords: 3D 空間旋轉
- Tag: Headline
- Example text: "3D" (stage background: dark)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Extrude Text" motion effect: Extruded 3D text with a brighter front face and sides built from layered steps going from dark to light; the whole word slowly rotates a full turn on the vertical axis so you can see its depth. About 5 s per rotation.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx61">`, preview text "3D". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Extrude Text".

### JavaScript — `FX[61]` from `site/fx.js`

```js
61(s,x){const e=el('div','ex');for(let i=14;i>=1;i--){const l=T(x,20);l.classList.add('l');l.style.transform=`translateZ(${-i*.45}cqw)`;l.style.color=`hsl(15 60% ${12+i*.6}%)`;e.append(l)}const f=T(x,20);f.style.color='#fff';e.append(f);s.append(e)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx61` rules from `site/fx.css`

```css
.fx61 .ex{position:relative;transform-style:preserve-3d;animation:exr 5s linear infinite}
.fx61 .ex .t{color:var(--a)}
.fx61 .ex .t.l{position:absolute;left:0;top:0}
@keyframes exr{from{transform:rotateX(12deg) rotateY(0)}to{transform:rotateX(12deg) rotateY(360deg)}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #61
