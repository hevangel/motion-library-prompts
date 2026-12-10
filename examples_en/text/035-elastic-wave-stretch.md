# 035 · Elastic Wave Stretch — 彈性拉伸

Letters stretch vertically into a wave

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Headline & hero
- Style / keywords: 逐字律動
- Tag: Pop · Music
- Example text: "STRETCH" (stage background: cream)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Elastic Wave Stretch" motion effect: Anchored at the bottom, letters stretch vertically to about 1.7× in sequence and spring back while narrowing horizontally, forming an elastic wave; the last letter uses the accent color. About 1.3 s per wave, a pop-music feel.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx35">`, preview text "STRETCH". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Elastic Wave Stretch".

### JavaScript — `FX[35]` from `site/fx.js`

```js
35(s,x){s.append(split(x))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx35` rules from `site/fx.css`

```css
.fx35 .c{transform-origin:50% 100%;animation:str 1.3s calc(var(--i)*-.16s) ease-in-out infinite}
.fx35 .c:last-child{color:#c08a00}
@keyframes str{0%,100%{transform:scale(1.05,.85)}50%{transform:scale(.85,1.75)}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #35
