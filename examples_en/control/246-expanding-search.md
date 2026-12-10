# 246 · Expanding Search — 展開搜尋框

Normally a round magnifier button; tap to expand it left into a search box

- Component: Form & control (`control`)
- Timing: Switch
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 搜尋 放大鏡 展開 收合 導覽列 Expanding Search Bar Icon Input Header 表單 控制項
- Tag: CSS transition
- Example text: "SEARCH WORK…" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Expanding Search" motion effect: Search in a nav bar: normally just a round magnifier button; when tapped it smoothly expands to the left into a long search box (about 0.5 s), the input text fades in only after it's half open, and the magnifier rotates 90° with a ring lighting up around it; when the input loses focus and is empty, it collapses back into the round button. (CSS: container overflow:hidden, width transitions from the button's width to the expanded width with cubic-bezier(.6,0,.2,1); input opacity with transition-delay; JS toggles a class and focuses the input)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx246">`, preview text "SEARCH WORK…". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Expanding Search".

### JavaScript — `FX[246]` from `site/fx.js`

```js
246(s,x,card){const w=el('div','fm-sr');w.innerHTML=TL('<input type="search" aria-label="搜尋"><button type="button" aria-label="搜尋"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg></button>','<input type="search" aria-label="Search"><button type="button" aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg></button>');const inp=w.querySelector('input');inp.placeholder=x;s.append(w);
  w.querySelector('button').onclick=()=>{real=Date.now();if(w.classList.contains('open')&&!inp.value){w.classList.remove('open');inp.blur()}else{w.classList.add('open');inp.focus()}};inp.addEventListener('blur',()=>{if(!inp.value)w.classList.remove('open')});let real=0;
  card._timers.push(setInterval(()=>{if(Date.now()-real<6000||document.activeElement===inp)return;w.classList.toggle('open')},1800))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx246` rules from `site/fx.css`

_No dedicated `.fx246` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #246
