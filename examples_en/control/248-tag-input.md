# 248 · Tag Input — 標籤輸入

Typed text becomes a popping tag on Enter; × or Backspace shrinks it away

- Component: Form & control (`control`)
- Timing: Enter, Exit
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 標籤 tag chip 輸入 關鍵字 興趣 Tag Input Chips Token Field 表單 控制項
- Tag: JS + CSS
- Example text: "DESIGN MOTION FRONTEND ILLUSTRATION BRAND" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Tag Input" motion effect: A tag input: after typing, pressing Enter (or a comma) turns the text into a pill tag that springs in from 0 just before the input caret; each tag has an × on the right, and clicking it or pressing Backspace in an empty input shrinks and fades the last tag while the content after it closes the gap smoothly; the whole field's border lights up on focus. (JS: keydown handles Enter / comma / Backspace, inserting new elements before the input; CSS keyframes: enter scale 0→1 with cubic-bezier(.3,1.6,.5,1), exit scale→0 collapsing with a negative margin-right, remove the element on animationend)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx248">`, preview text "DESIGN MOTION FRONTEND ILLUSTRATION BRAND". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Tag Input".

### JavaScript — `FX[248]` from `site/fx.js`

```js
248(s,x,card){const w=el('div','fm-tg');w.innerHTML=TL('<div class="fm-tb"><input aria-label="新增標籤" placeholder="輸入後按 Enter"></div>','<div class="fm-tb"><input aria-label="Add tag" placeholder="Type, then Enter"></div>');const tb=w.querySelector('.fm-tb'),inp=tb.querySelector('input');s.append(w);let real=0;
  const add=t=>{t=t.trim();if(!t)return;const c=el('span','fm-chip');c.innerHTML=TL('<b></b><button type="button" aria-label="移除">×</button>','<b></b><button type="button" aria-label="Remove">×</button>');c.querySelector('b').textContent=t;c.querySelector('button').onclick=()=>{real=Date.now();del(c)};tb.insertBefore(c,inp)};
  const del=c=>{c.classList.add('out');c.addEventListener('animationend',()=>c.remove(),{once:true})};
  inp.addEventListener('keydown',e=>{real=Date.now();if((e.key==='Enter'||e.key===',')&&inp.value.trim()){e.preventDefault();add(inp.value);inp.value=''}else if(e.key==='Backspace'&&!inp.value){const cs=tb.querySelectorAll('.fm-chip:not(.out)');if(cs.length)del(cs[cs.length-1])}});
  const ws=words(x);ws.slice(0,2).forEach(add);let k=2;card._timers.push(setInterval(()=>{if(Date.now()-real<6000||document.activeElement===inp)return;const cs=tb.querySelectorAll('.fm-chip:not(.out)');if(cs.length>=3)del(cs[0]);else add(ws[k++%ws.length])},1300))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx248` rules from `site/fx.css`

_No dedicated `.fx248` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #248
