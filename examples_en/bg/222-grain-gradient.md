# 222 · Grain Gradient — 顆粒漸層

Soft, large gradients flow slowly under a layer of fine jittering film grain

- Component: Background (`bg`)
- Timing: Idle loop
- Tech: CSS
- Uses: Headline & hero, Background decor
- Style / keywords: 顆粒 雜訊 底片 噪點 漸層 質感 Grain Noise Film Gradient Texture 網格漸層 mesh gradient 背景 氛圍
- Tag: SVG noise
- Example text: "Grain" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Grain Gradient" motion effect: A hero background of three large soft-edged gradient glows that drift slowly past each other on a cycle of about 12 s; on top sits a very fine film-grain (noise) texture that jitters several times a second, giving an analog print feel, while the headline in front stays clear. (CSS: several radial-gradients in one background with keyframes animating background-position; the grain layer uses noise from SVG feTurbulence as a background-image with mix-blend-mode:overlay at low opacity, randomly offset with steps() keyframes for the jitter)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx222">`, preview text "Grain". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Grain Gradient".

### JavaScript — `FX[222]` from `site/fx.js`

```js
222(s,x){s.append(el('div','abs bga-grd'),el('div','abs bga-grain'),T(x,Math.min(12,56/chars(x).length)))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx222` rules from `site/fx.css`

```css
.fx222 .t,.fx224 .t,.fx226 .t,.fx230 .t{color:#fff;z-index:1;text-shadow:0 .4cqw 2cqw #0006}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #222
