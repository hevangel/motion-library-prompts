# 130 · Gentle CTA Cue — 行動按鈕提示

After the content appears, a soft glow ripples around the button

- Component: Button (`button`)
- Timing: Enter
- Tech: GSAP
- Uses: Emphasis, UI interaction
- Style / keywords: CTA 行動呼籲 按鈕 提示 光暈 擴散 注意力 溫和 柔和 輕柔 引導 動線 視線 閱讀順序 低調 Subtle Gentle Soft Entrance Visual Flow Hierarchy
- Tag: CTA cue
- Example text: "FREE TRIAL" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Gentle CTA Cue" motion effect: A content block (headline, two lines of body text, a button) first fades up gently in sequence; about 0.3 s after everything appears, a semi-transparent glow ripples out around the call-to-action button and fades, twice, while the button lifts 3px and settles back, like a gentle reminder that “the next step is here”. It then stays still and doesn't keep flashing. (GSAP: stagger the fade-in first, then tween a CSS variable --ring 0→1 that drives the ::after box-shadow spread and opacity, repeat:1; the whole sequence plays only once)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx130">`, preview text "FREE TRIAL". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Gentle CTA Cue".

### JavaScript — `FX[130]` from `site/fx.js`

```js
130(s,x){const w=el('div','gs');w.innerHTML=TL('<b>準備好開始了嗎？</b><i class="ln"></i><i class="ln s"></i><span class="bt ctaa"></span>','<b>Ready to start?</b><i class="ln"></i><i class="ln s"></i><span class="bt ctaa"></span>');const bt=w.querySelector('.bt');bt.textContent=x;s.append(w);const it=[...w.children];
  gsap.timeline({repeat:-1,repeatDelay:.3}).fromTo(it,{opacity:0,y:14},{opacity:1,y:0,duration:.8,ease:'power2.out',stagger:.12})
    .fromTo(bt,{'--ring':0},{'--ring':1,duration:1.3,ease:'power2.out',repeat:1},'+=.3').fromTo(bt,{y:0},{y:-3,duration:.5,ease:'power2.out',yoyo:true,repeat:1},'<').to(it,{opacity:0,duration:.5},'+=1.2')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx130` rules from `site/fx.css`

_No dedicated `.fx130` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #130
