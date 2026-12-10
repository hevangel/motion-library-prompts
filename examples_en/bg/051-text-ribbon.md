# 051 · Text Ribbon — 緞帶

Text flows along a wavy line

- Component: Background (`bg`)
- Timing: Idle loop
- Tech: CSS
- Uses: Background decor
- Style / keywords: 流動背景
- Tag: Decor · Musical
- Example text: "FEEL THE BEAT" (stage background: dark)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Text Ribbon" motion effect: A wide, semi-transparent wavy ribbon crosses the screen while text keeps flowing along its curve. About 2.4 s per segment, decorative with a musical rhythm.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx51">`, preview text "FEEL THE BEAT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Text Ribbon".

### JavaScript — `FX[51]` from `site/fx.js`

```js
51(s,x){const id='rb'+Math.random().toString(36).slice(2);const unit=x+'・';const L=chars(unit).length*18;const P='M-30,130 C40,40 110,40 160,95 S270,150 350,55';
  s.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 320 180"><path id="${id}" d="${P}" fill="none" stroke="#ffffff12" stroke-width="34"/><text font-size="18" font-weight="900" fill="#fff" dy="6"><textPath href="#${id}" startOffset="0">${rep(unit,9)}<animate attributeName="startOffset" from="${-L}" to="0" dur="2.4s" repeatCount="indefinite"/></textPath></text></svg>`)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx51` rules from `site/fx.css`

```css
.fx51 svg,.fx56 svg{width:100%;height:100%}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #51
