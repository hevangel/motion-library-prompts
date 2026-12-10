# 190 · Skate — 滑行

Text skates in at an angle, brakes and straightens up

- Component: Text (`text`)
- Timing: Enter, Exit
- Tech: CSS
- Uses: Headline & hero, Transition
- Style / keywords: 滑行 溜冰 傾斜 煞車 速度感 Skate Skew Slide Brake Canva 風格 Canva Skate 滑行 簡報 社群貼文 動畫
- Tag: CSS keyframes
- Example text: "SKATE IN" (stage background: acc)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Skate" motion effect: The text slides in fast from the left, leaning forward as a whole (skewX about -28°); on arrival it slides slightly too far and leans the other way (like leaning back when braking), then straightens and stops; on exit it accelerates out to the right, leaning forward again. A sense of speed and weight. (CSS: keyframes translateX(-70%) skewX(-28deg) → translateX(4%) skewX(14deg) → skewX(-4deg) → none, with an accelerating curve for the exit)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage acc fx190">`, preview text "SKATE IN". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Skate".

### JavaScript — `FX[190]` from `site/fx.js`

```js
190(s,x){const t=T(x,Math.min(12,60/chars(x).length));t.classList.add('skt');s.append(t)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx190` rules from `site/fx.css`

_No dedicated `.fx190` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #190
