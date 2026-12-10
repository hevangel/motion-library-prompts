# 160 · Section Theme Switch — 章節主題切換

The whole page's background and text colors switch with each chapter

- Component: Background (`bg`)
- Timing: On scroll, Switch
- Tech: GSAP
- Uses: Background decor, Scroll effect, Transition
- Style / keywords: 背景 主題 切換 章節 區塊 Section Theme Background Change On Scroll Chapters 捲動 滾動 scroll ScrollTrigger scrub 捲動觸發
- Tag: ScrollTrigger toggle
- Example text: "PROLOGUE VISION WORK CONTACT" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Section Theme Switch" motion effect: The page is divided into chapters, each with its own background and text color theme; when a chapter reaches the middle of the screen, the whole page's background and text transition smoothly to that theme in about 0.6 s, switching back to the previous one when scrolling up, so each chapter has a distinct change of mood. (GSAP: one ScrollTrigger per chapter with start "top 50%", end "bottom 50%", switching CSS variables or a class onToggle; CSS transitions background / color)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx160">`, preview text "PROLOGUE VISION WORK CONTACT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Section Theme Switch".

### JavaScript — `FX[160]` from `site/fx.js`

```js
160(s,x){const sc=el('div','scr nopad thm');const TH=[['#15161a','#fff'],['#f4f1e8','#111'],['#ff7a2f','#111'],['#7c5cff','#fff']];const ws=words(x);
  const secs=ws.slice(0,4).map((v,i)=>{const e=el('section','ths');e.innerHTML=`<small>CHAPTER 0${i+1}</small><b></b><i></i><i class="s"></i>`;e.querySelector('b').textContent=v;sc.append(e);return e});s.append(sc);
  const set=i=>{sc.style.background=TH[i][0];sc.style.color=TH[i][1]};set(0);secs.forEach((e,i)=>ScrollTrigger.create({trigger:e,scroller:sc,start:'top 50%',end:'bottom 50%',onToggle:t=>{if(t.isActive)set(i)}}));autoScroll(sc)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx160` rules from `site/fx.css`

_No dedicated `.fx160` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #160
