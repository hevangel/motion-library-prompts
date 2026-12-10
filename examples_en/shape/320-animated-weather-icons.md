# 320 · Animated Weather Icons — 天氣圖示動畫

The sun slowly turns, clouds drift, raindrops fall and lightning flashes

- Component: Shape & SVG (`shape`)
- Timing: Idle loop
- Tech: CSS
- Uses: UI interaction, App UI, Numbers & data
- Style / keywords: 天氣 圖示 太陽 雲 雨 閃電 icon Weather Icons Animated Sun Cloud Rain Thunder 圖形 SVG
- Tag: CSS keyframes
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-21

**AI prompt (site copy format):**

```text
"Animated Weather Icons" motion effect: A set of weather icon cards: the sunny sun and its rays rotate slowly; the cloudy clouds drift gently side to side; the rainy raindrops keep falling from under the cloud at staggered times and fade out; the storm's lightning stays dim most of the time and occasionally flashes twice quickly. Each icon is labeled below. (SVG + CSS keyframes: sun rotate 10 s per turn; clouds translateX back and forth; raindrops translateY + opacity with staggered animation-delay; lightning flickers with steps(1) keyframes)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx320">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Animated Weather Icons".

### JavaScript — `FX[320]` from `site/fx.js`

```js
320(s,x){const w=el('div','sv-wx');const L=[[TL('晴','Sunny'),'<g class="sun"><circle r="9"/>'+[...Array(8)].map((_,i)=>`<line x1="0" y1="-14" x2="0" y2="-19" transform="rotate(${i*45})"/>`).join('')+'</g>'],[TL('多雲','Cloudy'),'<g class="sun s2"><circle cx="-6" cy="-6" r="7"/></g><path class="cl" d="M-14,8 A7,7 0 0 1 -9,-4 A9,9 0 0 1 8,-6 A7,7 0 0 1 14,8 Z"/>'],[TL('雨','Rain'),'<path class="cl" d="M-14,2 A7,7 0 0 1 -9,-10 A9,9 0 0 1 8,-12 A7,7 0 0 1 14,2 Z"/>'+[-8,0,8].map((xx,i)=>`<line class="rd" style="--i:${i}" x1="${xx}" y1="7" x2="${xx-2}" y2="13"/>`).join('')],[TL('雷','Storm'),'<path class="cl" d="M-14,0 A7,7 0 0 1 -9,-12 A9,9 0 0 1 8,-14 A7,7 0 0 1 14,0 Z"/><path class="bolt" d="M2,2 L-4,11 L1,11 L-3,19 L6,8 L1,8 L4,2Z"/>']];
  w.innerHTML=L.map(([l,g])=>`<div class="sv-wi"><svg viewBox="-22 -22 44 44">${g}</svg><span>${l}</span></div>`).join('');s.append(w)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx320` rules from `site/fx.css`

_No dedicated `.fx320` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #320
