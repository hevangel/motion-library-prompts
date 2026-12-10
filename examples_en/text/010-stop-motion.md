# 010 · Stop Motion — 定格晃動

Jerky stop-motion wobble

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Emphasis
- Style / keywords: 逐字律動
- Tag: Handmade · Toy
- Example text: "STOP MOTION" (stage background: acc)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Stop Motion" motion effect: Each letter jitters and rotates slightly at random in discrete frame-by-frame jumps (like stop-motion, no smooth transitions), each on its own rhythm. About a 0.9 s loop, handmade and toy-like.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage acc fx10">`, preview text "STOP MOTION". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Stop Motion".

### JavaScript — `FX[10]` from `site/fx.js`

```js
10(s,x){s.append(split(x))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx10` rules from `site/fx.css`

```css
.fx10 .c{animation:stp .9s calc(var(--i)*-.23s) infinite steps(1)}
@keyframes stp{0%{transform:rotate(-6deg) translate(2%,-4%)}25%{transform:rotate(4deg) translate(-3%,3%)}50%{transform:rotate(-2deg) translate(2%,5%)}75%{transform:rotate(7deg) translate(-2%,-2%)}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #10
