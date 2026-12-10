# 290 · Handwriting Draw — 手寫描繪

The text's strokes are written out one by one like a pen, then filled in

- Component: Text (`text`)
- Timing: Enter, Idle loop
- Tech: GSAP
- Uses: Headline & hero, Logo & brand
- Style / keywords: 手寫 簽名 筆畫 描繪 書寫 Handwriting Signature Stroke Draw Text SVG 文字 標題 動態文字
- Tag: stroke-dashoffset
- Example text: "Thank you" (stage background: dark)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Handwriting Draw" motion effect: A piece of text (such as a signature or Thank you) in a handwriting-style font starts blank, then its outline strokes are traced along the letterforms stroke by stroke (about 2.4 s), as if someone were writing with a pen; once traced, the insides of the letters fade in to fill. (SVG: a <text> with stroke and fill; stroke-dasharray set to a value at least the path's total length, stroke-dashoffset tweened from the total length to 0; then fill-opacity 0 → 1. For more precision, convert the text to paths and use DrawSVG)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx290">`, preview text "Thank you". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Handwriting Draw".

### JavaScript — `FX[290]` from `site/fx.js`

```js
290(s,x){const w=el('div','tx-hw');const fs=Math.min(30,130/chars(x).length);w.innerHTML=`<svg viewBox="0 0 200 70"><text x="100" y="50" text-anchor="middle" style="font-size:${fs*1.9}px"></text></svg>`;w.querySelector('text').textContent=x;s.append(w);
  const tx=w.querySelector('text');const L=600;gsap.timeline({repeat:-1,repeatDelay:.6}).set(tx,{strokeDasharray:L,strokeDashoffset:L,fillOpacity:0}).to(tx,{strokeDashoffset:0,duration:2.4,ease:'power1.inOut'}).to(tx,{fillOpacity:1,duration:.6},'-=.4').to(tx,{opacity:0,duration:.4},'+=1.4').set(tx,{opacity:1})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx290` rules from `site/fx.css`

_No dedicated `.fx290` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #290
