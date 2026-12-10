# 057 · Text Cylinder — 圓柱

Text cylinders spin in opposite directions

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Logo & brand
- Style / keywords: 3D 空間旋轉
- Tag: 3D · Logo
- Example text: "SPIN" (stage background: cream)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Text Cylinder" motion effect: Three 3D cylinders made of text (the same character wrapped around) rotate on the horizontal axis, neighboring cylinders in opposite directions, with the middle one in the accent color. About 4 s per rotation, a 3D logo feel.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx57">`, preview text "SPIN". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Text Cylinder".

### JavaScript — `FX[57]` from `site/fx.js`

```js
57(s,x){const w=el('div','w');chars(x).slice(0,3).forEach((c,k)=>{const cy=el('div','cy'+(k%2?' rev':''));for(let i=0;i<10;i++){const e=el('span');e.textContent=c;e.style.setProperty('--a2',i*36+'deg');cy.append(e)}w.append(cy)});s.append(w)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx57` rules from `site/fx.css`

```css
.fx57 .w{display:flex;gap:9cqw;transform-style:preserve-3d}
.fx57 .cy{position:relative;width:9cqw;height:9cqw;transform-style:preserve-3d;animation:cyl 4s linear infinite}
.fx57 .cy.rev{animation-direction:reverse}
.fx57 .cy span{position:absolute;inset:0;display:grid;place-items:center;font-weight:900;font-size:8cqw;color:#111;backface-visibility:hidden;transform:rotateX(var(--a2)) translateZ(13cqw)}
.fx57 .cy:nth-child(2) span{color:var(--a)}
@keyframes cyl{to{transform:rotateX(360deg)}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #57
