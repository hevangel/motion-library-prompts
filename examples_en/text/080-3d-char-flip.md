# 080 · 3D Char Flip — 3D 翻字

Each letter flips in on the X axis

- Component: Text (`text`)
- Timing: Enter
- Tech: GSAP
- Uses: Transition, Headline & hero
- Style / keywords: 
- Tag: SplitText · 3D
- Example text: "FLIP IN" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"3D Char Flip" motion effect: Each letter flips in around the X axis in 3D (from back to front with a slight bounce), 0.07 s apart; after a pause they flip forward and disappear. (GSAP: SplitText chars, rotationX, transformOrigin with Z depth, ease back.out)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx80">`, preview text "FLIP IN". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "3D Char Flip".

### JavaScript — `FX[80]` from `site/fx.js`

```js
80(s,x){const t=T(x);s.append(t);const sp=SplitText.create(t,{type:'chars'});const o={transformOrigin:'50% 50% -30'};
  gsap.timeline({repeat:-1,repeatDelay:.3}).from(sp.chars,{...o,rotationX:-95,opacity:0,duration:.9,ease:'back.out(1.8)',stagger:.07}).to(sp.chars,{...o,rotationX:95,opacity:0,duration:.6,ease:'power2.in',stagger:.05},'+=1.2')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx80` rules from `site/fx.css`

_No dedicated `.fx80` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #80
