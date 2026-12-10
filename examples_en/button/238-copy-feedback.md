# 238 · Copy Feedback — 複製成功回饋

After copying, the icon spins into a check and a “Copied” tip pops up

- Component: Button (`button`)
- Timing: Switch
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 複製 剪貼簿 打勾 提示 tooltip 回饋 Copy To Clipboard Feedback Check Code 按鈕
- Tag: CSS transition
- Example text: "npm i gsap" (stage background: dark — fixed text)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Copy Feedback" motion effect: A copy button next to a line of code (or text): when pressed, the copy icon spins and shrinks away while a check icon springs in, and the button background changes to the accent color; at the same time a small “Copied” tooltip pops up above the button, and everything restores after about 1.5 s. (CSS: two SVG icons stacked in the same cell, switching transform and opacity by class with a bouncy cubic-bezier(.3,1.5,.5,1) transition; the tooltip is absolutely positioned above the button; JS adds the class after navigator.clipboard.writeText and removes it with setTimeout)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx238">`, preview text "npm i gsap". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Copy Feedback".

### JavaScript — `FX[238]` from `site/fx.js`

```js
238(s,x,card){const w=el('div','bx-cpw');w.innerHTML=TL('<code></code><button class="bx-cp" aria-label="複製"><svg class="i1" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg><svg class="i2" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg><em>已複製</em></button>','<code></code><button class="bx-cp" aria-label="Copy"><svg class="i1" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg><svg class="i2" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg><em>Copied</em></button>');w.querySelector('code').textContent=x;w.style.fontSize=Math.min(4,34/chars(x).length)+'cqw';s.append(w);const b=w.querySelector('button');let tm;
  const go=()=>{b.classList.add('ok');clearTimeout(tm);tm=setTimeout(()=>b.classList.remove('ok'),1500)};b.addEventListener('click',go);card._kill.push(()=>clearTimeout(tm));bxDemo(b,card,go,2800)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx238` rules from `site/fx.css`

_No dedicated `.fx238` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #238
