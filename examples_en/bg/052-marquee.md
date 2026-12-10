# 052 · Marquee — 跑馬燈

Stacked bands with different fonts and speeds

- Component: Background (`bg`)
- Timing: Idle loop
- Tech: CSS
- Uses: Background decor, Numbers & data
- Style / keywords: 流動背景
- Tag: Notice · Street
- Example text: "SALE NEW PREORDER LAST" (stage background: acc)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Marquee" motion effect: Four horizontal marquees are stacked, each with a different font, size, speed and direction, separated by thin dividers. Speeds range from 5 to 11 s per loop, like a street signboard.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage acc fx52">`, preview text "SALE NEW PREORDER LAST". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Marquee".

### JavaScript — `FX[52]` from `site/fx.js`

```js
52(s,x){const r=el('div','rows');const ws=words(x);const F=['"Noto Sans TC"','"Huninn"','"Noto Serif TC"','"Reggae One"'];const sz=[6,9,5,8],du=[7,11,5,9];for(let i=0;i<4;i++){const w=ws[i%ws.length];r.append(mqRow(rep(w+'・',10),sz[i],du[i],i%2,`font-family:${F[i]}`))}s.append(r)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx52` rules from `site/fx.css`

```css
.fx52 .rows{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center}
.fx52 .mq{border-bottom:.3cqw solid #111;color:#111;font-weight:900;line-height:1.25}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #52
