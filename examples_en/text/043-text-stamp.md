# 043 · Text Stamp — 印章

Stamped on one by one like a seal

- Component: Text (`text`)
- Timing: Enter
- Tech: CSS
- Uses: Emphasis
- Style / keywords: 衝擊登場 Canva 風格 Canva Stomp 重擊
- Tag: Notice · Decision
- Example text: "APPROVED" (stage background: cream)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Text Stamp" motion effect: Two stamps with thick borders slap down at an angle from 2.4× size with a “thunk”, shrink back slightly and stop; the stamp face has a slightly worn texture, and the two land one after the other. About 2.8 s per loop.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx43">`, preview text "APPROVED". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Text Stamp".

### JavaScript — `FX[43]` from `site/fx.js`

```js
43(s,x){[[x,'-9deg','18%','24%','0s'],[TL('核准','OK'),'7deg','55%','46%','.55s']].forEach(([w,r,l,t,d])=>{const e=el('div','st');e.textContent=w;e.style.cssText+=`;left:${l};top:${t};--r:${r};--d:${d}`;s.append(e)})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx43` rules from `site/fx.css`

```css
.fx43 .st{position:absolute;font-weight:900;color:var(--a);border:.7cqw solid var(--a);border-radius:1.4cqw;padding:.4cqw 2.4cqw;font-size:8cqw;animation:stamp 2.8s var(--d) infinite both;-webkit-mask:repeating-radial-gradient(circle at 30% 40%,#000 0 3px,#000c 3px 4px)}
@keyframes stamp{0%{opacity:0;transform:rotate(var(--r)) scale(2.4)}9%{opacity:1;transform:rotate(var(--r)) scale(.93)}13%,82%{opacity:1;transform:rotate(var(--r)) scale(1)}95%,100%{opacity:0;transform:rotate(var(--r))}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #43
