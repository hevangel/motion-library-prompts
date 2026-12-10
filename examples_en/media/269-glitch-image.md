# 269 · Glitch Image — 故障錯位圖片

On hover the image splits into offset color channels and flickers in strips like a bad signal

- Component: Image & media (`media`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, Emphasis
- Style / keywords: 故障 glitch 錯位 色版 訊號 賽博 Glitch Image RGB Split Distortion Cyberpunk 圖片 媒體
- Tag: CSS clip-path
- Example text: "SIGNAL" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Glitch Image" motion effect: Hovering an image triggers a glitch: two copies in different color channels sit over the original with a “screen” blend mode, each shifted a few percent left or right, showing only random horizontal bands via clip-path that jump and flicker rapidly; the original itself jitters slightly side to side, and the title in the middle shows two offset colored edges; leaving restores it. (CSS: the copies use filter:sepia + saturate + hue-rotate for different channels with mix-blend-mode:screen; keyframes with steps() change transform and clip-path: inset(...))
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx269">`, preview text "SIGNAL". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Glitch Image".

### JavaScript — `FX[269]` from `site/fx.js`

```js
269(s,x,card){const f=el('div','md-gc');f.innerHTML=mdImg(2,'o')+mdImg(2,'c1')+mdImg(2,'c2')+'<b class="md-gx"></b>';f.querySelector('.md-gx').textContent=x;s.append(f);autoHover(f,[f],card,1700)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx269` rules from `site/fx.css`

_No dedicated `.fx269` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #269
