# 225 · Pulse Rings — 同心圓擴散

A center dot pulses as rings spread out and fade

- Component: Background (`bg`)
- Timing: Idle loop
- Tech: CSS
- Uses: Background decor, Emphasis, App UI
- Style / keywords: 同心圓 擴散 脈動 雷達 聲波 直播 定位 訊號 Pulse Rings Ripple Radar Signal Live 背景 氛圍
- Tag: CSS keyframes
- Example text: "Live" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Pulse Rings" motion effect: A solid dot in the center pulses gently and steadily, while thin rings keep spreading out from it, growing and fading away; several rings staggered in time form continuous ripples, like radar, sound waves or a “live” signal; a short label can sit on the center dot. (CSS: 3–4 rings share one keyframes: scale 0.15 → 1.25, opacity 0.9 → 0, evenly staggered with negative animation-delay; the center dot uses a separate scale keyframes)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx225">`, preview text "Live". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Pulse Rings".

### JavaScript — `FX[225]` from `site/fx.js`

```js
225(s,x){const w=el('div','abs bga-pr');for(let i=0;i<4;i++){const r=el('i');r.style.animationDelay=(-i).toFixed(1)+'s';w.append(r)}w.append(el('b'));s.append(w);const t=T(x,Math.min(9,44/chars(x).length));t.classList.add('bga-pt');s.append(t)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx225` rules from `site/fx.css`

_No dedicated `.fx225` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #225
