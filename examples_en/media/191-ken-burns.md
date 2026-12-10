# 191 · Ken Burns — 緩慢推鏡

The image slowly zooms and pans, like a documentary push-in

- Component: Image & media (`media`)
- Timing: Idle loop
- Tech: CSS
- Uses: Headline & hero, Background decor
- Style / keywords: 推鏡 慢速 放大 平移 相片 紀錄片 Ken Burns Slow Zoom Pan Photo Canva 風格 Canva Photo Zoom 相片放大 簡報 社群貼文 動畫
- Tag: CSS keyframes
- Example text: "COASTLINE" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Ken Burns" motion effect: Inside a fixed frame, a photo zooms in very slowly (to 1.22× over about 9 s) while panning slightly to one side, then slowly eases back, looping back and forth like a documentary push-in on a still photo, bringing a static image to life; the title over the image stays still. (CSS: frame overflow:hidden, inner image keyframes scale(1)→scale(1.22) translate(-4%, 2%), ease-in-out, alternate infinite, transform-origin near the subject)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx191">`, preview text "COASTLINE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Ken Burns".

### JavaScript — `FX[191]` from `site/fx.js`

```js
191(s,x){const w=el('div','kbw');w.innerHTML=scene('#ffb36b','#ff6b8b','#8a3f6e','#3b1f45','#fff3d6');const t=T(x,Math.min(6,36/chars(x).length));t.classList.add('kbt');w.append(t);s.append(w)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx191` rules from `site/fx.css`

_No dedicated `.fx191` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #191
