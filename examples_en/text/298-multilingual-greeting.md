# 298 · Multilingual Greeting — 多語問候切換

“Hello” in different languages cycles with blurry fades as the frame width smoothly follows

- Component: Text (`text`)
- Timing: Switch, Idle loop
- Tech: GSAP
- Uses: Headline & hero
- Style / keywords: 多語 問候 你好 Hello 切換 國際 Multilingual Greeting Hello Languages Rotate 文字 標題 動態文字
- Tag: GSAP
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Multilingual Greeting" motion effect: The hero headline cycles through “hello” in different languages (Hello, 你好, こんにちは, Bonjour, Hola, 안녕하세요, Ciao), switching about every 1.6 s: the old word blurs and fades out upward while the new one fades in from below, sharpening; since each word is a different length, the container around the text smoothly resizes to the new word's width, so the small dot after it also moves smoothly instead of jumping. (GSAP: measure the new word's width first (with a hidden measuring element), tween the container width to it with power3.inOut; the text fades in and out with opacity, filter:blur and y)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx298">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Multilingual Greeting".

### JavaScript — `FX[298]` from `site/fx.js`

```js
298(s,x){const G=['Hello','你好','こんにちは','Bonjour','Hola','안녕하세요','Ciao'];const w=el('div','tx-ml');w.innerHTML='<span class="tx-mw"><b></b></span><i class="tx-dot"></i>';const box=w.querySelector('.tx-mw'),b=box.querySelector('b');s.append(w);let k=0;
  const ms=el('span','tx-me');w.append(ms);const meas=t=>{ms.textContent=t;return ms.offsetWidth};
  const go=()=>{const t=G[k++%G.length];const wd=meas(t);gsap.timeline().to(b,{opacity:0,filter:'blur(8px)',y:'-.3em',duration:.3,ease:'power2.in'}).add(()=>{b.textContent=t}).to(box,{width:wd,duration:.45,ease:'power3.inOut'},'<').fromTo(b,{opacity:0,filter:'blur(8px)',y:'.3em'},{opacity:1,filter:'blur(0px)',y:0,duration:.4,ease:'power2.out'})};
  b.textContent=G[0];requestAnimationFrame(()=>{box.style.width=meas(G[0])+'px';k=1});gsap.timeline({repeat:-1}).add(go,1.4).add(()=>{},1.6)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx298` rules from `site/fx.css`

_No dedicated `.fx298` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #298
