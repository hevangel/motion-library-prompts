# 008 · Number Slam — 倒數砸落

Countdown numbers slam down

- Component: Text (`text`)
- Timing: Enter
- Tech: CSS
- Uses: Numbers & data, Headline & hero
- Style / keywords: 衝擊登場
- Tag: Opening · Countdown
- Example text: "3,2,1,GO!" (stage background: dark — fixed text)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Number Slam" motion effect: A “3, 2, 1, GO!” countdown appears in order; each number slams down from 3× size and bounces back to normal, about 0.75 s each, with GO! highlighted in the accent color. Heavy bold type, a strong opening feel.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx8">`, preview text "3,2,1,GO!". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Number Slam".

### JavaScript — `FX[8]` from `site/fx.js`

```js
8(s,x,card){const seq=['3','2','1','GO!'];let i=0;const show=()=>{s.querySelector('.n')?.remove();const n=el('div','n'+(seq[i]==='GO!'?' go':''),seq[i]);s.append(n);i=(i+1)%seq.length};show();card._timers.push(setInterval(show,750))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx8` rules from `site/fx.css`

```css
.fx8 .n{font-weight:900;font-size:24cqw;line-height:1;animation:slam .7s both cubic-bezier(.2,1.4,.4,1)}
.fx8 .n.go{color:var(--a)}
@keyframes slam{0%{transform:scale(3);opacity:0}35%{transform:scale(.9);opacity:1}55%{transform:scale(1.05)}100%{transform:scale(1)}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #8
