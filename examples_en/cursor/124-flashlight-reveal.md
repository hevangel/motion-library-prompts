# 124 · Flashlight Reveal — 手電筒探照

The screen is dark except where the cursor shines like a flashlight

- Component: Cursor (`cursor`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, Headline & hero
- Style / keywords: 游標 手電筒 探照 聚光燈 揭示 遮罩 Flashlight Spotlight Reveal Mask Cursor Hidden
- Tag: CSS mask
- Example text: "FOUND ME" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Flashlight Reveal" motion effect: The whole area is almost dark with the headline barely visible; around the cursor a soft-edged circle lights up like a flashlight, revealing a vivid version hidden underneath (a clear headline and gradient background), and the reveal follows wherever the cursor shines. (How: two identical layouts stacked, the top one vivid, masked with mask:radial-gradient(circle at var(--mx) var(--my), #000 55%, transparent) so only the area near the cursor shows; update --mx, --my on mousemove)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx124">`, preview text "FOUND ME". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Flashlight Reveal".

### JavaScript — `FX[124]` from `site/fx.js`

```js
124(s,x,card){const l=el('div','abs fl1');l.innerHTML='<div class="b"></div><div class="r"></div>';l.querySelectorAll('div').forEach(d=>d.append(T(x,Math.min(16,64/chars(x).length))));s.append(l);
  vpointer(l,card,(px,py)=>{l.style.setProperty('--mx',px+'px');l.style.setProperty('--my',py+'px')})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx124` rules from `site/fx.css`

_No dedicated `.fx124` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #124
