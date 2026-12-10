# 247 · Dropdown Reveal — 下拉選單展開

Opening the dropdown pops the panel down, options slide in one by one and the arrow flips

- Component: Form & control (`control`)
- Timing: Switch
- Tech: CSS
- Uses: UI interaction
- Style / keywords: 下拉選單 選單 展開 選項 依序 Dropdown Select Menu Stagger Reveal 表單 控制項
- Tag: transition-delay
- Example text: "LONDON PARIS TOKYO SEOUL TAIPEI" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Dropdown Reveal" motion effect: A dropdown menu: when the menu button is tapped, the arrow on the right flips 180° and the options panel below opens from its top edge with a slight bounce (scaleY 0.6 → 1, fading in), while the options inside slide down and fade in one after another (about 0.05 s apart); hovering an option lights its background faintly; choosing one closes the panel and shows the selected value on the button. (CSS: panel transform-origin:top with a cubic-bezier(.3,1.3,.5,1) transition; each option sets --i, with transition-delay: calc(var(--i) × 0.05s) when opening)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx247">`, preview text "LONDON PARIS TOKYO SEOUL TAIPEI". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Dropdown Reveal".

### JavaScript — `FX[247]` from `site/fx.js`

```js
247(s,x,card){const ws=words(x);const w=el('div','fm-dd');w.innerHTML='<button type="button" class="fm-dh"><span></span><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></button><ul></ul>';const sp=w.querySelector('.fm-dh span'),ul=w.querySelector('ul');sp.textContent=ws[0];
  ws.slice(0,4).forEach((t,i)=>{const li=el('li');li.style.setProperty('--i',i);li.textContent=t;li.onclick=()=>{real=Date.now();sp.textContent=t;w.classList.remove('open')};ul.append(li)});s.append(w);let real=0;
  w.querySelector('.fm-dh').onclick=()=>{real=Date.now();w.classList.toggle('open')};card._timers.push(setInterval(()=>{if(Date.now()-real<5000)return;w.classList.toggle('open')},1600))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx247` rules from `site/fx.css`

_No dedicated `.fx247` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #247
