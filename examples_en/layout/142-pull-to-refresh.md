# 142 · Pull to Refresh — 下拉重新整理

Pull the list down, a spinner appears, release to load and spring back

- Component: Layout & page (`layout`)
- Timing: Drag & gesture
- Tech: GSAP
- Uses: App UI, UI interaction
- Style / keywords: 下拉 重新整理 刷新 列表 手勢 Pull Refresh Spinner Gesture App 手機 行動裝置 微互動 Mobile App Micro-interaction
- Tag: Pull to refresh
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Pull to Refresh" motion effect: On a mobile list page, pulling down from the top moves the list with the finger (with increasing resistance), revealing a round loading icon above whose rotation increases with the pull distance; on release the icon keeps spinning while loading, then the list springs smoothly back to the top and the newest item briefly highlights before fading back. (GSAP: get the pull distance with Draggable or Observer and multiply by a damping factor; on release a timeline: spinner rotation → list y back to 0 (power3.out) → new item's background fades)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx142">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Pull to Refresh".

### JavaScript — `FX[142]` from `site/fx.js`

```js
142(s){const ph=phone(s);const sp=el('i','ptr');const fg=el('i','tap');const list=el('div','pl');for(let i=0;i<7;i++)list.append(mrow(i));ph.append(sp,list,fg);const H=()=>ph.offsetHeight;
  gsap.timeline({repeat:-1,repeatDelay:.6}).set([sp,fg],{opacity:0},0).set(fg,{y:()=>H()*.3},0).to(fg,{opacity:.7,duration:.2},.2)
    .to([list,fg],{y:i=>i?H()*.48:H()*.17,duration:.7,ease:'power2.out'},.3).fromTo(sp,{opacity:0,rotation:0},{opacity:1,rotation:240,duration:.7,ease:'power2.out'},.3).to(fg,{opacity:0,duration:.2})
    .to(sp,{rotation:'+=720',duration:1.2,ease:'none'}).to(list,{y:0,duration:.5,ease:'power3.out'}).to(sp,{opacity:0,duration:.2},'<').fromTo(list.firstChild,{backgroundColor:'rgba(255,255,255,.12)'},{backgroundColor:'rgba(255,255,255,0)',duration:1})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx142` rules from `site/fx.css`

_No dedicated `.fx142` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #142
