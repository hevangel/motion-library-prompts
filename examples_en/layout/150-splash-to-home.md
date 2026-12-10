# 150 · Splash to Home — 啟動頁轉場

A launch logo pops and breathes, then zooms through into the home screen

- Component: Layout & page (`layout`)
- Timing: Enter
- Tech: GSAP
- Uses: App UI, Transition, Logo & brand
- Style / keywords: 啟動頁 開場 splash 載入 Logo 首頁 轉場 Launch Screen Intro Zoom Through App 手機 行動裝置 微互動 Mobile App Micro-interaction
- Tag: Splash
- Example text: "M" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Splash to Home" motion effect: When the app opens, the logo in the middle pops up from small (back.out) and breathes once; then it accelerates and scales up to fill the whole screen while fading, as if passing through the logo into the app, while the home content underneath (hero card, list) fades and rises in from top to bottom. About 2 s in total, ending on the home screen. (GSAP: timeline: logo scale 0.6→1 → yoyo 1.06 → scale 14 (power3.in) + splash layer opacity 0 → home elements stagger fromTo y:10 / opacity:0)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx150">`, preview text "M". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Splash to Home".

### JavaScript — `FX[150]` from `site/fx.js`

```js
150(s,x){const ph=phone(s);const home=el('div','home');home.innerHTML='<i class="hb"></i>';for(let i=0;i<4;i++)home.append(mrow(i));const sp=el('div','spl');const lg=el('i');lg.textContent=chars(x)[0]||'M';sp.append(lg);ph.append(home,sp);
  gsap.timeline({repeat:-1,repeatDelay:.6}).set(sp,{opacity:1},0).fromTo(lg,{scale:.6,opacity:0},{scale:1,opacity:1,duration:.6,ease:'back.out(1.7)'},.2).to(lg,{scale:1.06,duration:.35,yoyo:true,repeat:1,ease:'sine.inOut'})
    .to(lg,{scale:14,duration:.6,ease:'power3.in'},'+=.2').to(sp,{opacity:0,duration:.3},'-=.25').fromTo(home.children,{y:10,opacity:0},{y:0,opacity:1,duration:.5,stagger:.07,ease:'power2.out'},'-=.15').to({},{duration:1.6})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx150` rules from `site/fx.css`

_No dedicated `.fx150` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #150
