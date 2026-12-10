# 284 · Card Info Slide Up — 資訊面板滑上

An image card shows only its title until hovered, when an info panel slides up and the image rises and zooms

- Component: Card & group (`card`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction
- Style / keywords: 卡片 資訊 面板 滑上 說明 作品 Card Info Slide Up Overlay Details Hover hover 懸停 滑過
- Tag: CSS hover
- Example text: "BEACH FOREST NIGHT" (stage background: dark)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Card Info Slide Up" motion effect: A row of portrait image cards showing only a title bar at the bottom; on hover a semi-transparent frosted info panel slides all the way up from the bottom, showing the title, a short description and a “View →” link, while the image behind moves up slightly and zooms in; leaving slides the panel back down to just the title. About 0.5 s. (CSS: panel transform: translateY(calc(100% − title bar height)), translateY(0) on :hover; the panel uses a semi-transparent background + backdrop-filter:blur; the image scale 1.08 + translateY)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx284">`, preview text "BEACH FOREST NIGHT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Card Info Slide Up".

### JavaScript — `FX[284]` from `site/fx.js`

```js
284(s,x,card){const ws=words(x);const w=el('div','ho-cg');const its=[0,1,2].map(i=>{const c=el('div','ho-cd');c.innerHTML=mdImg(i)+TL('<div class="ho-in"><b></b><p>滑過時資訊面板從底部滑上來</p><span>查看 →</span></div>','<div class="ho-in"><b></b><p>The info panel slides up on hover</p><span>View →</span></div>');c.querySelector('b').textContent=ws[i%ws.length];w.append(c);return c});s.append(w);autoHover(w,its,card,1300)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx284` rules from `site/fx.css`

_No dedicated `.fx284` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #284
