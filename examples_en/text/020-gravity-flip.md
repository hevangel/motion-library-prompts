# 020 · Gravity Flip — 重力反轉

Gravity flips and letters fall upward

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Transition
- Style / keywords: 逐字律動
- Tag: Surprise · Sci-fi
- Example text: "GRAVITY" (stage background: dark)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Gravity Flip" motion effect: Each letter accelerates as it “falls” upward and flips upside down; after a pause it falls back into place, flips upright and bounces slightly on landing, with letters staggered. About 3 s per loop.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx20">`, preview text "GRAVITY". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Gravity Flip".

### JavaScript — `FX[20]` from `site/fx.js`

```js
20(s,x){s.append(split(x))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx20` rules from `site/fx.css`

```css
.fx20 .c{animation:grv 3s calc(var(--i)*.09s) infinite}
.fx20 .c:nth-child(even){color:var(--a)}
@keyframes grv{0%,10%{transform:none;animation-timing-function:cubic-bezier(.5,0,1,.5)}33%{transform:translateY(-80%) rotate(180deg);animation-timing-function:ease-out}40%{transform:translateY(-65%) rotate(180deg);animation-timing-function:ease-in}46%,58%{transform:translateY(-80%) rotate(180deg);animation-timing-function:cubic-bezier(.5,0,1,.5)}80%{transform:translateY(0) rotate(360deg);animation-timing-function:ease-out}87%{transform:translateY(-14%) rotate(360deg)}93%,100%{transform:rotate(360deg)}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #20
