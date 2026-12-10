# 073 · Liquid Fill — 液體填滿

Outlined text slowly fills with liquid

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Emphasis
- Style / keywords: 質感填色
- Tag: Fresh · MV
- Example text: "FULL" (stage background: dark)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Liquid Fill" motion effect: The text starts as an outline only; liquid slowly fills it from the bottom up, holds when full, then empties and starts over. About 3.4 s per loop, a fresh music-video feel.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx73">`, preview text "FULL". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Liquid Fill".

### JavaScript — `FX[73]` from `site/fx.js`

```js
73(s,x){s.append(T(x,chars(x).length<2?30:undefined))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx73` rules from `site/fx.css`

```css
.fx73 .t{-webkit-text-stroke:.35cqw var(--a);color:transparent;background:linear-gradient(to top,var(--a) var(--lv),transparent calc(var(--lv) + .1%));-webkit-background-clip:text;background-clip:text;animation:lq 3.4s ease-in-out infinite}
@keyframes lq{0%,6%{--lv:0%}70%,90%{--lv:100%}100%{--lv:0%}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #73
