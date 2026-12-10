# 081 · Random Scatter — 隨機散聚

Letters fly in from everywhere, then scatter

- Component: Text (`text`)
- Timing: Enter, Exit
- Tech: GSAP
- Uses: Headline & hero
- Style / keywords: 
- Tag: Stagger random
- Example text: "SCATTER" (stage background: cream)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Random Scatter" motion effect: Each letter flies in from a random position on the screen with random rotation and size, decelerating hard as they come together to form the text; after a pause they burst back out to random positions. (GSAP: SplitText chars, "random(-400,400)" function values, ease expo, stagger from random)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx81">`, preview text "SCATTER". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Random Scatter".

### JavaScript — `FX[81]` from `site/fx.js`

```js
81(s,x){const t=T(x);s.append(t);const sp=SplitText.create(t,{type:'chars'});const v={xPercent:'random(-400,400)',yPercent:'random(-300,300)',rotation:'random(-200,200)',scale:'random(0,2)',opacity:0};
  gsap.timeline({repeat:-1,repeatDelay:.2}).from(sp.chars,{...v,duration:1.3,ease:'expo.out',stagger:{each:.05,from:'random'}}).to(sp.chars,{...v,duration:.9,ease:'expo.in',stagger:{each:.03,from:'random'}},'+=1.1')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx81` rules from `site/fx.css`

_No dedicated `.fx81` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #81
