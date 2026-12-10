# 003 · Coin Flip — 硬幣翻轉

Letters flip and bounce like coins

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Emphasis
- Style / keywords: 逐字律動
- Tag: Luck · Game
- Example text: "HEADS" (stage background: cream)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Coin Flip" motion effect: Each letter flips twice around the Y axis like a coin while jumping up, then bounces once more after landing, with a delay of about 0.14 s between letters. About 2.4 s per loop, light and playful.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx3">`, preview text "HEADS". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Coin Flip".

### JavaScript — `FX[3]` from `site/fx.js`

```js
3(s,x){s.append(split(x))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx3` rules from `site/fx.css`

```css
.fx3 .c{animation:coin 2.4s calc(var(--i)*.14s) infinite}
@keyframes coin{0%{transform:translateY(0) rotateY(0)}28%{transform:translateY(-45%) rotateY(360deg)}42%{transform:translateY(0) rotateY(720deg)}48%{transform:translateY(-8%) rotateY(720deg)}54%,100%{transform:translateY(0) rotateY(720deg)}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #3
