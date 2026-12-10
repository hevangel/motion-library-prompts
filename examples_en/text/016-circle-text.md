# 016 · Circle Text — 圓環文字

Rings of text spin in opposite directions

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Logo & brand, Background decor
- Style / keywords: 3D 空間旋轉
- Tag: Logo · Hypnotic
- Example text: "CIRCLE TEXT ✦ " (stage background: dark — fixed text)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Circle Text" motion effect: Two rings of text: the outer ring turns slowly clockwise and the inner ring faster counterclockwise, each in a different tone. About 9 s per turn for the outer ring and 6 s for the inner, a hypnotic logo feel.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx16">`, preview text "CIRCLE TEXT ✦ ". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Circle Text".

### JavaScript — `FX[16]` from `site/fx.js`

```js
16(s,x){s.append(ringOf(x.repeat(Math.max(1,Math.round(28/chars(x).length))),18,4,'cw'),ringOf(x.repeat(Math.max(1,Math.round(18/chars(x).length))),11,3.4,'ccw'))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx16` rules from `site/fx.css`

```css
.fx16 .ring2.ccw span{color:var(--a)}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #16
