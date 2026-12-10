# 314 · Speed Dial FAB — 浮動按鈕展開選單

The “+” button at bottom right turns into “×” as small action buttons and labels pop up above it

- Component: Layout & page (`layout`)
- Timing: Switch
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 浮動按鈕 FAB 展開 快捷 動作 Speed Dial Floating Action Button Menu 版面 頁面
- Tag: CSS transition
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-21

**AI prompt (site copy format):**

```text
"Speed Dial FAB" motion effect: A round floating action button (+) at the bottom right of the screen: tapping rotates it 135° into ×, lays a semi-transparent overlay over the background, and pops up three small round action buttons above it from bottom to top, each with a text label on its left (e.g. New note, Take photo, Share link), springing up from small and slightly low; tapping again or tapping the overlay retracts them in reverse order. (CSS: when .open the main button rotate(135deg); each action sets --i and transitions transform: translateY + scale, with transition-delay by index, reversed when closing)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx314">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Speed Dial FAB".

### JavaScript — `FX[314]` from `site/fx.js`

```js
314(s,x,card){const f=lyPage(s);f.insertAdjacentHTML('beforeend',TL('<div class="pg-pc"><b>文件</b><i class="ly-bl"></i><i class="ly-bl s"></i><i class="ly-bl"></i></div><div class="pg-bd"></div>','<div class="pg-pc"><b>Docs</b><i class="ly-bl"></i><i class="ly-bl s"></i><i class="ly-bl"></i></div><div class="pg-bd"></div>'));const dial=el('div','pg-dl');const A=[['✎',TL('新增筆記','New note')],['📷',TL('拍照','Take photo')],['🔗',TL('分享連結','Share link')]];dial.innerHTML=A.map(([i,l],k)=>`<div class="pg-da" style="--i:${k}"><span></span><button aria-label="${l}">${i}</button></div>`).join('')+TL('<button class="pg-fab" aria-label="更多">+</button>','<button class="pg-fab" aria-label="More">+</button>');dial.querySelectorAll('.pg-da span').forEach((sp,k)=>sp.textContent=A[k][1]);f.append(dial);
  let real=0;const tog=o=>f.classList.toggle('pg-dopen',o);dial.querySelector('.pg-fab').onclick=()=>{real=Date.now();tog(!f.classList.contains('pg-dopen'))};f.querySelector('.pg-bd').onclick=()=>{real=Date.now();tog(false)};
  card._timers.push(setInterval(()=>{if(Date.now()-real>5000)tog(!f.classList.contains('pg-dopen'))},1700))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx314` rules from `site/fx.css`

_No dedicated `.fx314` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #314
