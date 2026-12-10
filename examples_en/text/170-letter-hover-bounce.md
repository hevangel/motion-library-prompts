# 170 · Letter Hover Bounce — 逐字跳動

Each letter the cursor touches bounces on its own

- Component: Text (`text`)
- Timing: Hover & click
- Tech: CSS
- Uses: Headline & hero, Emphasis
- Style / keywords: 文字 逐字 跳動 彈跳 俏皮 letter bounce hover playful hover 懸停 滑鼠移入 滑過 互動
- Tag: CSS keyframes
- Example text: "HOVER ME" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Letter Hover Bounce" motion effect: The headline is split into letters; whichever letter the cursor passes over bounces up once and briefly turns the accent color (about 0.5 s, springy), so a quick sweep across makes a wave; each letter's animation is independent and returns to rest afterward. (How: wrap each letter in an inline-block span, on pointerenter remove and re-add the animation class to replay it, remove it on animationend; keyframes translateY(-35%) scale(1.12) at 30%)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx170">`, preview text "HOVER ME". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Letter Hover Bounce".

### JavaScript — `FX[170]` from `site/fx.js`

```js
170(s,x,card){x=x.replace(/ /g,'\u00a0');const t=split(x,Math.min(11,70/chars(x).length));t.classList.add('lw');s.append(t);const cs=[...t.querySelectorAll('.c')];
  const jump=c=>{c.classList.remove('j');void c.offsetWidth;c.classList.add('j')};cs.forEach(c=>{c.addEventListener('pointerenter',()=>jump(c));c.addEventListener('animationend',()=>c.classList.remove('j'))});
  let real=false;t.addEventListener('pointerenter',()=>real=true);t.addEventListener('pointerleave',()=>real=false);card._timers.push(setInterval(()=>{if(!real)cs.forEach((c,i)=>setTimeout(()=>jump(c),i*60))},2200))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx170` rules from `site/fx.css`

_No dedicated `.fx170` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #170
