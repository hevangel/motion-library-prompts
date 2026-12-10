# 319 · Analog Clock — 即時時鐘

An analog clock showing the current time; the second hand ticks each second with a slight rebound

- Component: Shape & SVG (`shape`)
- Timing: Idle loop
- Tech: CSS
- Uses: Numbers & data, UI interaction
- Style / keywords: 時鐘 指針 秒針 即時 時間 Clock Analog Watch Time Real-time 圖形 SVG
- Tag: JS rAF
- Example text: "CURRENT TIME" (stage background: dark)
- Added: 2026-10-21

**AI prompt (site copy format):**

```text
"Analog Clock" motion effect: An analog clock showing the real current time: the face has 60 tick marks (every 5th thicker and longer), the hour and minute hands move continuously and smoothly, and the second hand in the accent color ticks once per second, overshooting slightly and springing back within about 0.15 s, like a real mechanical watch. (JS requestAnimationFrame: read hours, minutes, seconds and milliseconds from Date to compute each hand's angle; second hand angle = (seconds − 1 + rebound curve(ms/150)) × 6°; SVG lines with transform rotate)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx319">`, preview text "CURRENT TIME". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Analog Clock".

### JavaScript — `FX[319]` from `site/fx.js`

```js
319(s,x,card){const w=el('div','sv-clk');w.innerHTML=`<svg viewBox="-50 -50 100 100"><circle r="46" class="f"/>${[...Array(60)].map((_,i)=>`<line y1="-43" y2="${i%5?-40.5:-38}" class="${i%5?'m':'h'}" transform="rotate(${i*6})"/>`).join('')}<line class="hh" y1="5" y2="-22"/><line class="mh" y1="7" y2="-32"/><g class="sh"><line y1="10" y2="-37"/><circle r="2.4"/></g><circle r="1.6" class="c"/></svg><b></b>`;w.querySelector('b').textContent=x;s.append(w);const [hh,mh,sh]=['.hh','.mh','.sh'].map(q=>w.querySelector(q));
  ticks.set(card,()=>{const d=new Date(),ms=d.getMilliseconds(),sec=d.getSeconds()+ms/1000,mn=d.getMinutes()+sec/60,hr=d.getHours()%12+mn/60;
    // 秒針：每秒跳一格並帶一點回彈（前 150ms 內完成）
    const st=Math.floor(sec),k=Math.min(1,ms/150),e=1+2.2*Math.pow(k-1,3)+1.2*Math.pow(k-1,2);sh.setAttribute('transform',`rotate(${(st-1+e)*6})`);mh.setAttribute('transform',`rotate(${mn*6})`);hh.setAttribute('transform',`rotate(${hr*30})`)})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx319` rules from `site/fx.css`

_No dedicated `.fx319` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #319
