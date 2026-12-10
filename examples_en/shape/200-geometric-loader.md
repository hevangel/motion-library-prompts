# 200 · Geometric Loader — 幾何載入動畫

A circle, square and triangle bounce and flip in turn as a loading indicator

- Component: Shape & SVG (`shape`)
- Timing: Idle loop
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 載入 讀取 loading 等待 幾何 彈跳 Loader Spinner Geometric Shapes Bounce SVG 圖形
- Tag: CSS keyframes
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Geometric Loader" motion effect: A loading indicator: three outlined shapes (circle, square, triangle) in a row, each in turn like a wave squashing to build up, jumping and flipping 360°, then squashing again on landing, looping; more personality than a typical spinner. (CSS: one set of keyframes combining a scale squash, translateY jump and rotate flip, with the three shapes staggered by 0.18 s via animation-delay)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx200">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Geometric Loader".

### JavaScript — `FX[200]` from `site/fx.js`

```js
200(s){s.insertAdjacentHTML('beforeend','<div class="geo"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/></svg><svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="2"/></svg><svg viewBox="0 0 24 24"><path d="M12 3 L21.5 20 H2.5 Z"/></svg></div>')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx200` rules from `site/fx.css`

_No dedicated `.fx200` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #200
