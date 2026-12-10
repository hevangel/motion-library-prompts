# 323 · Badge Unlock — 成就徽章解鎖

A hexagon badge outline draws, a star shrinks down onto it and rays burst around it

- Component: Shape & SVG (`shape`)
- Timing: Enter
- Tech: GSAP
- Uses: Emphasis, App UI
- Style / keywords: 徽章 成就 解鎖 獎勵 遊戲化 Badge Achievement Unlock Reward Gamification 圖形 SVG
- Tag: DrawSVG
- Example text: "7-DAY STREAK" (stage background: dark)
- Added: 2026-10-21

**AI prompt (site copy format):**

```text
"Badge Unlock" motion effect: A badge animation for an achievement: the hexagonal badge's outline is first drawn along its edges in one stroke, then the inside fades in to fill; a star drops quickly from huge, spinning and transparent down onto the center of the badge with a bounce, like a stamp; at the same time a ring of short rays shoots outward around the badge and vanishes, and the whole badge pops; then the achievement name and “Achievement unlocked” float up below in turn. (GSAP timeline: DrawSVG for the outline → fillOpacity → star fromTo scale 3 → 1, rotation −60 → 0, back.out → rays DrawSVG "0% 0%" → "0% 100%" → "100% 100%")
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx323">`, preview text "7-DAY STREAK". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Badge Unlock".

### JavaScript — `FX[323]` from `site/fx.js`

```js
323(s,x){const w=el('div','sv-bdg');w.innerHTML='<svg viewBox="-60 -60 120 120"><g class="sv-rays">'+[...Array(12)].map((_,i)=>`<line y1="-40" y2="-52" transform="rotate(${i*30})"/>`).join('')+TL('</g><path class="sv-hex" d="M0,-36 L31,-18 L31,18 L0,36 L-31,18 L-31,-18Z"/><path class="sv-star" d="M0,-16 L4.7,-6.5 L15.2,-4.9 L7.6,2.5 L9.4,12.9 L0,8 L-9.4,12.9 L-7.6,2.5 L-15.2,-4.9 L-4.7,-6.5Z"/></svg><b></b><small>成就解鎖</small>','</g><path class="sv-hex" d="M0,-36 L31,-18 L31,18 L0,36 L-31,18 L-31,-18Z"/><path class="sv-star" d="M0,-16 L4.7,-6.5 L15.2,-4.9 L7.6,2.5 L9.4,12.9 L0,8 L-9.4,12.9 L-7.6,2.5 L-15.2,-4.9 L-4.7,-6.5Z"/></svg><b></b><small>Achievement unlocked</small>');w.querySelector('b').textContent=x;s.append(w);
  const hex=w.querySelector('.sv-hex'),st=w.querySelector('.sv-star'),rays=w.querySelectorAll('.sv-rays line');
  gsap.timeline({repeat:-1,repeatDelay:1.4}).set(hex,{fillOpacity:0}).fromTo(hex,{drawSVG:'0%'},{drawSVG:'100%',duration:.8,ease:'power2.inOut'}).to(hex,{fillOpacity:1,duration:.3}).fromTo(st,{scale:3,opacity:0,rotation:-60,transformOrigin:'50% 50%'},{scale:1,opacity:1,rotation:0,duration:.45,ease:'back.out(2.2)'},'-=.1').fromTo(rays,{drawSVG:'0% 0%'},{keyframes:[{drawSVG:'0% 100%',duration:.25},{drawSVG:'100% 100%',duration:.3}],stagger:.015,ease:'power2.out'},'-=.15').from(w.querySelectorAll('b,small'),{y:10,opacity:0,duration:.4,stagger:.08},'<').to(w.querySelector('svg'),{scale:1.06,duration:.15,yoyo:true,repeat:1,transformOrigin:'50% 50%'},'<').to(w,{opacity:0,duration:.4},'+=2.2').set(w,{opacity:1})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx323` rules from `site/fx.css`

_No dedicated `.fx323` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #323
