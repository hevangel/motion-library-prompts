# 094 · Parallax Layers — 視差圖層

Background, middle and foreground move at different speeds

- Component: Layout & page (`layout`)
- Timing: On scroll
- Tech: GSAP
- Uses: Scroll effect, Background decor
- Style / keywords: 
- Tag: ScrollTrigger scrub
- Example text: "PARALLAX" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Parallax Layers" motion effect: While scrolling, big background text, mid-ground dots and a foreground headline move vertically at different speeds, fastest in front and slowest behind, creating depth parallax. (GSAP: one timeline bound to ScrollTrigger scrub, each of the three layers with its own yPercent range)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx94">`, preview text "PARALLAX". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Parallax Layers".

### JavaScript — `FX[94]` from `site/fx.js`

```js
94(s,x){const{sc,wrap,view}=scrollBox(s);view.classList.add('pv');view.innerHTML=TL('<div class="l1">遠景</div><div class="l2"></div><div class="l3"></div>','<div class="l1">FAR</div><div class="l2"></div><div class="l3"></div>');view.querySelector('.l3').textContent=x;const l2=view.querySelector('.l2');
  [[12,20,9],[78,15,14],[60,62,6],[22,70,12],[88,72,8]].forEach(([l,t,z])=>{const i=el('i');i.style.cssText=`left:${l}%;top:${t}%;width:${z}cqw;height:${z}cqw;opacity:.85`;l2.append(i)});
  gsap.timeline({scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:.5}}).fromTo(view.querySelector('.l1'),{yPercent:15},{yPercent:-15,ease:'none'},0).fromTo(l2,{yPercent:45},{yPercent:-45,ease:'none'},0).fromTo(view.querySelector('.l3'),{yPercent:260},{yPercent:-260,ease:'none'},0);autoScroll(sc)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx94` rules from `site/fx.css`

_No dedicated `.fx94` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #94
