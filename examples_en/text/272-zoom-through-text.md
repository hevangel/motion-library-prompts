# 272 · Zoom Through Text — 穿越大字轉場

A giant headline keeps growing as you scroll, the camera passing through the letters to the next scene

- Component: Text (`text`)
- Timing: On scroll
- Tech: GSAP
- Uses: Scroll effect, Transition, Headline & hero
- Style / keywords: 放大 穿越 大字 鏡頭 轉場 Zoom Through Text Scale Scroll Transition 捲動觸發 ScrollTrigger
- Tag: ScrollTrigger
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Zoom Through Text" motion effect: A giant headline (e.g. ZOOM) sits in the center; as the user scrolls down it starts to grow, faster and faster (an accelerating curve), until it's dozens of times larger and the camera seems to pass through the gap in a letter; once the letters fill the screen it gives way to the next section (which fades in behind and grows from 0.8× to 1×). (GSAP ScrollTrigger scrub: fromTo scale 1 → 38 inside a sticky section, ease power2.in, with transform-origin aimed at the letter gap to pass through; the next section fades in after 70% progress)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx272">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Zoom Through Text".

### JavaScript — `FX[272]` from `site/fx.js`

```js
272(s,x){const{sc,wrap,view}=scrollBox(s);view.classList.add('cen');const nx=el('div','abs gl sx-nx');nx.append(T('WELCOME',9));const big=el('div','sx-zt');big.textContent='ZOOM';view.append(big,nx);
  // 放大中心對準第一個 O 的中空處，穿過去後下一段淡入
  gsap.timeline({scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:.5}}).fromTo(big,{scale:1},{scale:40,ease:'power2.in',duration:.8},0).fromTo(nx,{opacity:0,scale:.85},{opacity:1,scale:1,ease:'power1.out',duration:.25},.65).to({},{duration:.2});autoScroll(sc)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx272` rules from `site/fx.css`

_No dedicated `.fx272` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #272
