# 244 · Range Slider Bubble — 滑桿數值氣泡

Dragging the slider pops up a value bubble that follows the handle

- Component: Form & control (`control`)
- Timing: Drag & gesture
- Tech: CSS
- Uses: UI interaction, Numbers & data
- Style / keywords: 滑桿 拉桿 數值 氣泡 範圍 音量 Range Slider Tooltip Bubble Value Input 表單 控制項
- Tag: input range
- Example text: "VOLUME" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Range Slider Bubble" motion effect: A range slider: the part of the track already passed is filled; when the handle is held or dragged it grows slightly and a value bubble with a small triangle pops up right above it, following the handle horizontally and showing the number live; on release the bubble shrinks and fades. (CSS: style input[type=range]'s track and ::-webkit-slider-thumb; the track fill is a background linear-gradient using a percentage CSS variable; the bubble is an absolutely positioned output with left = handle width / 2 + (track width − handle width) × percentage, popping with scale and opacity)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx244">`, preview text "VOLUME". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Range Slider Bubble".

### JavaScript — `FX[244]` from `site/fx.js`

```js
244(s,x,card){const w=el('div','fm-rg');w.innerHTML='<label></label><div class="fm-rt"><input type="range" min="0" max="100" value="40"><output></output></div>';w.querySelector('label').textContent=x;s.append(w);const r=w.querySelector('input'),o=w.querySelector('output');
  const upd=()=>{const v=+r.value;w.style.setProperty('--p',v);o.textContent=v};r.addEventListener('input',upd);upd();let real=0;['pointerdown','focus'].forEach(e=>r.addEventListener(e,()=>{real=Date.now();w.classList.add('drag')}));['pointerup','blur'].forEach(e=>r.addEventListener(e,()=>w.classList.remove('drag')));
  let t=0;card._kill.push(()=>{});ticks.set(card,tm=>{if(Date.now()-real<5000)return;r.value=Math.round(50+42*Math.sin(tm*.9));upd();w.classList.toggle('drag',Math.cos(tm*.9)>-.3)})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx244` rules from `site/fx.css`

_No dedicated `.fx244` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #244
