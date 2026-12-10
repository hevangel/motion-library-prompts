# 141 · Toggle Switch — 開關切換

The knob stretches as it slides across and the track switches state

- Component: Form & control (`control`)
- Timing: Hover & click, Switch
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 開關 切換 switch toggle 設定 iOS 圓鈕 App 手機 行動裝置 微互動 Mobile App Micro-interaction
- Tag: CSS switch
- Example text: "NOTIFICATIONS" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Toggle Switch" motion effect: A settings-page toggle in an app: on tap, the knob slides from one side to the other, stretching horizontally mid-slide and shrinking back (like springy jelly), overshooting slightly before settling; the track switches to the accent color when on and back to a low-contrast state when off. About 0.35 s. (CSS: button role="switch"; the knob transitions left with cubic-bezier(.5,1.4,.5,1) for the overshoot, plus keyframes that widen it at 50%; remember to update aria-checked)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx141">`, preview text "NOTIFICATIONS". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Toggle Switch".

### JavaScript — `FX[141]` from `site/fx.js`

```js
141(s,x,card){const w=el('div','tgw');w.innerHTML='<span class="tgl"></span><button class="tg" role="switch" aria-checked="false"><i></i></button>';w.querySelector('.tgl').textContent=x;s.append(w);const b=w.querySelector('.tg');let real=0;
  const tog=()=>{const on=!b.classList.contains('on');b.classList.toggle('on',on);b.setAttribute('aria-checked',on)};b.onclick=()=>{real=Date.now();tog()};card._timers.push(setInterval(()=>{if(Date.now()-real>3000)tog()},1400))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx141` rules from `site/fx.css`

_No dedicated `.fx141` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #141
