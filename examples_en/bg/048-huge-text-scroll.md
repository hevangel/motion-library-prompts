# 048 · Huge Text Scroll — 巨字滑過

Huge text crosses the screen, fast and slow

- Component: Background (`bg`)
- Timing: Idle loop
- Tech: CSS
- Uses: Background decor
- Style / keywords: 流動背景
- Tag: Background · Distant
- Example text: "NIGHT CITY" (stage background: dark)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Huge Text Scroll" motion effect: Huge text (bigger than the screen) keeps crossing slowly from right to left, while a thin band at the bottom carries small text sliding faster in the opposite direction. About 9 s per loop for the big text, a distant background feel.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx48">`, preview text "NIGHT CITY". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Huge Text Scroll".

### JavaScript — `FX[48]` from `site/fx.js`

```js
48(s,x){s.append(mqRow(rep(x+'・',3),34,9,false,'font-weight:900;line-height:1;color:#fff'));const sm=mqRow(rep(x+'・',10),4,5,true);sm.className+=' small';s.append(sm)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx48` rules from `site/fx.css`

```css
.fx48 .big{font-weight:900;font-size:34cqw;line-height:1;color:#fff}
.fx48 .small{position:absolute;bottom:3cqw;left:0;font-weight:900;font-size:4cqw;background:var(--a);color:#111;padding:.3cqw 0}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #48
