# 022 · Word Pulse Grid — 脈動格子

A grid of text swells in waves

- Component: Background (`bg`)
- Timing: Idle loop
- Tech: CSS
- Uses: Background decor
- Style / keywords: 流動背景
- Tag: Background · Rhythm
- Example text: "M" (stage background: acc — fixed text)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Word Pulse Grid" motion effect: The same character is arranged in an 8×4 grid; ring by ring from the center outward, characters grow and brighten, then shrink and dim, forming a pulsing ripple. About 1.8 s per wave, a rhythmic background.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage acc fx22">`, preview text "M". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Word Pulse Grid".

### JavaScript — `FX[22]` from `site/fx.js`

```js
22(s,x){const g=el('div','g');for(let r=0;r<4;r++)for(let c=0;c<8;c++){const sp=el('span');sp.textContent=chars(x)[0];sp.style.setProperty('--d',Math.hypot(c-3.5,(r-1.5)*1.6).toFixed(2));g.append(sp)}s.append(g)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx22` rules from `site/fx.css`

```css
.fx22 .g{display:grid;grid-template-columns:repeat(8,1fr);gap:1.4cqw 3cqw}
.fx22 .g span{font-weight:900;font-size:6.5cqw;color:#1b1340;animation:pg 1.8s calc(var(--d)*.13s) ease-in-out infinite}
@keyframes pg{0%,100%{transform:scale(.55);opacity:.35}45%{transform:scale(1.2);opacity:1;color:#fff}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #22
