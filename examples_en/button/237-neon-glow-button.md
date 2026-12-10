# 237 · Neon Glow Button — 霓虹呼吸按鈕

The border and glow breathe bright and dim; hover fills it with a strong glow

- Component: Button (`button`)
- Timing: Idle loop, Hover & click
- Tech: CSS
- Uses: UI interaction, Emphasis, Headline & hero
- Style / keywords: 霓虹 發光 光暈 呼吸 Neon Glow Pulse Button Cyberpunk 按鈕
- Tag: box-shadow
- Example text: "JOIN US" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Neon Glow Button" motion effect: A neon-style button: a thin border and text in the accent color with a soft outer and inner glow that brightens and dims like breathing on a cycle of about 2.4 s; on hover the whole button fills, the text inverts, and it gives off several layers of wide, strong glow. (CSS: layered box-shadows (including inset) for the glow, keyframes changing glow size and opacity; on hover stop the breathing and switch to larger layered box-shadows with a 0.35 s transition)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx237">`, preview text "JOIN US". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Neon Glow Button".

### JavaScript — `FX[237]` from `site/fx.js`

```js
237(s,x,card){const b=bxBtn('bx-gl',x);s.append(b);autoHover(b,[b],card,1600)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx237` rules from `site/fx.css`

_No dedicated `.fx237` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #237
