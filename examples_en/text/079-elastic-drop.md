# 079 · Elastic Drop — 彈性落下

Letters drop from the sky and wobble elastically

- Component: Text (`text`)
- Timing: Enter
- Tech: GSAP
- Uses: Headline & hero, Emphasis
- Style / keywords: Canva 風格 Canva Bounce 彈跳
- Tag: Stagger · Elastic
- Example text: "DROP" (stage background: acc)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Elastic Drop" motion effect: Letters drop from above in random order with random rotation, wobbling like jelly when they land before settling; after a pause they fall out the bottom together and fade. (GSAP: SplitText chars, ease elastic.out(1,0.35), stagger from random)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage acc fx79">`, preview text "DROP". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Elastic Drop".

### JavaScript — `FX[79]` from `site/fx.js`

```js
79(s,x){const t=T(x);s.append(t);const sp=SplitText.create(t,{type:'chars'});
  gsap.timeline({repeat:-1,repeatDelay:.3}).from(sp.chars,{yPercent:-420,rotation:'random(-50,50)',duration:1.3,ease:'elastic.out(1,0.35)',stagger:{each:.07,from:'random'}}).to(sp.chars,{yPercent:420,rotation:'random(-40,40)',opacity:0,duration:.6,ease:'power2.in',stagger:.04},'+=1')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx79` rules from `site/fx.css`

_No dedicated `.fx79` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #79
