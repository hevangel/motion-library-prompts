# 041 · Word Burst — 文字爆開

A word pops out with a bang

- Component: Text (`text`)
- Timing: Enter
- Tech: CSS
- Uses: Emphasis
- Style / keywords: 衝擊登場 Canva 風格 Canva Pop 跳出
- Tag: Emphasis · Highlight
- Example text: "POW" (stage background: dark)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Word Burst" motion effect: The text pops from 0 up to 1.25× and settles back to normal size, while a ring of short lines bursts out from the center and fades away. About 1.8 s per loop, for emphasis and highlights.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx41">`, preview text "POW". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Word Burst".

### JavaScript — `FX[41]` from `site/fx.js`

```js
41(s,x){const r=el('div','rays');for(let i=0;i<14;i++){const e=el('i');e.style.setProperty('--r',i*360/14+'deg');r.append(e)}s.append(r,T(x,Math.min(20,74/chars(x).length)))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx41` rules from `site/fx.css`

```css
.fx41 .t{color:var(--a);animation:burst 1.8s infinite cubic-bezier(.2,1.6,.4,1)}
.fx41 .rays{position:absolute;left:50%;top:50%}
.fx41 .rays i{position:absolute;left:-.4cqw;top:0;width:.8cqw;height:6cqw;background:var(--a);transform-origin:50% 0;opacity:0;animation:ray 1.8s infinite}
@keyframes burst{0%{transform:scale(0);opacity:0}25%{transform:scale(1.25);opacity:1}35%,85%{transform:scale(1);opacity:1}100%{transform:scale(1);opacity:0}}
@keyframes ray{0%,12%{opacity:0;transform:rotate(var(--r)) translateY(9cqw) scaleY(.2)}24%{opacity:1;transform:rotate(var(--r)) translateY(14cqw) scaleY(1)}45%,100%{opacity:0;transform:rotate(var(--r)) translateY(24cqw) scaleY(.3)}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #41
