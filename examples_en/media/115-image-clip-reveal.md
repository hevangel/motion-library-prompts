# 115 · Image Clip Reveal — 圖片遮罩揭示

The image is revealed from bottom to top while zooming back to size

- Component: Image & media (`media`)
- Timing: Enter, Exit
- Tech: CSS
- Uses: Transition, Headline & hero
- Style / keywords: 圖片 照片 遮罩 揭示 進場 clip-path Image Reveal Mask Wipe Zoom
- Tag: clip-path
- Example text: "" (stage background: cream — fixed text)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Image Clip Reveal" motion effect: On entrance, the frame is revealed from bottom to top like a curtain while the image inside slowly shrinks from about 1.35× back to its normal size, layering a “reveal + camera pull-back”; after a pause it closes upward and disappears. The reveal takes about 1.2 s, ease-in-out (cubic-bezier(.7,0,.2,1)). (CSS: the frame animates clip-path:inset() keyframes from inset(100% 0 0 0) to inset(0); the inner image transform:scale 1.35→1; on a real site trigger it when scrolled into view)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx115">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Image Clip Reveal".

### JavaScript — `FX[115]` from `site/fx.js`

```js
115(s){const f=el('div','rv');f.innerHTML=scene('#9fd3ff','#ffe1b0','#4f7a6a','#264a3f','#fff6d8');s.append(f)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx115` rules from `site/fx.css`

_No dedicated `.fx115` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #115
