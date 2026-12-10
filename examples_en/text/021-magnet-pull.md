# 021 · Magnet Pull — 磁鐵吸附

Letters snap together like magnets

- Component: Text (`text`)
- Timing: Enter
- Tech: CSS
- Uses: Logo & brand, Headline & hero
- Style / keywords: 衝擊登場
- Tag: Focus · Logo
- Example text: "ATTRACT" (stage background: dark)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Magnet Pull" motion effect: The text starts widely spread out, blurred and semi-transparent, then accelerates toward the center as if pulled by a magnet, overshoots slightly and snaps into place; it holds, then spreads out again. The last two letters use the accent color. About 2.8 s per loop.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx21">`, preview text "ATTRACT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Magnet Pull".

### JavaScript — `FX[21]` from `site/fx.js`

```js
21(s,x){const t=split(x);const cs=t.querySelectorAll('.c');const mid=(cs.length-1)/2;cs.forEach((c,i)=>c.style.setProperty('--o',(i-mid)));s.append(t)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx21` rules from `site/fx.css`

```css
.fx21 .c{color:#888;animation:mag 2.8s infinite}
.fx21 .c:nth-last-child(-n+2){color:var(--a)}
@keyframes mag{0%,8%{transform:translateX(calc(var(--o)*16cqw)) scale(.75);filter:blur(3px);opacity:.25;animation-timing-function:cubic-bezier(.7,0,1,.6)}48%{transform:translateX(calc(var(--o)*-.8cqw)) scale(1.05);filter:none;opacity:1}55%,82%{transform:none;filter:none;opacity:1}100%{transform:translateX(calc(var(--o)*16cqw)) scale(.75);filter:blur(3px);opacity:.25}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #21
