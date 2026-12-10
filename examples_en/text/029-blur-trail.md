# 029 · Blur Trail — 殘影疾走

Dashes past with a motion trail

- Component: Text (`text`)
- Timing: Enter
- Tech: CSS
- Uses: Transition
- Style / keywords: 流動背景
- Tag: Speed · Dash
- Example text: "DASH" (stage background: dark)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Blur Trail" motion effect: The text races in from off-screen left to the center with an italic slant, stops briefly, then dashes out to the right, trailing 4 semi-transparent blurred afterimages while horizontal speed lines flash in the background. About 2.6 s per loop, a sense of speed.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx29">`, preview text "DASH". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Blur Trail".

### JavaScript — `FX[29]` from `site/fx.js`

```js
29(s,x){s.append(el('div','lines'));const w=el('div','w');for(let k=4;k>=1;k--){const g=T(x,20);g.classList.add('g');g.style.setProperty('--op',(.5/k).toFixed(2));g.style.animation=`dash 2.6s ${-0.035*k}s infinite cubic-bezier(.7,0,.3,1)`;w.append(g)}w.append(T(x,20));s.append(w)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx29` rules from `site/fx.css`

```css
.fx29 .w{position:relative}
.fx29 .t{animation:dash 2.6s infinite cubic-bezier(.7,0,.3,1);color:#fff}
.fx29 .g{position:absolute;left:0;top:0;color:var(--a);filter:blur(3px);opacity:var(--op)}
.fx29 .lines{position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent 0 9%,#ffffff10 9% 10%);animation:fl2 2.6s infinite}
@keyframes dash{0%{transform:translateX(-130cqw) skewX(-20deg)}45%{transform:translateX(0) skewX(-12deg)}55%{transform:translateX(0) skewX(0)}62%{transform:translateX(-2cqw)}100%{transform:translateX(140cqw) skewX(-20deg)}}
@keyframes fl2{0%,30%,60%,100%{opacity:0}40%,90%{opacity:1}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #29
