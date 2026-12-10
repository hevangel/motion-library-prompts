# 154 · Sticky Stacking Cards — 黏著堆疊卡片

Cards scroll up and stack, the one underneath shrinking and dimming

- Component: Card & group (`card`)
- Timing: On scroll
- Tech: GSAP
- Uses: UI interaction, Scroll effect
- Style / keywords: 卡片 堆疊 黏著 sticky 疊起來 服務介紹 Stacking Cards Sticky Stack Deck 捲動 滾動 scroll ScrollTrigger scrub 捲動觸發
- Tag: Sticky · scrub
- Example text: "RESEARCH DESIGN BUILD LAUNCH" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Sticky Stacking Cards" motion effect: A set of large cards stacked down the page; each one sticks when it scrolls near the top (each stopping slightly lower so the previous card's edge shows), and when the next card scrolls up over it, the covered card shrinks to about 90% and darkens, creating the depth of a stack of cards; scrolling back restores them. (CSS position:sticky with top increasing by index; GSAP one ScrollTrigger per card, scrubbing scale and brightness over the range from the next card entering the viewport to reaching the top)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx154">`, preview text "RESEARCH DESIGN BUILD LAUNCH". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Sticky Stacking Cards".

### JavaScript — `FX[154]` from `site/fx.js`

```js
154(s,x){const sc=el('div','scr nopad');const c=el('div','stk');const ws=words(x);const cs=ws.slice(0,4).map((v,i)=>{const k=el('div','skc2');k.style.setProperty('--i',i);k.style.background=GC[i%5];k.innerHTML=`<small>0${i+1}</small><b></b>`;k.querySelector('b').textContent=v;c.append(k);return k});sc.append(c);s.append(sc);
  cs.forEach((k,i)=>{if(i<cs.length-1)gsap.to(k,{scale:.9,filter:'brightness(.55)',ease:'none',scrollTrigger:{trigger:cs[i+1],scroller:sc,start:'top bottom',end:'top top+=8%',scrub:true}})});autoScroll(sc)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx154` rules from `site/fx.css`

_No dedicated `.fx154` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #154
