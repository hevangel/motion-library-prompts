# 233 · Ripple Click — 按鈕漣漪回饋

A ripple spreads from where the finger lands, the classic Material Design feedback

- Component: Button (`button`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 漣漪 水波 點擊 回饋 Material Design Ripple Click Feedback Ink 按鈕
- Tag: JS + CSS
- Example text: "SUBMIT" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Ripple Click" motion effect: When the button is pressed, a circular ripple spreads from the exact point where the finger (cursor) pressed; it's semi-transparent, growing from small to large enough to cover the whole button while fading out, about 0.7 s; rapid clicks can show several ripples at once. (JS: on pointerdown compute the click position and twice the distance to the farthest corner as the diameter, insert a round span, CSS keyframes scale 0→1 with fading opacity, remove it on animationend; button overflow:hidden)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx233">`, preview text "SUBMIT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Ripple Click".

### JavaScript — `FX[233]` from `site/fx.js`

```js
233(s,x,card){const b=bxBtn('bx-rp',x);s.append(b);const rip=(px,py)=>{const r=el('i');const W=b.offsetWidth,H=b.offsetHeight,d=Math.hypot(Math.max(px,W-px),Math.max(py,H-py))*2;r.style.cssText=`left:${px}px;top:${py}px;width:${d}px;height:${d}px`;b.append(r);r.addEventListener('animationend',()=>r.remove())};
  b.addEventListener('pointerdown',e=>{const r=b.getBoundingClientRect();rip(e.clientX-r.left,e.clientY-r.top)});bxDemo(b,card,()=>rip(rnd(.15,.85)*b.offsetWidth,rnd(.2,.8)*b.offsetHeight),1100)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx233` rules from `site/fx.css`

_No dedicated `.fx233` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #233
