# 256 · Following Eyes — 眼睛跟隨

A pair of big eyes keeps following the cursor and blinks now and then

- Component: Cursor (`cursor`)
- Timing: Hover & click, Idle loop
- Tech: CSS
- Uses: UI interaction, Logo & brand
- Style / keywords: 眼睛 眼珠 跟隨 盯著 可愛 吉祥物 404 Googly Eyes Follow Cursor Mascot 游標 滑鼠
- Tag: JS atan2
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Following Eyes" motion effect: A pair of big eyes (whites + pupils, each pupil with a small highlight) whose pupils keep turning toward the cursor: the farther the cursor, the closer the pupils get to the edge, returning to the middle when the cursor is right in front; every few seconds both eyes blink quickly together (squashing vertically and restoring, about 0.15 s). Good for mascots, 404 pages or playful interactions. (JS: compute an atan2 angle from each eye's center, distance = min(1, distance / range) × max offset, move the pupils with transform; blink by toggling a scaleY class)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx256">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Following Eyes".

### JavaScript — `FX[256]` from `site/fx.js`

```js
256(s,x,card){const l=el('div','abs gl cr-ey');const f=el('div','cr-ef');f.innerHTML='<div class="cr-e"><i></i></div><div class="cr-e"><i></i></div><span class="cr-m"></span>';l.append(f);s.append(l);const es=[...f.querySelectorAll('.cr-e')];let blink=0;
  vpointer(l,card,(px,py)=>{const r=l.getBoundingClientRect();es.forEach(e=>{const q=e.getBoundingClientRect(),cx=q.left-r.left+q.width/2,cy=q.top-r.top+q.height/2,a=Math.atan2(py-cy,px-cx),d=Math.min(1,Math.hypot(px-cx,py-cy)/(q.width*1.5))*q.width*.26;e.firstChild.style.transform=`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px)`})});
  card._timers.push(setInterval(()=>{f.classList.add('bk');setTimeout(()=>f.classList.remove('bk'),160)},2600))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx256` rules from `site/fx.css`

_No dedicated `.fx256` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #256
