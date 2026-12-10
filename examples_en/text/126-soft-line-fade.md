# 126 · Soft Line Fade — 逐行淡入

Lines sharpen one by one from a slight blur, setting a reading rhythm

- Component: Text (`text`)
- Timing: Enter
- Tech: GSAP
- Uses: Headline & hero
- Style / keywords: 段落 內文 逐行 模糊 文案 溫和 柔和 輕柔 引導 動線 視線 閱讀順序 低調 Subtle Gentle Soft Entrance Visual Flow Hierarchy Canva 風格 Canva Fade Clarify 淡入 清晰
- Tag: Line fade
- Example text: "GOOD MOTION DOESN'T GRAB ATTENTION IT GENTLY GUIDES" (stage background: cream)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Soft Line Fade" motion effect: When a multi-line paragraph enters, each line in turn slowly sharpens and fades in from about 10px below, slightly blurred and transparent, about 0.28 s apart (slower than a typical stagger, close to reading speed) and about 1.1 s per line with a smooth ease-out; quiet and airy overall, good for brand statements or quotes. (GSAP: one element per line or SplitText type lines, fromTo y:10 / opacity:0 / filter:blur(4px) → sharp, stagger 0.28, ease power2.out)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx126">`, preview text "GOOD MOTION DOESN'T GRAB ATTENTION IT GENTLY GUIDES". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Soft Line Fade".

### JavaScript — `FX[126]` from `site/fx.js`

```js
126(s,x){const w=el('div','sl');words(x).forEach(v=>{const d=el('div');d.textContent=v;w.append(d)});s.append(w);const it=w.children;
  gsap.timeline({repeat:-1,repeatDelay:.3}).fromTo(it,{y:10,opacity:0,filter:'blur(4px)'},{y:0,opacity:1,filter:'blur(0px)',duration:1.1,ease:'power2.out',stagger:.28}).to(it,{opacity:0,duration:.6},'+=1.6')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx126` rules from `site/fx.css`

_No dedicated `.fx126` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #126
