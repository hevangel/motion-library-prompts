# 163 · Outline Text Fill — 空心字填滿

Hovering outlined big text fills it solid from left to right

- Component: Text (`text`)
- Timing: Hover & click
- Tech: CSS
- Uses: Headline & hero, UI interaction
- Style / keywords: 空心字 描邊 填滿 大標 outline stroke text fill hover hover 懸停 滑鼠移入 滑過 互動
- Tag: background-clip
- Example text: "DESIGN MOTION PLAY" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Outline Text Fill" motion effect: A few lines of huge outlined text; when the mouse moves over a line, it fills in solid from left to right (like ink pouring in), and empties back to an outline from right to left on leaving. About 0.6 s, ease-in-out, good for portfolio titles or menus. (CSS: text outlined with -webkit-text-stroke and color:transparent; a single-color linear-gradient background with background-clip:text, background-size 0%→100% on hover with a transition)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx163">`, preview text "DESIGN MOTION PLAY". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Outline Text Fill".

### JavaScript — `FX[163]` from `site/fx.js`

```js
163(s,x,card){const w=el('div','ofw');const its=words(x).slice(0,3).map(v=>{const d=el('div','ofl');d.textContent=v;w.append(d);return d});w.style.fontSize=Math.min(12,64/Math.max(...words(x).slice(0,3).map(v=>chars(v).length)))+'cqw';s.append(w);autoHover(w,its,card,1100)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx163` rules from `site/fx.css`

_No dedicated `.fx163` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #163
