# 282 · List Row Fill — 清單列滑入填滿

Hovering a list row brushes in a fill from the left as the text shifts and an arrow slides out

- Component: Layout & page (`layout`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction
- Style / keywords: 清單 列表 服務項目 選單 底色 填滿 箭頭 List Row Hover Fill Sweep Arrow Services Menu hover 懸停 滑過
- Tag: CSS hover
- Example text: "BRANDING WEB MOTION PACKAGING" (stage background: dark)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"List Row Fill" motion effect: A list of services, each row with a number, a service name and an arrow on the right, separated by thin dividers: hovering a row brushes a solid fill in from the left to cover it, the name shifts right a bit to make room, the arrow slides in from the left, and the text color inverts to stay readable; leaving sweeps the fill out to the right. About 0.5 s. (CSS: each row has an absolutely positioned fill layer with transform:scaleX(0), scaleX(1) on hover with transform-origin left; on leave transform-origin switches to right, for “in from the left, out to the right”)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx282">`, preview text "BRANDING WEB MOTION PACKAGING". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "List Row Fill".

### JavaScript — `FX[282]` from `site/fx.js`

```js
282(s,x,card){const ws=words(x).slice(0,4);const w=el('ul','ho-rw');const its=ws.map((t,i)=>{const li=el('li');li.innerHTML='<i></i><em>0'+(i+1)+'</em><b></b><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg>';li.querySelector('b').textContent=t;w.append(li);return li});s.append(w);autoHover(w,its,card,1000)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx282` rules from `site/fx.css`

_No dedicated `.fx282` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #282
