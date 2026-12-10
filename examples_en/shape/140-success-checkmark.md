# 140 · Success Checkmark — 打勾完成

Draws a circle, ticks a check with a little pop, then shows a success message

- Component: Shape & SVG (`shape`)
- Timing: Enter
- Tech: GSAP
- Uses: UI interaction, Numbers & data
- Style / keywords: 成功 完成 打勾 勾選 確認 送出 付款 狀態 Success Check Done Confirm Tick
- Tag: DrawSVG
- Example text: "PAYMENT SUCCESSFUL" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Success Checkmark" motion effect: A success state after submitting or paying: first a circle is drawn (about 0.8 s), then a check mark is swept quickly inside it (about 0.45 s); the moment the check finishes, the whole icon pops up 8% and back, while the “Payment successful” text fades in from 8px below. Clean, clear and reassuring. (GSAP: DrawSVGPlugin draws the circle and the check path in turn; the icon scales 1→1.08 with yoyo; the text fromTo y:8 / opacity:0)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx140">`, preview text "PAYMENT SUCCESSFUL". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Success Checkmark".

### JavaScript — `FX[140]` from `site/fx.js`

```js
140(s,x){const w=el('div','okw');w.innerHTML='<svg viewBox="0 0 52 52"><circle class="oc" cx="26" cy="26" r="23"/><path class="ok" d="M15 27l7 7 15-16"/></svg><b></b>';w.querySelector('b').textContent=x;s.append(w);const sv=w.querySelector('svg');
  gsap.timeline({repeat:-1,repeatDelay:.4}).set(w,{opacity:1},0).fromTo(w.querySelector('.oc'),{drawSVG:'0%'},{drawSVG:'100%',duration:.8,ease:'power2.inOut'}).fromTo(w.querySelector('.ok'),{drawSVG:'0%'},{drawSVG:'100%',duration:.45,ease:'power2.out'})
    .fromTo(sv,{scale:1},{scale:1.08,duration:.18,yoyo:true,repeat:1,ease:'power2.out'},'<.3').fromTo(w.querySelector('b'),{opacity:0,y:8},{opacity:1,y:0,duration:.5,ease:'power2.out'},'<').to(w,{opacity:0,duration:.5},'+=1.6')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx140` rules from `site/fx.css`

_No dedicated `.fx140` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #140
