# 148 · Floating Label Input — 輸入框浮動標籤

On focus the label shrinks and floats up while the underline expands from the middle

- Component: Form & control (`control`)
- Timing: Hover & click, Enter
- Tech: CSS
- Uses: App UI, UI interaction
- Style / keywords: 輸入框 表單 標籤 浮動 聚焦 Floating Label Input Focus Form Material App 手機 行動裝置 微互動 Mobile App Micro-interaction
- Tag: Floating label
- Example text: "EMAIL" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Floating Label Input" motion effect: A form input that normally shows only a placeholder-like label; on focus the label shrinks and floats above the input while the underline expands from the center outward in the accent color and the caret starts blinking. After typing and leaving, the label stays small at the top, returning only when the field is cleared. About 0.3–0.4 s, ease-out. (CSS: absolutely positioned label, change top and font-size with :focus-within or :not(:placeholder-shown); the underline uses transform:scaleX(0→1))
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx148">`, preview text "EMAIL". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Floating Label Input".

### JavaScript — `FX[148]` from `site/fx.js`

```js
148(s,x,card){const f=el('div','fli');f.innerHTML='<label></label><div class="val"><span class="tx"></span><i class="caret"></i></div><i class="ul"></i>';f.querySelector('label').textContent=x;s.append(f);const tx=f.querySelector('.tx');const word='hello@example.com';
  const cycle=()=>{f.classList.remove('fo','filled');tx.textContent='';setTimeout(()=>{f.classList.add('fo');[...word].forEach((c,i)=>setTimeout(()=>tx.textContent=word.slice(0,i+1),400+i*70))},500);setTimeout(()=>{f.classList.remove('fo');f.classList.add('filled')},500+400+word.length*70+900)};
  cycle();card._timers.push(setInterval(cycle,4600))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx148` rules from `site/fx.css`

_No dedicated `.fx148` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #148
