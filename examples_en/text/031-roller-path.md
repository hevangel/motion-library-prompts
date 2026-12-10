# 031 · Roller Path — ∞ 軌道

Letters race along an ∞ track

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Background decor
- Style / keywords: 流動背景
- Tag: Dash · Fun
- Example text: "ROLLING" (stage background: cream)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Roller Path" motion effect: Letters run one after another along a dashed “∞”-shaped track, turning to face their direction of travel, nose to tail like a little convoy. About 4.5 s per lap, fun and fast.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx31">`, preview text "ROLLING". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Roller Path".

### JavaScript — `FX[31]` from `site/fx.js`

```js
31(s,x){const P='M160,90 C200,30 280,30 280,90 C280,150 200,150 160,90 C120,30 40,30 40,90 C40,150 120,150 160,90 Z';const cs=chars(x);
  s.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 320 180"><path d="${P}" fill="none" stroke="#111" stroke-opacity=".25" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/>${cs.map((c,i)=>`<text font-size="30" font-weight="900" text-anchor="middle" dy="10" fill="${i%2?'#111':'var(--a)'}">${c}<animateMotion dur="4.5s" repeatCount="indefinite" rotate="auto" begin="${-(cs.length-i)*0.22}s" path="${P}"/></text>`).join('')}</svg>`)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx31` rules from `site/fx.css`

```css
.fx31 svg{width:100%;height:100%}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #31
