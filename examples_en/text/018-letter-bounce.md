# 018 · Letter Bounce — 逐字彈跳

Letters bounce one at a time

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Headline & hero
- Style / keywords: 逐字律動 Canva 風格 Canva Bounce 彈跳
- Tag: Cute · MV
- Example text: "BOUNCE" (stage background: acc)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Letter Bounce" motion effect: One letter at a time squashes, springs up, lands and squashes again, with ball-like squash and stretch. About 2.2 s per loop, a cute music-video feel.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage acc fx18">`, preview text "BOUNCE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Letter Bounce".

### JavaScript — `FX[18]` from `site/fx.js`

```js
18(s,x){s.append(split(x))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx18` rules from `site/fx.css`

```css
.fx18 .c{transform-origin:50% 100%;animation:bnc 2.2s calc(var(--i)*.18s) infinite}
.fx18 .c:nth-child(n+4){color:#fff}
@keyframes bnc{0%,40%,100%{transform:none}8%{transform:scale(1.2,.8)}18%{transform:translateY(-45%) scale(.9,1.1)}28%{transform:scale(1.15,.85)}34%{transform:scale(.97,1.03)}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #18
