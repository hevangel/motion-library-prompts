# 120 · Hover Image Reveal — 清單懸停預覽圖

Hovering a work list floats a preview image by the cursor that tilts with movement

- Component: Cursor (`cursor`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, Headline & hero
- Style / keywords: 游標 清單 列表 預覽 圖片 浮出 跟隨 Hover Image Reveal List Preview Follow Cursor Portfolio
- Tag: Hover preview
- Example text: "BRANDING WEBSITES PACKAGING ILLUSTRATION" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Hover Image Reveal" motion effect: A list of works in large type (work name on the left, number on the right, thin dividers between rows), with unselected rows faded. When the cursor moves onto a row, its text sharpens and nudges right, while a preview image of that work grows in next to the cursor and follows it; the faster you move sideways, the more the image tilts in that direction. Moving to another row swaps the image, and leaving the list shrinks it away. (How: the preview is position:absolute + pointer-events:none, translated to the cursor on mousemove, rotation computed from horizontal speed with a cap; image swaps use opacity / scale transitions)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx120">`, preview text "BRANDING WEBSITES PACKAGING ILLUSTRATION". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Hover Image Reveal".

### JavaScript — `FX[120]` from `site/fx.js`

```js
120(s,x,card){const l=el('div','abs hl');const rows=words(x).slice(0,4).map((w,i)=>{const r=el('div','hr');r.innerHTML=`<b></b><span>0${i+1}</span>`;r.querySelector('b').textContent=w;l.append(r);return r});const im=el('div','himg');l.append(im);s.append(l);let lx=0;
  vpointer(l,card,(px,py)=>{const i=rows.findIndex(r=>py>=r.offsetTop&&py<r.offsetTop+r.offsetHeight);rows.forEach((r,k)=>r.classList.toggle('on',k===i));im.classList.toggle('on',i>=0);if(i>=0)im.style.background=`linear-gradient(135deg,${GC[i%5]},${GC[(i+2)%5]})`;
    const vx=px-lx;lx=px;im.style.transform=`translate(${px}px,${py}px) rotate(${Math.max(-12,Math.min(12,vx*.8))}deg)`})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx120` rules from `site/fx.css`

_No dedicated `.fx120` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #120
