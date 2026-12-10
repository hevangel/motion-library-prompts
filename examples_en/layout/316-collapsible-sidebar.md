# 316 · Collapsible Sidebar — 側欄收合

An admin sidebar collapses to icons with one tap as text fades and the main area widens

- Component: Layout & page (`layout`)
- Timing: Switch
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 側邊欄 收合 展開 後台 儀表板 Collapsible Sidebar Nav Dashboard Admin 版面 頁面
- Tag: CSS transition
- Example text: "HOME REPORTS MESSAGES SETTINGS" (stage background: dark)
- Added: 2026-10-21

**AI prompt (site copy format):**

```text
"Collapsible Sidebar" motion effect: A sidebar on the left of an admin interface: tapping the collapse button at its top smoothly narrows it to fit just the icons (about 0.45 s) while each item's text fades out to the left and the main content area on the right widens in sync; expanding again fades the text back in; the current item has a faint accent background. (CSS: sidebar width transition with cubic-bezier(.6,0,.2,1); item text transitions opacity and translateX, with white-space:nowrap + overflow:hidden to avoid wrapping; main content flex:1 fills the space)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx316">`, preview text "HOME REPORTS MESSAGES SETTINGS". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Collapsible Sidebar".

### JavaScript — `FX[316]` from `site/fx.js`

```js
316(s,x,card){const ws=words(x);const w=el('div','pg-sbw');w.innerHTML=TL('<aside class="pg-side"><button class="pg-tg" aria-label="收合側欄">«</button>','<aside class="pg-side"><button class="pg-tg" aria-label="Collapse sidebar">«</button>')+['⌂','▦','✉','⚙'].map((ic,i)=>`<a class="${i?'':'on'}"><i>${ic}</i><span></span></a>`).join('')+TL('</aside><main class="pg-main"><b>儀表板</b><div class="pg-cards"><i></i><i></i><i></i></div><i class="ly-bl"></i><i class="ly-bl s"></i></main>','</aside><main class="pg-main"><b>Dashboard</b><div class="pg-cards"><i></i><i></i><i></i></div><i class="ly-bl"></i><i class="ly-bl s"></i></main>');w.querySelectorAll('.pg-side span').forEach((sp,i)=>sp.textContent=ws[i%ws.length]);s.append(w);
  let real=0;const tg=w.querySelector('.pg-tg');const tog=()=>{const c=w.classList.toggle('mini');tg.textContent=c?'»':'«';tg.setAttribute('aria-label',c?TL('展開側欄','Expand sidebar'):TL('收合側欄','Collapse sidebar'))};tg.onclick=()=>{real=Date.now();tog()};card._timers.push(setInterval(()=>{if(Date.now()-real>5000)tog()},2000))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx316` rules from `site/fx.css`

_No dedicated `.fx316` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #316
