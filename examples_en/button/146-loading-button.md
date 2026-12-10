# 146 · Loading Button — 按鈕載入成功

The button shrinks into a spinning circle, then shows a check and restores

- Component: Button (`button`)
- Timing: Hover & click, Switch
- Tech: GSAP
- Uses: App UI, UI interaction
- Style / keywords: 按鈕 載入 送出 轉圈 成功 打勾 狀態 Loading Button Submit Spinner Success Morph App 手機 行動裝置 微互動 Mobile App Micro-interaction
- Tag: Loading state
- Example text: "PLACE ORDER" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Loading Button" motion effect: When the “Submit” button is tapped, it presses down slightly (to 95%), the label fades out and the button's width shrinks into a circle (about 0.4 s) with a spinning loader inside; when done, the loader disappears and a check mark is drawn in, with a small pop; after about 0.8 s the button expands back to its width and the label fades in. Prevents double clicks and clearly shows the state. (GSAP: a timeline tweening width, spinner rotation and a DrawSVG check in turn; use fixed units for the width fromTo)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx146">`, preview text "PLACE ORDER". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Loading Button".

### JavaScript — `FX[146]` from `site/fx.js`

```js
146(s,x){const b=el('button','lb2');b.innerHTML='<span class="t2"></span><i class="spn"></i><svg class="ck" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';b.querySelector('.t2').textContent=x;s.append(b);const q=c=>b.querySelector(c);
  gsap.timeline({repeat:-1,repeatDelay:.8}).set(b,{width:'30cqw'},0).set(q('.spn'),{opacity:0},0).set(q('.ck path'),{drawSVG:'0%'},0)
    .to(b,{scale:.95,duration:.1},.3).to(b,{scale:1,duration:.15}).to(q('.t2'),{opacity:0,duration:.15},'<').fromTo(b,{width:'30cqw'},{width:'8cqw',duration:.4,ease:'power3.inOut'},'<')
    .to(q('.spn'),{opacity:1,duration:.15}).fromTo(q('.spn'),{rotation:0},{rotation:720,duration:1.2,ease:'none'},'<').to(q('.spn'),{opacity:0,duration:.15})
    .to(q('.ck path'),{drawSVG:'100%',duration:.35,ease:'power2.out'}).fromTo(b,{scale:1},{scale:1.08,duration:.15,yoyo:true,repeat:1},'<')
    .to(q('.ck path'),{drawSVG:'100% 100%',duration:.25},'+=.8').fromTo(b,{width:'8cqw'},{width:'30cqw',duration:.4,ease:'power3.inOut'}).to(q('.t2'),{opacity:1,duration:.2})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx146` rules from `site/fx.css`

_No dedicated `.fx146` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #146
