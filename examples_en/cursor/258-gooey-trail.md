# 258 · Gooey Trail — 黏液拖尾

A string of blobs follows the cursor, merging and stretching like slime

- Component: Cursor (`cursor`)
- Timing: Hover & click
- Tech: CSS
- Uses: Headline & hero, Background decor
- Style / keywords: 黏液 融合 拖尾 液態 Gooey Blob Trail Cursor SVG Filter Liquid 游標 滑鼠
- Tag: SVG goo filter
- Example text: "Gooey" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Gooey Trail" motion effect: A string of blobs of decreasing size follows the cursor, the first close behind the mouse and each following the one before it, forming a tail; a blur-plus-contrast filter merges the blobs so they look like a lump of slime being stretched into thin strands, pulling back into a blob when stopped. The foreground text uses a blend mode so the parts covered by the slime invert. (SVG filter: feGaussianBlur stdDeviation about 6 + feColorMatrix boosting alpha (e.g. 0 0 0 22 −9) for the goo effect, applied to the container holding all the blobs; JS lerps each blob toward the previous one each frame)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx258">`, preview text "Gooey". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Gooey Trail".

### JavaScript — `FX[258]` from `site/fx.js`

```js
258(s,x,card){const id='cg'+Math.random().toString(36).slice(2);const l=el('div','abs cr-go');l.innerHTML=`<svg width="0" height="0" style="position:absolute"><filter id="${id}"><feGaussianBlur in="SourceGraphic" stdDeviation="6"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 22 -9"/></filter></svg><div class="cr-gb" style="filter:url(#${id})"></div>`;const gb=l.querySelector('.cr-gb');
  const N=8,B=[...Array(N)].map((_,i)=>{const b=el('i');b.style.setProperty('--s',1-i/N*.7);gb.append(b);return{e:b,x:0,y:0}});const t=T(x,Math.min(12,52/chars(x).length));t.classList.add('cr-gt');l.append(t);s.append(l);let tx=0,ty=0;
  vpointer(l,card,(px,py)=>{tx=px;ty=py});const prev=ticks.get(card);ticks.set(card,tm=>{prev&&prev(tm);let ax=tx,ay=ty;B.forEach((b,i)=>{b.x+=(ax-b.x)*(i?.45:.3);b.y+=(ay-b.y)*(i?.45:.3);b.e.style.transform=`translate(${b.x}px,${b.y}px) translate(-50%,-50%) scale(var(--s))`;ax=b.x;ay=b.y})})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx258` rules from `site/fx.css`

_No dedicated `.fx258` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #258
