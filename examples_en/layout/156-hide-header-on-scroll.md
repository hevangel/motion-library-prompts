# 156 · Hide Header on Scroll — 往下捲隱藏導覽列

The nav hides when you scroll down and slides back the moment you scroll up

- Component: Layout & page (`layout`)
- Timing: On scroll
- Tech: GSAP
- Uses: UI interaction, Scroll effect, App UI
- Style / keywords: 導覽列 頁首 選單 header navbar 隱藏 顯示 方向 Headroom Hide On Scroll Down Show On Scroll Up 捲動 滾動 scroll ScrollTrigger scrub 捲動觸發
- Tag: ScrollTrigger direction
- Example text: "LOGO" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Hide Header on Scroll" motion effect: The header nav is fixed at the top; when the user scrolls down (reading), it slides up out of view to make room, and as soon as they scroll up (looking for the menu) it slides right back in from the top; it's always shown at the very top. About 0.35 s, ease-out. Very common on mobile. (How: compare the current and previous scrollY to get the direction, or use ScrollTrigger's self.direction; toggle a class that sets the header to translateY(-100%), with a transition)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx156">`, preview text "LOGO". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Hide Header on Scroll".

### JavaScript — `FX[156]` from `site/fx.js`

```js
156(s,x){const sc=el('div','scr nopad');const h=el('header','hh');h.innerHTML='<b></b><nav><i></i><i></i><i></i></nav>';h.querySelector('b').textContent=x;const c=el('div','shc');for(let i=0;i<10;i++)c.append(el('i'));sc.append(h,c);s.append(sc);
  ScrollTrigger.create({scroller:sc,start:0,end:'max',onUpdate:t=>h.classList.toggle('hide',t.direction===1&&t.scroll()>30)});autoScroll(sc)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx156` rules from `site/fx.css`

_No dedicated `.fx156` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #156
