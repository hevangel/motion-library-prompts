# 307 · Folding Card — 對折邀請卡

Like a real card, the cover opens in 3D from the left to reveal an image and text inside

- Component: Card & group (`card`)
- Timing: Switch
- Tech: GSAP
- Uses: UI interaction, Headline & hero
- Style / keywords: 卡片 對折 邀請卡 賀卡 打開 3D Folding Greeting Invitation Card Open 卡片 群組
- Tag: GSAP 3D
- Example text: "YOU ARE INVITED" (stage background: dark)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Folding Card" motion effect: A folded invitation card: at first only the cover shows (accent background, big title and “Tap to open”); tapping opens the cover 180° to the left around its left edge in 3D (about 0.9 s); the inside of the cover is an image and the right side reveals the invitation text and date; the whole card shifts right at the same time so it stays centered once open; tapping again closes it. (CSS 3D: perspective on the container; the cover transform-origin:left, preserve-3d, front and back backface-visibility:hidden with the back rotateY(180deg); a GSAP timeline tweens the cover rotationY 0 → −180 and the card xPercent 0 → 50 together, toggling play / reverse)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx307">`, preview text "YOU ARE INVITED". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Folding Card".

### JavaScript — `FX[307]` from `site/fx.js`

```js
307(s,x,card){const w=el('div','cg-fo');w.innerHTML=TL('<div class="cg-ins"><p>邀請你參加<br>我們的週年派對 🎉</p><small>11 / 08 · 19:00</small></div><div class="cg-cv"><div class="fr"><b></b><small>點一下打開</small></div><div class="bk">','<div class="cg-ins"><p>Join us for<br>our anniversary party 🎉</p><small>Nov 8 · 7 PM</small></div><div class="cg-cv"><div class="fr"><b></b><small>Tap to open</small></div><div class="bk">')+mdImg(1)+'</div></div>';w.querySelector('.fr b').textContent=x;s.append(w);
  const cv=w.querySelector('.cg-cv');let open=false,real=0;const tl=gsap.timeline({paused:true}).to(cv,{rotationY:-180,duration:.9,ease:'power2.inOut'}).to(w,{xPercent:50,duration:.9,ease:'power2.inOut'},0);
  const tog=()=>{open=!open;open?tl.play():tl.reverse()};w.onclick=()=>{real=Date.now();tog()};card._timers.push(setInterval(()=>{if(Date.now()-real>5000)tog()},2600))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx307` rules from `site/fx.css`

_No dedicated `.fx307` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #307
