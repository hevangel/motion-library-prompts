# 015 · Gradient Flow — 漸層流動

A gradient flows through the text

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Headline & hero, Logo & brand
- Style / keywords: 質感填色
- Tag: Headline · Trendy
- Example text: "FLOW" (stage background: cream)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Gradient Flow" motion effect: The text is filled with a multi-color gradient that keeps flowing from left to right inside the letters. Big bold type, about 3 s per cycle, a stylish headline.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx15">`, preview text "FLOW". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Gradient Flow".

### JavaScript — `FX[15]` from `site/fx.js`

```js
15(s,x){s.append(T(x))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx15` rules from `site/fx.css`

```css
.fx15 .t{background:linear-gradient(90deg,#c22,#ff6b4a,#ffcf3c,#ff6b4a,#7a1a1a,#c22);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:gf 3s linear infinite}
@keyframes gf{to{background-position:300% 0}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #15
