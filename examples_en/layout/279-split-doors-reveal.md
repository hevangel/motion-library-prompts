# 279 · Split Doors Reveal — 對開門轉場

The screen splits into two doors down the middle that slide apart as you scroll

- Component: Layout & page (`layout`)
- Timing: On scroll
- Tech: GSAP
- Uses: Scroll effect, Transition
- Style / keywords: 對開 開門 拉開 分割 轉場 揭開 Split Doors Curtain Reveal Scroll Transition 捲動觸發 ScrollTrigger
- Tag: ScrollTrigger
- Example text: "WELCOME" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Split Doors Reveal" motion effect: A transition between two sections: the first is a full accent-colored screen with a giant word in the middle; as the user scrolls down, the screen splits vertically down the center into left and right doors (the big word split in half too), which slide apart with scroll progress, revealing the next section behind, which grows from 0.8× and sharpens. (GSAP ScrollTrigger scrub: two 50%-wide overflow:hidden blocks, each holding a 200%-wide copy of the same big word (aligned left in one and right in the other) so they look like one word; the timeline moves the doors xPercent −100 / 100)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx279">`, preview text "WELCOME". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Split Doors Reveal".

### JavaScript — `FX[279]` from `site/fx.js`

```js
279(s,x){const{sc,wrap,view}=scrollBox(s);const nx=el('div','abs gl sx-cn');nx.append(T(x,Math.min(11,50/chars(x).length)));const L=el('div','sx-ct l'),R=el('div','sx-ct r');L.innerHTML=R.innerHTML='<b>SCROLL</b>';view.append(nx,L,R);
  gsap.timeline({scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:.6}}).to(L,{xPercent:-100,ease:'power2.inOut'},.15).to(R,{xPercent:100,ease:'power2.inOut'},.15).fromTo(nx,{scale:.8,opacity:.2},{scale:1,opacity:1,ease:'power2.out'},.15);autoScroll(sc)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx279` rules from `site/fx.css`

_No dedicated `.fx279` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #279
