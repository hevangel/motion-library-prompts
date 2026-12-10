# 255 · Crosshair Cursor — 十字準星座標

Horizontal and vertical lines follow the cursor with live coordinates beside it

- Component: Cursor (`cursor`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, Numbers & data, Headline & hero
- Style / keywords: 十字 準星 座標 瞄準 科技 藍圖 Crosshair Coordinates Cursor Blueprint Tech 游標 滑鼠
- Tag: JS + CSS
- Example text: "Precision" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Crosshair Cursor" motion effect: On a background with a faint grid, a horizontal line and a vertical line span the whole area and cross at the cursor, with a small circle at the intersection; a small label at the cursor's lower right shows the current X and Y coordinates live in a monospace font (scaled to 1920 × 1080), tucking itself inward near the edges so it never goes off-screen. Good for tech, design tools or portfolio homepages. (JS: move both lines and the label with transform on mousemove, coordinates = cursor position / container size × 1920, 1080, padded with padStart)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx255">`, preview text "Precision". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Crosshair Cursor".

### JavaScript — `FX[255]` from `site/fx.js`

```js
255(s,x,card){const l=el('div','abs cr-xh');l.innerHTML='<i class="h"></i><i class="v"></i><b></b><em></em>';const t=T(x,Math.min(12,52/chars(x).length));l.append(t);s.append(l);const [h,v]=l.querySelectorAll('i'),rd=l.querySelector('b'),dot=l.querySelector('em');
  vpointer(l,card,(px,py)=>{const W=l.offsetWidth,H=l.offsetHeight;h.style.transform=`translateY(${py}px)`;v.style.transform=`translateX(${px}px)`;dot.style.transform=`translate(${px}px,${py}px)`;rd.textContent=`X ${String(Math.round(px/W*1920)).padStart(4,'0')}  Y ${String(Math.round(py/H*1080)).padStart(4,'0')}`;rd.style.transform=`translate(${Math.min(px+10,W-rd.offsetWidth-6)}px,${Math.min(py+10,H-rd.offsetHeight-6)}px)`})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx255` rules from `site/fx.css`

_No dedicated `.fx255` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #255
