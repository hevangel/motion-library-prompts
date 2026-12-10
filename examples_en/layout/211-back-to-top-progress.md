# 211 · Back to Top Progress — 回到頂部進度環

After scrolling, a button with a reading-progress ring appears; tap to go back to top

- Component: Layout & page (`layout`)
- Timing: On scroll, Hover & click
- Tech: GSAP
- Uses: UI interaction, Scroll effect
- Style / keywords: 回到頂部 頂端 進度環 閱讀進度 捲動進度 Back To Top Scroll Progress Ring Button 版面 頁面 網頁結構
- Tag: DrawSVG scrub
- Example text: "READING PROGRESS" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Back to Top Progress" motion effect: After scrolling a little way down a long article, a round button springs up from 0 at the bottom right; its outer ring is a progress ring that fills with overall scroll (clockwise from the top), with an up arrow in the middle; clicking smoothly scrolls the page back to the top, and the button shrinks away near the top. (GSAP: DrawSVGPlugin bound to ScrollTrigger scrub draws the ring, onUpdate toggles visibility by progress; the click uses gsap.to(window,{scrollTo:0}) or window.scrollTo({top:0,behavior:"smooth"}))
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx211">`, preview text "READING PROGRESS". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Back to Top Progress".

### JavaScript — `FX[211]` from `site/fx.js`

```js
211(s,x){const sc=el('div','scr nopad');const c=el('div','ly-art');c.innerHTML='<b></b>'+[...Array(14)].map((_,i)=>`<i class="ly-bl${i%3===2?' s':''}"></i>`).join('');c.querySelector('b').textContent=x;sc.append(c);s.append(sc);
  const btn=el('button','ly-top');btn.setAttribute('aria-label',TL('回到頂部','Back to top'));btn.innerHTML='<svg viewBox="0 0 40 40"><circle class="tr" cx="20" cy="20" r="17"/><circle class="pr" cx="20" cy="20" r="17"/></svg><span>↑</span>';s.append(btn);
  gsap.fromTo(btn.querySelector('.pr'),{drawSVG:'0%'},{drawSVG:'100%',ease:'none',scrollTrigger:{scroller:sc,start:0,end:'max',scrub:true,onUpdate:t=>btn.classList.toggle('on',t.progress>.12)}});
  btn.onclick=()=>gsap.to(sc,{scrollTop:0,duration:.8,ease:'power3.inOut'});autoScroll(sc,btn)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx211` rules from `site/fx.css`

_No dedicated `.fx211` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #211
