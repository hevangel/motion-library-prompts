# 294 · Blur In Letters — 逐字模糊浮現

Each letter sharpens from a slightly larger blur and settles in turn

- Component: Text (`text`)
- Timing: Enter
- Tech: GSAP
- Uses: Headline & hero
- Style / keywords: 模糊 浮現 逐字 柔和 進場 Blur In Letters Soft Reveal Stagger 文字 標題 動態文字
- Tag: SplitText
- Example text: "FADE IN" (stage background: dark)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Blur In Letters" motion effect: Each letter of the headline goes in turn from “blurred, transparent, slightly larger and lower” to sharp and settled in place, about 0.07 s apart, soft and refined overall; after a while they blur and fade out in turn and replay. (GSAP + SplitText: fromTo characters {opacity:0, filter:"blur(10px)", y:".25em", scale:1.15} → {opacity:1, filter:"blur(0px)", y:0, scale:1}, ease power2.out, stagger 0.07)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx294">`, preview text "FADE IN". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Blur In Letters".

### JavaScript — `FX[294]` from `site/fx.js`

```js
294(s,x){const t=T(x);s.append(t);const sp=SplitText.create(t,{type:'chars'});gsap.timeline({repeat:-1,repeatDelay:.4}).fromTo(sp.chars,{opacity:0,filter:'blur(10px)',y:'.25em',scale:1.15},{opacity:1,filter:'blur(0px)',y:0,scale:1,duration:.9,ease:'power2.out',stagger:.07}).to(sp.chars,{opacity:0,filter:'blur(10px)',duration:.6,stagger:.03,ease:'power1.in'},'+=1.6')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx294` rules from `site/fx.css`

_No dedicated `.fx294` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #294
