# 204 · Push Side Drawer — 側邊抽屜推移

Opening the menu shrinks the page and pushes it right to reveal the menu underneath

- Component: Layout & page (`layout`)
- Timing: Hover & click, Switch
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 側邊選單 抽屜 推移 縮小 off-canvas 手機 Side Drawer Push Menu Off Canvas Scale 版面 頁面 網頁結構
- Tag: CSS transform
- Example text: "HOME WORK SERVICES CONTACT" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Push Side Drawer" motion effect: Clicking the hamburger icon pushes the current page to the right and shrinks it to about 86%, adding rounded corners and a shadow as if it were a card pushed aside, revealing the menu hidden underneath, whose items slide in from the left one by one and fade in; clicking again slides the page back over the menu. About 0.55 s, ease-in-out. (CSS: the content layer transform:translateX(38%) scale(.86) with transform-origin at the left middle, transitioning border-radius too; menu items staggered with transition-delay)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx204">`, preview text "HOME WORK SERVICES CONTACT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Push Side Drawer".

### JavaScript — `FX[204]` from `site/fx.js`

```js
204(s,x,card){const w=el('div','ly-dw');w.innerHTML='<nav class="ly-dr"><b>MENU</b></nav><div class="ly-ct"><div class="ly-cb"><i class="ly-hm"></i></div><b></b><i class="ly-bl"></i><i class="ly-bl s"></i><div class="ly-gr"><i></i><i></i></div></div>';const dr=w.querySelector('.ly-dr');words(x).slice(0,4).forEach(v=>{const a=el('span');a.textContent=v;dr.append(a)});
  w.querySelector('.ly-ct b').textContent=TL('首頁','Home');w.querySelectorAll('.ly-gr i').forEach((e,i)=>e.style.background=GC[i+1]);s.append(w);let real=0;w.querySelector('.ly-hm').onclick=()=>{real=Date.now();w.classList.toggle('ly-open')};
  card._timers.push(setInterval(()=>{if(Date.now()-real>4000)w.classList.toggle('ly-open')},2000))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx204` rules from `site/fx.css`

_No dedicated `.fx204` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #204
