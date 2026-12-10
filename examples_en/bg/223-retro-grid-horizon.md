# 223 · Retro Grid Horizon — 復古透視網格

A striped sunset on the horizon over a perspective grid floor that keeps moving forward

- Component: Background (`bg`)
- Timing: Idle loop
- Tech: CSS
- Uses: Headline & hero, Background decor
- Style / keywords: 復古 合成波 synthwave vaporwave 透視 網格 地板 地平線 夕陽 80年代 Retro Grid Horizon Perspective 背景 氛圍
- Tag: CSS 3D
- Example text: "RETRO WAVE" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Retro Grid Horizon" motion effect: An 80s synthwave background: a horizon line across the middle with a round sunset above it, its lower half cut by horizontal stripes and softly glowing; below is a perspective-tilted grid floor whose lines keep advancing toward the viewer and fade in the distance, like driving forward forever; the title floats above the sun with a slight glow. (CSS: the floor is two sets of linear-gradient grid lines with transform:perspective + rotateX(72deg), keyframes moving background-position by one grid cell for a seamless loop; the far end fades with a mask; the sun's stripes use a repeating-linear-gradient mask)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx223">`, preview text "RETRO WAVE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Retro Grid Horizon".

### JavaScript — `FX[223]` from `site/fx.js`

```js
223(s,x){const w=el('div','abs bga-hz');w.innerHTML='<i class="bga-sun"></i><div class="bga-floor"></div>';s.append(w);const t=T(x,Math.min(11,52/chars(x).length));t.classList.add('bga-ht');s.append(t)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx223` rules from `site/fx.css`

_No dedicated `.fx223` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #223
