# 276 · Scroll Fan Out — 捲動扇形展開

Stacked cards fan out like a hand fan as you scroll

- Component: Card & group (`card`)
- Timing: On scroll
- Tech: GSAP
- Uses: Scroll effect, Headline & hero
- Style / keywords: 扇形 展開 卡片 疊卡 作品 捲動 Scroll Fan Out Cards Spread 捲動觸發 ScrollTrigger
- Tag: ScrollTrigger
- Example text: "BEACH FOREST NIGHT AFTERNOON CITY" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Scroll Fan Out" motion effect: Five image cards start neatly stacked; as the user scrolls down, they open left and right like a hand fan around a point below their bottom edge: the middle card stays put while outer cards rotate more (about 14° apart each) and shift outward and down; scrolling back closes them into a stack. (GSAP ScrollTrigger scrub: cards transform-origin: 50% 120%, fromTo rotation / x / y computed from the index (i − middle index))
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx276">`, preview text "BEACH FOREST NIGHT AFTERNOON CITY". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Scroll Fan Out".

### JavaScript — `FX[276]` from `site/fx.js`

```js
276(s,x){const{sc,wrap,view}=scrollBox(s);view.classList.add('cen');const ws=words(x);const fan=el('div','sx-fn');const cs=[0,1,2,3,4].map(i=>{const c=el('div','sx-fk');c.innerHTML=mdImg(i)+'<b></b>';c.querySelector('b').textContent=ws[i%ws.length];fan.append(c);return c});view.append(fan);
  gsap.timeline({scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:.6}}).fromTo(cs,{rotation:0,x:0,y:0},{rotation:i=>(i-2)*14,x:i=>(i-2)*58+'%',y:i=>Math.abs(i-2)*9+'%',ease:'power2.out'});autoScroll(sc)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx276` rules from `site/fx.css`

_No dedicated `.fx276` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #276
