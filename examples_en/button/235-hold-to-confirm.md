# 235 · Hold to Confirm — 長按確認

Hold to fill the progress; release and it retracts; it only acts when full, good for dangerous actions

- Component: Button (`button`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 長按 按住 確認 刪除 危險操作 進度 Hold To Confirm Long Press Delete Destructive 按鈕
- Tag: CSS transition
- Example text: "HOLD TO DELETE" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Hold to Confirm" motion effect: A button for dangerous actions such as delete, with an outlined style: while the user holds it, a fill sweeps from left to right at a steady pace over about 1.2 s until the button is full, and the button shrinks slightly; releasing midway quickly retracts the fill and nothing happens; when full, the button gives a small pop and the text changes to “Deleted ✓”. Prevents accidental taps. (CSS: the fill layer transform:scaleX(0), a class while holding switches it to scaleX(1) with transition 1.2s linear, removing the class on release retracts it with a shorter transition; JS starts a 1.2 s timer on pointerdown and cancels it on pointerup / pointerleave)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx235">`, preview text "HOLD TO DELETE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Hold to Confirm".

### JavaScript — `FX[235]` from `site/fx.js`

```js
235(s,x,card){const b=bxBtn('bx-hd',x);b.insertAdjacentHTML('afterbegin','<i class="bx-hf"></i>');const lb=b.querySelector('span');s.append(b);const hint=el('div','bx-hint',TL('按住不放','Hold down'));s.append(hint);let tm=0,real=0;
  const down=()=>{if(b.classList.contains('ok'))return;b.classList.add('hold');tm=setTimeout(()=>{b.classList.remove('hold');b.classList.add('ok');lb.textContent=TL('已刪除 ✓','Deleted ✓');setTimeout(()=>{b.classList.remove('ok');lb.textContent=x},1500)},1200)};
  const up=()=>{clearTimeout(tm);b.classList.remove('hold')};
  b.addEventListener('pointerdown',()=>{real=Date.now();down()});['pointerup','pointerleave'].forEach(ev=>b.addEventListener(ev,up));card._kill.push(()=>clearTimeout(tm));
  let k=0;card._timers.push(setInterval(()=>{if(Date.now()-real<5000)return;k++;down();setTimeout(()=>{if(Date.now()-real>5000&&k%2)up()},500)},3200))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx235` rules from `site/fx.css`

_No dedicated `.fx235` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #235
