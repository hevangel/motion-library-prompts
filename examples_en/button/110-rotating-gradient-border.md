# 110 · Rotating Gradient Border — 旋轉光邊按鈕

A gradient glow circles the button's border

- Component: Button (`button`)
- Timing: Idle loop, Hover & click
- Tech: CSS
- Uses: UI interaction, Emphasis
- Style / keywords: 按鈕 邊框 漸層 旋轉 發光 Glow Border Conic Gradient Animated Border Button
- Tag: @property
- Example text: "GET STARTED" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Rotating Gradient Border" motion effect: A pill button whose border is a ring of multi-color gradient light that keeps circling around the edge (about 3 s per turn), with a blurred soft glow behind the border; the inside is a solid fill with text, and the rotation speeds up on hover. (CSS: register an angle variable --ang with @property, background conic-gradient(from var(--ang)), keyframes turn --ang to 360deg; an inner span covers the middle so only the border shows; ::before copies the background and blurs it for the glow)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx110">`, preview text "GET STARTED". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Rotating Gradient Border".

### JavaScript — `FX[110]` from `site/fx.js`

```js
110(s,x){const b=el('button','rgb');const sp=el('span');sp.textContent=x;b.append(sp);b.style.fontSize=Math.min(5,40/chars(x).length)+'cqw';s.append(b)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx110` rules from `site/fx.css`

_No dedicated `.fx110` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #110
