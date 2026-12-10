# 203 · Hamburger Menu Reveal — 漢堡選單展開

Three lines turn into an X as a full-screen menu expands in a circle from the button

- Component: Layout & page (`layout`)
- Timing: Hover & click, Switch
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 漢堡選單 選單 全螢幕 導覽 手機版 叉叉 Hamburger Menu Overlay Fullscreen Nav Toggle 版面 頁面 網頁結構
- Tag: clip-path
- Example text: "HOME WORK SERVICES CONTACT" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Hamburger Menu Reveal" motion effect: Clicking the hamburger button at the top right morphs its three lines into an X (top and bottom lines rotate ±45° and move to the middle, the middle one shrinks and fades), while a full-screen menu expands from the button's position with a circular mask and the menu items slide up and fade in from top to bottom (about 0.07 s apart); clicking again reverses it. About 0.6 s, ease-in-out. (CSS: toggle an open class; the menu layer goes clip-path:circle(0% at button position) → circle(150%); lines transition top and rotate; items have transition-delay increasing by index)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx203">`, preview text "HOME WORK SERVICES CONTACT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Hamburger Menu Reveal".

### JavaScript — `FX[203]` from `site/fx.js`

```js
203(s,x,card){const f=lyPage(s,true);const bt=el('button','ly-hb');bt.setAttribute('aria-label',TL('選單','Menu'));bt.innerHTML='<i></i><i></i><i></i>';const ov=el('nav','ly-ov');words(x).slice(0,4).forEach((v,i)=>{const a=el('span');a.textContent=v;a.style.setProperty('--i',i);ov.append(a)});f.append(ov,bt);
  let real=0;const tog=()=>f.classList.toggle('ly-open');bt.onclick=()=>{real=Date.now();tog()};card._timers.push(setInterval(()=>{if(Date.now()-real>4000)tog()},2200))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx203` rules from `site/fx.css`

_No dedicated `.fx203` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #203
