# 182 · Breathe — 呼吸

The element slowly grows and shrinks, like breathing

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Emphasis, Logo & brand
- Style / keywords: 呼吸 脈動 放大縮小 待機 Pulse Breathing Idle Canva 風格 Canva Breathe 呼吸 簡報 社群貼文 動畫
- Tag: CSS keyframes
- Example text: "BREATHE" (stage background: cream)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Breathe" motion effect: Text or an element keeps slowly growing to about 1.07× and shrinking back, while its opacity rises and falls gently between 0.82 and 1; one cycle is about 3.2 s with ease-in-out at both ends, like breathing. Good for emphasis or idle states. (CSS: keyframes 0%/100% scale(1), 50% scale(1.07), ease-in-out, infinite)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx182">`, preview text "BREATHE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Breathe".

### JavaScript — `FX[182]` from `site/fx.js`

```js
182(s,x){const w=el('div','brw');w.append(T(x,Math.min(12,52/chars(x).length)));s.append(w)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx182` rules from `site/fx.css`

_No dedicated `.fx182` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #182
