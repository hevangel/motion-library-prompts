# 107 · Spotlight Grid — 聚光網格

A faint grid lights up with a soft glow near the cursor

- Component: Background (`bg`)
- Timing: Hover & click
- Tech: CSS
- Uses: Background decor, UI interaction
- Style / keywords: 背景 網格 格線 聚光 游標 光暈 Spotlight Grid Pattern Cursor Glow SaaS
- Tag: CSS mask
- Example text: "Spotlight" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Spotlight Grid" motion effect: The whole section's background is a faint thin grid; the grid lines in a circle around the cursor light up in the accent color with a soft glow, the lit area following the cursor and fading out naturally at the edges; it disappears when the cursor leaves. (How: two identical grid backgrounds, the top one in the accent color, masked with mask:radial-gradient(circle at var(--mx) var(--my)) so only the area near the cursor shows; update CSS variables --mx, --my on mousemove)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx107">`, preview text "Spotlight". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Spotlight Grid".

### JavaScript — `FX[107]` from `site/fx.js`

```js
107(s,x,card){const l=el('div','abs gl sgrid');l.append(el('div','spot'),T(x,Math.min(12,56/chars(x).length)));s.append(l);vpointer(l,card,(px,py)=>{l.style.setProperty('--mx',px+'px');l.style.setProperty('--my',py+'px')})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx107` rules from `site/fx.css`

_No dedicated `.fx107` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #107
