# 232 · Jelly Button — 果凍彈跳按鈕

On hover or click the button squashes, stretches and wobbles back like jelly

- Component: Button (`button`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, Emphasis, App UI
- Style / keywords: 果凍 彈跳 Q彈 壓扁 拉長 Jelly Rubber Squash Stretch Bounce Button 按鈕
- Tag: CSS keyframes
- Example text: "TRY ME" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Jelly Button" motion effect: On hover or click, the button squashes horizontally like jelly (width 1.18, height 0.82), then stretches vertically (width 0.85, height 1.15), then wobbles back and forth a few times with decreasing amplitude to its normal shape, about 0.7 s in total, bouncy and cute. (CSS keyframes: scale(1.18,.82) → (.85,1.15) → (1.08,.92) → (.97,1.03) → (1,1); to replay on click, remove the class, force a reflow, then add it back)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx232">`, preview text "TRY ME". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Jelly Button".

### JavaScript — `FX[232]` from `site/fx.js`

```js
232(s,x,card){const b=bxBtn('bx-jl',x);s.append(b);const go=()=>{b.classList.remove('go');void b.offsetWidth;b.classList.add('go')};b.addEventListener('click',go);b.addEventListener('animationend',()=>b.classList.remove('go'));bxDemo(b,card,go,1800)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx232` rules from `site/fx.css`

_No dedicated `.fx232` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #232
