# 193 · Audio Waveform — 音訊波形

A row of bars bounces randomly like an audio waveform

- Component: Shape & SVG (`shape`)
- Timing: Idle loop
- Tech: GSAP
- Uses: Numbers & data, UI interaction, App UI
- Style / keywords: 音訊 波形 音樂 播放器 等化器 Podcast Audio Waveform Equalizer Visualizer SVG 圖形
- Tag: SVG bars
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Audio Waveform" motion effect: A waveform in an audio player: a row of thin rounded bars stretch up and down from a center line, each with a random height and slightly different speed that keeps changing, like sound playing; a round play button on the left and the time on the right. (GSAP: tween all rects scaleY:"random(.12,1)", duration:"random(.22,.5)", repeat:-1, yoyo:true, repeatRefresh:true so each repeat picks new random values, transformOrigin center)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx193">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Audio Waveform".

### JavaScript — `FX[193]` from `site/fx.js`

```js
193(s){const n=34,w=el('div','wvf');w.innerHTML='<i class="pl">▶</i><svg viewBox="0 0 '+(n*6)+' 40" preserveAspectRatio="none">'+[...Array(n)].map((_,i)=>`<rect x="${i*6+1}" y="2" width="3.4" height="36" rx="1.7"/>`).join('')+'</svg><small>0:42</small>';s.append(w);
  gsap.to(w.querySelectorAll('rect'),{scaleY:'random(.12,1)',transformOrigin:'50% 50%',duration:'random(.22,.5)',ease:'sine.inOut',repeat:-1,yoyo:true,repeatRefresh:true,stagger:{each:.02,from:'random'}})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx193` rules from `site/fx.css`

_No dedicated `.fx193` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #193
