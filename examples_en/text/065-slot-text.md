# 065 · Slot Text — 拉霸

Reels spin and stop

- Component: Text (`text`)
- Timing: Switch
- Tech: CSS
- Uses: Numbers & data
- Style / keywords: 文字切換
- Tag: Reveal
- Example text: "WIN" (stage background: dark)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Slot Text" motion effect: Each character sits in a slot-machine reel window (with inner shadows top and bottom); the reels scroll quickly upward through random characters, then slow down from left to right and stop on the result (with a slight bounce), hold, and spin again. About 4 s per loop.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx65">`, preview text "WIN". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Slot Text".

### JavaScript — `FX[65]` from `site/fx.js`

```js
65(s,x,card){const w=el('div','w');s.append(w);const tg=chars(x).slice(0,4);const pool=[...TL('大吉利福壽財中凶7★♥','WINLUCKJACKPOT7★♥')];const spin=()=>{w.innerHTML='';tg.forEach((t,i)=>{const r=el('div','reel');const st=el('div','strip');const n=18+i*6;for(let k=0;k<n;k++){const e=el('span');e.textContent=k===n-1?t:pool[Math.floor(Math.random()*pool.length)];st.append(e)}r.append(st);w.append(r);st.animate([{transform:'translateY(0)'},{transform:`translateY(calc(${-(n-1)} * 20cqw))`}],{duration:1400+i*500,easing:'cubic-bezier(.2,.75,.25,1.04)',fill:'forwards'})})};spin();card._timers.push(setInterval(spin,4200))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx65` rules from `site/fx.css`

```css
.fx65 .w{display:flex;gap:2cqw}
.fx65 .reel{width:17cqw;height:20cqw;overflow:hidden;background:#2b2b2b;border-radius:1.6cqw;box-shadow:inset 0 2cqw 2cqw -1cqw #000a,inset 0 -2cqw 2cqw -1cqw #000a}
.fx65 .strip{display:flex;flex-direction:column}
.fx65 .strip span{height:20cqw;display:grid;place-items:center;font-weight:900;font-size:13cqw;color:var(--a)}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #65
