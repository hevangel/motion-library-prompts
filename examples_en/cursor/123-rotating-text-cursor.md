# 123 · Rotating Text Cursor — 旋轉文字環游標

A ring of text keeps spinning around the cursor

- Component: Cursor (`cursor`)
- Timing: Hover & click, Idle loop
- Tech: CSS
- Uses: UI interaction, Logo & brand
- Style / keywords: 游標 文字環 環狀文字 旋轉 圓形文字 Rotating Text Ring Circular Text Cursor Badge SCROLL
- Tag: SVG textPath
- Example text: "SCROLL · EXPLORE" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Rotating Text Cursor" motion effect: The system cursor is hidden and replaced with a small dot surrounded by a ring of text (e.g. “SCROLL · EXPLORE ·” repeated) that keeps slowly rotating (about 8 s per turn), the whole thing following the cursor with a slight lag; the big background headline stays very faint so the cursor is the focus. (How: an SVG circle path + textPath with textLength so the text exactly fills the circle; the outer layer's transform follows the cursor, the inner svg rotates with a CSS animation)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx123">`, preview text "SCROLL · EXPLORE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Rotating Text Cursor".

### JavaScript — `FX[123]` from `site/fx.js`

```js
123(s,x,card){const l=el('div','abs gl tcur');l.append(T(TL('探索作品','Explore work'),12));const id='tc'+Math.random().toString(36).slice(2);const u=x+' • ';const c=el('div','tcr');
  c.innerHTML=`<svg viewBox="0 0 100 100"><defs><path id="${id}" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"/></defs><text font-size="10" font-weight="800"><textPath href="#${id}" textLength="236" lengthAdjust="spacing"></textPath></text></svg><i></i>`;
  c.querySelector('textPath').textContent=rep(u,Math.max(1,Math.round(24/chars(u).length)));l.append(c);s.append(l);vpointer(l,card,(px,py)=>c.style.transform=`translate(${px}px,${py}px)`)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx123` rules from `site/fx.css`

_No dedicated `.fx123` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #123
