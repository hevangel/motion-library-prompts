# 102 · Rolling Text Button — 文字翻滾按鈕

On hover, letters roll up, the button inverts and the arrow turns

- Component: Button (`button`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, Emphasis
- Style / keywords: 按鈕 hover 懸停 文字翻滾 Roll Text Button Hover Stagger CTA
- Tag: CSS hover
- Example text: "VIEW WORK" (stage background: cream)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Rolling Text Button" motion effect: A pill button with text on the left and a round arrow on the right. On hover, each letter of the label rolls upward in turn (about 0.035 s delay per letter) while an identical copy rolls in from below; at the same time the button's background and text colors swap to the accent scheme, the circle on the right inverts too, and the arrow turns 45° to point up-right. On leaving, everything rolls back. About 0.55 s with ease-in-out (cubic-bezier(.7,0,.2,1)). (CSS: wrap each letter in a span and use ::after{content:attr(data-t);top:100%} for the second copy, outer overflow:hidden, translateY(-100%) on :hover, transition-delay calc(var(--i)*.035s) for the stagger)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx102">`, preview text "VIEW WORK". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Rolling Text Button".

### JavaScript — `FX[102]` from `site/fx.js`

```js
102(s,x,card){const b=el('button','rbtn');b.setAttribute('aria-label',x);const lab=el('span','rl');b.style.fontSize=Math.min(5,40/chars(x).length)+'cqw';
  chars(x).forEach((ch,i)=>{const c=el('span','rc');c.style.setProperty('--i',i);c.textContent=c.dataset.t=ch===' '?'\u00a0':ch;lab.append(c)});
  const ar=el('i','ra');ar.textContent='→';b.append(lab,ar);s.append(b);
  // 沒人操作時自動示範 hover；滑鼠移上去就交給真正的 :hover
  let real=false;b.addEventListener('pointerenter',()=>{real=true;b.classList.remove('hv')});b.addEventListener('pointerleave',()=>real=false);
  card._timers.push(setInterval(()=>{if(!real)b.classList.toggle('hv')},1500))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx102` rules from `site/fx.css`

_No dedicated `.fx102` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #102
