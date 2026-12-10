# 324 · ECG Heartbeat Line — 心電圖線條

An ECG waveform draws left to right as a glowing dot leads it and the heart rate ticks

- Component: Shape & SVG (`shape`)
- Timing: Idle loop
- Tech: GSAP
- Uses: Numbers & data, App UI
- Style / keywords: 心電圖 心跳 波形 健康 醫療 監測 ECG Heartbeat Pulse Monitor Health 圖形 SVG
- Tag: DrawSVG
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-21

**AI prompt (site copy format):**

```text
"ECG Heartbeat Line" motion effect: An ECG display in a medical or health app: on a dark screen with a fine grid, a glowing ECG waveform (flat line, small wave, sharp QRS spike, T wave, repeating) draws from left to right with a glowing cursor dot at its leading edge; when it reaches the end the line disappears from the left and redraws; the top right shows a heart rate number (changing slightly now and then) and a steadily beating heart. (GSAP: DrawSVG "0% 0%" → "0% 100%" to draw, then to "100% 100%" to disappear; the cursor dot follows the same path with MotionPathPlugin; the heart scale yoyo)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx324">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "ECG Heartbeat Line".

### JavaScript — `FX[324]` from `site/fx.js`

```js
324(s,x){const id='ecg'+Math.random().toString(36).slice(2);const seg=o=>`L${o+20},50 L${o+26},46 L${o+30},50 L${o+36},50 L${o+39},56 L${o+43},18 L${o+47},68 L${o+51},50 L${o+60},50 L${o+66},43 L${o+74},50 L${o+80},50`;let d='M0,50 ';for(let o=0;o<320;o+=80)d+=seg(o)+' ';
  s.insertAdjacentHTML('beforeend',`<div class="sv-ecg"><svg viewBox="0 0 320 100" preserveAspectRatio="none"><defs><pattern id="${id}g" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16,0 H0 V16" fill="none"/></pattern></defs><rect width="320" height="100" fill="url(#${id}g)" class="gr"/><path id="${id}" class="tr" d="${d}"/><circle class="hd" r="2.6"/></svg><div class="sv-bpm"><b>72</b><small>BPM</small><span class="hrt">♥</span></div></div>`);
  const w=s.querySelector('.sv-ecg'),tr=w.querySelector('.tr'),hd=w.querySelector('.hd'),bpm=w.querySelector('.sv-bpm b'),hrt=w.querySelector('.hrt');
  gsap.timeline({repeat:-1}).fromTo(tr,{drawSVG:'0% 0%'},{drawSVG:'0% 100%',duration:3,ease:'none'}).to(hd,{motionPath:{path:'#'+id,align:'#'+id,alignOrigin:[.5,.5]},duration:3,ease:'none'},0).to(tr,{drawSVG:'100% 100%',duration:.6,ease:'none'});
  gsap.to(hrt,{scale:1.35,duration:.12,yoyo:true,repeat:-1,repeatDelay:.6,ease:'power2.out'});gsap.to({},{duration:1.5,repeat:-1,onRepeat:()=>bpm.textContent=70+Math.round(Math.random()*6)})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx324` rules from `site/fx.css`

_No dedicated `.fx324` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #324
