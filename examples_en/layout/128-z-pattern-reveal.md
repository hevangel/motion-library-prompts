# 128 · Z-pattern Reveal — Z 字閱讀動線

A homepage layout appears in Z-pattern reading order

- Component: Layout & page (`layout`)
- Timing: Enter
- Tech: GSAP
- Uses: Headline & hero
- Style / keywords: 首頁 Hero 版面 Z 字 F 字 閱讀模式 Logo 導覽 圖片 行動按鈕 溫和 柔和 輕柔 引導 動線 視線 閱讀順序 低調 Subtle Gentle Soft Entrance Visual Flow Hierarchy
- Tag: Z-pattern
- Example text: "NATURAL FLOW" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Z-pattern Reveal" motion effect: When the homepage hero enters, elements fade and rise in the order of a Z-shaped reading path: top-left logo → top-right nav menu → headline and body on the left → hero image on the right → call-to-action button at bottom left → secondary link at bottom right. Each element is about 0.4 s apart and floats up gently from about 12px below, with an even rhythm and no exaggerated movement, so the user's eye moves in the designed order. (The thin line in the preview only illustrates the Z path and isn't needed on a real site. GSAP: order the elements by reading order, fromTo y:12 / opacity:0, stagger 0.42, ease power2.out)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx128">`, preview text "NATURAL FLOW". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Z-pattern Reveal".

### JavaScript — `FX[128]` from `site/fx.js`

```js
128(s,x){const w=el('div','abs zp');w.innerHTML=TL('<svg viewBox="0 0 100 56" preserveAspectRatio="none"><path d="M10,7 L90,7 L12,47 L90,47"/></svg><i class="lg"></i><div class="nv"><i></i><i></i><i></i></div><b class="hd2"></b><i class="ph"></i><i class="im2"></i><span class="cta">開始</span><i class="lk"></i>','<svg viewBox="0 0 100 56" preserveAspectRatio="none"><path d="M10,7 L90,7 L12,47 L90,47"/></svg><i class="lg"></i><div class="nv"><i></i><i></i><i></i></div><b class="hd2"></b><i class="ph"></i><i class="im2"></i><span class="cta">Start</span><i class="lk"></i>');
  w.querySelector('.hd2').textContent=x;s.append(w);const q=c=>w.querySelector(c),path=q('path');
  gsap.timeline({repeat:-1,repeatDelay:.3}).set(w,{opacity:1},0).set(path,{opacity:1},0).fromTo(path,{drawSVG:'0%'},{drawSVG:'100%',duration:3,ease:'power1.inOut'},0)
    .fromTo(['.lg','.nv','.hd2','.ph','.im2','.cta','.lk'].map(q),{opacity:0,y:12},{opacity:1,y:0,duration:.8,ease:'power2.out',stagger:.42},.1)
    .to(path,{opacity:0,duration:.6},'-=.2').to(w,{opacity:0,duration:.5},'+=1.4')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx128` rules from `site/fx.css`

_No dedicated `.fx128` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #128
