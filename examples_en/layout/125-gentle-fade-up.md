# 125 · Gentle Fade Up — 柔和上浮

Elements fade gently up in reading order

- Component: Layout & page (`layout`)
- Timing: Enter
- Tech: GSAP
- Uses: Headline & hero
- Style / keywords: 區塊 段落 標題 上浮 淡入 溫和 柔和 輕柔 引導 動線 視線 閱讀順序 低調 Subtle Gentle Soft Entrance Visual Flow Hierarchy Canva 風格 Canva Rise 上升
- Tag: Fade up
- Example text: "LET DESIGN TELL STORIES" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Gentle Fade Up" motion effect: When a content block (eyebrow, headline, two lines of body text, button) enters, each element floats gently up from about 18px below and fades in from fully transparent, in top-to-bottom reading order, about 0.14 s apart and about 0.9 s each with a smooth ease-out (power2.out). No bounce or scaling, so the eye is led naturally from the headline to the button. (GSAP: fromTo y:18 / opacity:0 → y:0 / opacity:1, stagger 0.14; on a real site play it once with ScrollTrigger when the block enters the viewport)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx125">`, preview text "LET DESIGN TELL STORIES". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Gentle Fade Up".

### JavaScript — `FX[125]` from `site/fx.js`

```js
125(s,x){const w=el('div','gs');w.innerHTML=TL('<small>NEW · 2026</small><b></b><i class="ln"></i><i class="ln s"></i><span class="bt">了解更多</span>','<small>NEW · 2026</small><b></b><i class="ln"></i><i class="ln s"></i><span class="bt">Learn more</span>');w.querySelector('b').textContent=x;s.append(w);const it=w.children;
  gsap.timeline({repeat:-1,repeatDelay:.3}).fromTo(it,{y:18,opacity:0},{y:0,opacity:1,duration:.9,ease:'power2.out',stagger:.14}).to(it,{opacity:0,duration:.5,ease:'power1.in'},'+=1.8')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx125` rules from `site/fx.css`

_No dedicated `.fx125` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #125
