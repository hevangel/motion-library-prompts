# 161 · Circle Reveal Transition — 圓形擴張轉場

A circular mask grows from the center as you scroll, revealing the next chapter

- Component: Layout & page (`layout`)
- Timing: On scroll, Switch
- Tech: GSAP
- Uses: Transition, Scroll effect
- Style / keywords: 轉場 圓形 遮罩 擴張 揭開 章節 Circle Reveal Clip Path Transition Section 捲動 滾動 scroll ScrollTrigger scrub 捲動觸發
- Tag: clip-path scrub
- Example text: "CHAPTER TWO" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Circle Reveal Transition" motion effect: A transition between two chapters: as you scroll, the next chapter appears from the center through a circular mask that grows with scroll progress from 0 until it covers the screen, while the previous chapter's title slowly shrinks and fades and the next title eases from 1.2× back to normal size; scrolling back shrinks the circle again. (GSAP: a timeline bound to ScrollTrigger scrub with the section pinned or sticky; tween clipPath "circle(0% at 50% 50%)" → "circle(75% at 50% 50%)")
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx161">`, preview text "CHAPTER TWO". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Circle Reveal Transition".

### JavaScript — `FX[161]` from `site/fx.js`

```js
161(s,x){const{sc,wrap,view}=scrollBox(s);view.classList.add('crv');view.innerHTML='<div class="c1"></div><div class="c2"></div>';const a=T(TL('第一章','Chapter one'),12),b=T(x,Math.min(12,56/chars(x).length));view.firstChild.append(a);view.lastChild.append(b);
  gsap.timeline({scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:true}}).fromTo(view.lastChild,{clipPath:'circle(0% at 50% 50%)'},{clipPath:'circle(75% at 50% 50%)',ease:'none'},0).fromTo(a,{scale:1,opacity:1},{scale:.8,opacity:.3,ease:'none'},0).fromTo(b,{scale:1.2},{scale:1,ease:'none'},0);autoScroll(sc)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx161` rules from `site/fx.css`

_No dedicated `.fx161` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #161
