# 241 · Animated Checkbox — 勾選框打勾

Checking pops the box, the check draws like a pen stroke and the item gets a strikethrough

- Component: Form & control (`control`)
- Timing: Switch
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 勾選框 核取方塊 打勾 待辦 清單 todo Checkbox Check Animation Todo List 表單 控制項
- Tag: stroke-dashoffset
- Example text: "COFFEE EMAIL DESK" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Animated Checkbox" motion effect: Checkboxes in a to-do list: when checked, the box shrinks and then springs a little bigger (about 0.4 s) as it fills; the check mark inside is drawn from bottom left to top right like a pen stroke; the item text on the right fades and gets a strikethrough. Unchecking reverses it. (CSS: hide the native checkbox and draw a custom box with an SVG check; the check path animates stroke-dashoffset from its full length to 0 with stroke-dasharray; :checked + styles switch, the box bounces with scale keyframes; keep a :focus-visible outline for keyboard users)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx241">`, preview text "COFFEE EMAIL DESK". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Animated Checkbox".

### JavaScript — `FX[241]` from `site/fx.js`

```js
241(s,x,card){const ws=words(x);const w=el('div','fm-ck');ws.slice(0,3).forEach((t,i)=>{const l=el('label');l.innerHTML='<input type="checkbox"><i><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg></i><span></span>';l.querySelector('span').textContent=t;if(i===0)l.querySelector('input').checked=true;w.append(l)});s.append(w);
  const ins=[...w.querySelectorAll('input')];let real=0,k=0;w.addEventListener('pointerdown',()=>real=Date.now());card._timers.push(setInterval(()=>{if(Date.now()-real<5000)return;const i=ins[k++%ins.length];i.checked=!i.checked},1100))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx241` rules from `site/fx.css`

_No dedicated `.fx241` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #241
