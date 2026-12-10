# 183 · Drift — 漂移

Text fades in from the side, keeps drifting slowly, then fades out

- Component: Text (`text`)
- Timing: Enter, Exit
- Tech: CSS
- Uses: Headline & hero, Transition
- Style / keywords: 漂移 緩慢 橫移 淡入淡出 簡報 Drift Slow Slide Fade Canva 風格 Canva Drift 漂移 簡報 社群貼文 動畫
- Tag: CSS keyframes
- Example text: "DRIFTING" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Drift" motion effect: Text fades in from about 12% to the right, decelerating quickly, but instead of stopping it keeps drifting left at a very slow constant speed, finally fading out as it drifts; about 4 s in total, a quiet, flowing feel, good for slide or social post titles. (CSS: keyframes fade in with an ease-out curve for the first 20%, a small linear shift from 20% to 80%, then fade out)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx183">`, preview text "DRIFTING". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Drift".

### JavaScript — `FX[183]` from `site/fx.js`

```js
183(s,x){s.append(T(x,Math.min(12,60/chars(x).length)))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx183` rules from `site/fx.css`

```css
.fx183 .t{animation:drift 4.2s linear infinite}
@keyframes drift{0%{transform:translateX(12%);opacity:0;animation-timing-function:cubic-bezier(.2,.6,.3,1)}20%{transform:translateX(3%);opacity:1;animation-timing-function:linear}80%{transform:translateX(-3%);opacity:1}100%{transform:translateX(-6%);opacity:0}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #183
