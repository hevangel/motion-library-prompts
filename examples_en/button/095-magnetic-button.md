# 095 · Magnetic Button — 磁吸按鈕

The button is pulled toward the cursor and springs back

- Component: Button (`button`)
- Timing: Hover & click
- Tech: GSAP
- Uses: UI interaction
- Style / keywords: 
- Tag: quickTo · Elastic
- Example text: "CLICK ME" (stage background: cream)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Magnetic Button" motion effect: When the cursor approaches, the button is pulled toward it while its label moves less, creating layers, and it switches to the accent color; on leaving it springs back elastically. (GSAP: gsap.quickTo for x/y, ease elastic.out(1,0.4))
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx95">`, preview text "CLICK ME". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Magnetic Button".

### JavaScript — `FX[95]` from `site/fx.js`

```js
95(s,x){const l=layer(s);const b=el('button','mbtn');const sp=el('span');sp.textContent=x;b.append(sp);l.append(b);const q=(e,k)=>gsap.quickTo(e,k,{duration:.7,ease:'elastic.out(1,.4)'});const bx=q(b,'x'),by=q(b,'y'),tx=q(sp,'x'),ty=q(sp,'y');
  pointer(l,(px,py)=>{const W=l.offsetWidth,H=l.offsetHeight,dx=px-W/2,dy=py-H/2,on=Math.hypot(dx,dy)<W*.26;bx(on?dx*.4:0);by(on?dy*.4:0);tx(on?dx*.2:0);ty(on?dy*.2:0);b.classList.toggle('on',on)},[[.15,.25],[.42,.45],[.56,.56],[.5,.5],[.85,.3],[.62,.62],[.2,.8]])}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx95` rules from `site/fx.css`

_No dedicated `.fx95` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #95
