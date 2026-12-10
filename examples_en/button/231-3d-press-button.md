# 231 · 3D Press Button — 立體按壓按鈕

A button with thickness underneath presses down flat like a physical key

- Component: Button (`button`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 立體 按壓 實體 按鍵 3D Pressable Button Push Tactile 遊戲 按鈕
- Tag: CSS :active
- Example text: "GET STARTED" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"3D Press Button" motion effect: A button that feels like a physical key: beneath the button sits a darker “thickness” in the same color family (a non-blurred shadow underneath), plus a soft drop shadow around it; on hover the button lifts slightly and the thickness grows; when pressed the whole button pushes down almost flat as the thickness and shadow shrink, springing back on release. About 0.12 s, snappy. (CSS: box-shadow: 0 6px 0 darker color, 0 10px 20px semi-transparent; on :active translateY(5px) and shrink the first shadow to 1px)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx231">`, preview text "GET STARTED". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "3D Press Button".

### JavaScript — `FX[231]` from `site/fx.js`

```js
231(s,x,card){const b=bxBtn('bx-3d',x);s.append(b);bxDemo(b,card,()=>{b.classList.add('dn');setTimeout(()=>b.classList.remove('dn'),180)},1600)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx231` rules from `site/fx.css`

_No dedicated `.fx231` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #231
