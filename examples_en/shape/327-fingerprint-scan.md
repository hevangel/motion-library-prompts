# 327 · Fingerprint Scan — 指紋掃描解鎖

Fingerprint ridges draw ring by ring, a scan bar sweeps, then the frame glows with a check

- Component: Shape & SVG (`shape`)
- Timing: Enter, Switch
- Tech: GSAP
- Uses: App UI, UI interaction
- Style / keywords: 指紋 掃描 解鎖 生物辨識 驗證 登入 Fingerprint Scan Biometric Unlock Auth 圖形 SVG
- Tag: DrawSVG
- Example text: "VERIFIED" (stage background: dark)
- Added: 2026-10-21

**AI prompt (site copy format):**

```text
"Fingerprint Scan" motion effect: A phone fingerprint unlock screen: inside a rounded-square sensor area, the fingerprint's arc ridges draw ring by ring from the inside out; then a glowing scan bar sweeps from top to bottom and back up while the text below reads “Scanning…”; when done, the ridges fade, a thick check draws quickly, the sensor's frame gives off a glow and the text changes to “Verified”. (GSAP timeline: fingerprint arcs drawn with DrawSVG and stagger; scan bar top 0% → 100% yoyo; on completion add a class for a glowing box-shadow on the frame, check DrawSVG 0% → 100%)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx327">`, preview text "VERIFIED". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Fingerprint Scan".

### JavaScript — `FX[327]` from `site/fx.js`

```js
327(s,x){const arcs=[];for(let i=0;i<7;i++){const rx=6+i*4.2,ry=8+i*5,gap=i%2?.7:.35;arcs.push(`M${(-rx*Math.sin(gap)).toFixed(1)},${(ry*Math.cos(gap)).toFixed(1)} A${rx},${ry} 0 1 1 ${(rx*Math.sin(gap*.6)).toFixed(1)},${(ry*Math.cos(gap*.6)).toFixed(1)}`)}
  s.insertAdjacentHTML('beforeend',`<div class="sv-fp"><div class="sv-fb"><svg viewBox="-40 -42 80 80">${arcs.map(d=>`<path class="ar" d="${d}"/>`).join('')}<path class="ok" d="M-14,0 L-4,10 L16,-12"/></svg><i class="sv-scan"></i></div><b>${TL('請輕觸感應區','Touch the sensor')}</b></div>`);
  const w=s.querySelector('.sv-fp'),ar=w.querySelectorAll('.ar'),ok=w.querySelector('.ok'),sc=w.querySelector('.sv-scan'),lb=w.querySelector('b');
  gsap.timeline({repeat:-1,repeatDelay:1}).call(()=>{lb.textContent=TL('請輕觸感應區','Touch the sensor');w.classList.remove('done')}).set(ok,{drawSVG:'0%'}).set(ar,{opacity:1}).fromTo(ar,{drawSVG:'0%'},{drawSVG:'100%',duration:.7,stagger:.07,ease:'power1.inOut'}).call(()=>lb.textContent=TL('掃描中…','Scanning…')).fromTo(sc,{top:'0%',opacity:1},{top:'100%',duration:.8,ease:'power1.inOut',yoyo:true,repeat:1}).to(sc,{opacity:0,duration:.1}).call(()=>{w.classList.add('done');lb.textContent=x}).to(ar,{opacity:.15,duration:.3}).to(ok,{drawSVG:'100%',duration:.4,ease:'power2.out'},'<.1').to({},{duration:1.6})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx327` rules from `site/fx.css`

_No dedicated `.fx327` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #327
