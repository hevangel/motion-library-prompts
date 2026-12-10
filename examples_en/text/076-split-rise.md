# 076 · Split Rise — 逐字升起

Each letter slides up from under a mask

- Component: Text (`text`)
- Timing: Enter, Exit
- Tech: GSAP
- Uses: Headline & hero
- Style / keywords: Canva 風格 Canva Ascend Rise 上升
- Tag: SplitText
- Example text: "RISE UP" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Split Rise" motion effect: The text is split into letters, each inside a clipping mask, and they slide up from below the mask in turn (about 0.06 s apart, with a strong ease-out); after a pause they slide out upward. (GSAP: SplitText type chars + mask, from yPercent:110, ease power4.out, stagger)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx76">`, preview text "RISE UP". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Split Rise".

### JavaScript — `FX[76]` from `site/fx.js`

```js
76(s,x){const t=T(x);s.append(t);const sp=SplitText.create(t,{type:'chars',mask:'chars'});
  gsap.timeline({repeat:-1,repeatDelay:.5}).from(sp.chars,{yPercent:110,duration:.8,ease:'power4.out',stagger:.06}).to(sp.chars,{yPercent:-110,duration:.5,ease:'power3.in',stagger:.04},'+=1.3')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx76` rules from `site/fx.css`

_No dedicated `.fx76` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #76
