# 007 · Text Kaleido — 文字萬花筒

A spinning kaleidoscope of text

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Background decor, Logo & brand
- Style / keywords: 3D 空間旋轉
- Tag: Psychedelic · MV
- Example text: "KALEIDO" (stage background: cream)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Text Kaleido" motion effect: The same word is copied 12 times and arranged radially around the center like a flower; the whole thing rotates slowly while each copy breathes in and out, creating a kaleidoscope. Neighboring copies alternate between a darker and a lighter tone. About 7 s per rotation.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx7">`, preview text "KALEIDO". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Text Kaleido".

### JavaScript — `FX[7]` from `site/fx.js`

```js
7(s,x){const k=el('div','k');for(let i=0;i<12;i++){const sp=el('span');sp.innerHTML=`<span class="in">${x}</span>`;sp.style.transform=`rotate(${i*30}deg) translateY(-50%)`;k.append(sp)}s.append(k)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx7` rules from `site/fx.css`

```css
.fx7 .k{position:relative;width:1px;height:1px;animation:spin 7s linear infinite}
.fx7 .k span{position:absolute;left:0;top:0;font-weight:900;font-size:6cqw;transform-origin:0 0;white-space:nowrap;color:#2a3a12}
.fx7 .k span:nth-child(odd){color:#7a9a1c}
.fx7 .k .in{display:inline-block;animation:kpulse 2.4s ease-in-out infinite}
@keyframes kpulse{0%,100%{transform:translateX(2cqw)}50%{transform:translateX(8cqw)}}
@keyframes spin{to{transform:rotate(360deg)}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #7
