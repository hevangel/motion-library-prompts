# 026 · Swing Letters — 鐘擺搖晃

Letters swing like pendulums from a point

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Logo & brand
- Style / keywords: 逐字律動
- Tag: Cute · Lazy
- Example text: "SWING" (stage background: acc)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Swing Letters" motion effect: A small dot sits on top of each letter, and the letter swings left and right about ±14° from that point like a pendulum, with letters out of step. About 1.7 s per swing, lazy and cute.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage acc fx26">`, preview text "SWING". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Swing Letters".

### JavaScript — `FX[26]` from `site/fx.js`

```js
26(s,x){s.append(split(x))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx26` rules from `site/fx.css`

```css
.fx26 .c{transform-origin:50% -18%;animation:sw 1.7s calc(var(--i)*-.27s) ease-in-out infinite;position:relative}
.fx26 .c::before{content:"";position:absolute;left:50%;top:-22%;width:1cqw;height:1cqw;margin-left:-.5cqw;border-radius:50%;background:#111}
.fx26 .c:nth-child(even){color:#fff}
@keyframes sw{0%,100%{transform:rotate(14deg)}50%{transform:rotate(-14deg)}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #26
