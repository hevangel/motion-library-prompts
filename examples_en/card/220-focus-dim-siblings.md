# 220 · Focus Dim Siblings — 聚焦淡化其他

Hovering a card lifts it while the others fade and shrink

- Component: Card & group (`card`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction
- Style / keywords: 聚焦 淡化 其他卡片 hover 突顯 Focus Dim Siblings Highlight Spotlight 卡片 群組
- Tag: :has()
- Example text: "STARTER PRO MASTER TEAM" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Focus Dim Siblings" motion effect: A row of cards; when the mouse moves onto one, it lifts slightly and scales to 1.04× while the other cards fade, blur slightly, desaturate and shrink to 95%, focusing attention on the current one; leaving the row restores everything. About 0.45 s, ease-out. (CSS: on container :hover, lower opacity on .card:not(:hover) and add filter:blur(1px) saturate(.6) and scale(.95); the hovered card gets translateY + scale; :has() can support keyboard focus)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx220">`, preview text "STARTER PRO MASTER TEAM". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Focus Dim Siblings".

### JavaScript — `FX[220]` from `site/fx.js`

```js
220(s,x,card){const ws=words(x);const w=el('div','kd-fd');const cs=[...Array(4)].map((_,i)=>{const c=el('div','kd-fc');c.innerHTML='<i></i><b></b><em></em>';c.querySelector('i').style.background=`linear-gradient(140deg,${GC[i%5]},${GC[(i+2)%5]})`;c.querySelector('b').textContent=ws[i%ws.length];w.append(c);return c});s.append(w);autoHover(w,cs,card,1300)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx220` rules from `site/fx.css`

_No dedicated `.fx220` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #220
