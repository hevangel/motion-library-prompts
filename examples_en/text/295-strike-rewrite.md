# 295 · Strike & Rewrite — 劃掉改寫

A word is struck through in one stroke and a new word is handwritten letter by letter

- Component: Text (`text`)
- Timing: Switch
- Tech: GSAP
- Uses: Emphasis, Headline & hero
- Style / keywords: 劃掉 刪除線 改寫 修正 手寫 文案 Strikethrough Rewrite Correction Copywriting 文字 標題 動態文字
- Tag: GSAP timeline
- Example text: "CHEAP AFFORDABLE" (stage background: dark)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Strike & Rewrite" motion effect: An original word in the copy (e.g. “cheap”) is first struck through from left to right in one stroke by a slightly slanted thick line and fades; then below it a new word (e.g. “affordable”) pops in letter by letter in a handwriting-style font in the accent color, as if someone edited the copy by hand, to emphasize the better wording. (GSAP timeline: the strikethrough scaleX 0 → 1 with transform-origin:left; the original word's opacity drops to 0.4; the new word split with SplitText pops up from below in turn with back.out)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx295">`, preview text "CHEAP AFFORDABLE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Strike & Rewrite".

### JavaScript — `FX[295]` from `site/fx.js`

```js
295(s,x){const ws=words(x);const a=ws[0]||TL('便宜','cheap'),bw=ws[1]||TL('實惠','affordable');const w=el('div','tx-rw');w.innerHTML='<span class="tx-o"><b></b><i class="tx-st"></i></span><span class="tx-n"></span>';w.querySelector('.tx-o b').textContent=a;const nw=w.querySelector('.tx-n');nw.textContent=bw;w.style.fontSize=Math.min(12,50/Math.max(chars(a).length,chars(bw).length))+'cqw';s.append(w);
  const sp=SplitText.create(nw,{type:'chars'});const st=w.querySelector('.tx-st'),ob=w.querySelector('.tx-o b');
  gsap.timeline({repeat:-1,repeatDelay:.6}).set([st,sp.chars,ob],{clearProps:'all'}).set(st,{scaleX:0}).set(sp.chars,{opacity:0,y:'.3em'}).to(st,{scaleX:1,duration:.45,ease:'power2.inOut'},.6).to(ob,{opacity:.4,duration:.3},'<.2').to(sp.chars,{opacity:1,y:0,duration:.25,stagger:.12,ease:'back.out(3)'}).to(w,{opacity:0,duration:.4},'+=1.6').set(w,{opacity:1})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx295` rules from `site/fx.css`

_No dedicated `.fx295` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #295
