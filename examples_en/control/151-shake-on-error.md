# 151 · Shake on Error — 錯誤震動提示

On an input error the field shakes and an error message slides out below

- Component: Form & control (`control`)
- Timing: Hover & click
- Tech: CSS
- Uses: App UI, UI interaction
- Style / keywords: 錯誤 震動 搖晃 驗證 密碼 登入 表單 Shake Error Validation Wrong Password Login App 手機 行動裝置 微互動 Mobile App Micro-interaction
- Tag: CSS keyframes
- Example text: "WRONG PASSWORD, TRY AGAIN" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Shake on Error" motion effect: On a wrong password at login, the input shakes quickly left and right a few times (like shaking its head no, about 0.45 s, the amplitude growing then shrinking), its border switches to the error color, and an error message below fades and slides in from 4px above; correcting the input restores the border and message. (CSS: keyframes with translateX back and forth from 10% to 90%, cubic-bezier(.36,.07,.19,.97); remove the class and force a reflow before replaying; can pair with phone vibration via navigator.vibrate)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx151">`, preview text "WRONG PASSWORD, TRY AGAIN". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Shake on Error".

### JavaScript — `FX[151]` from `site/fx.js`

```js
151(s,x,card){const f=el('div','shk');f.innerHTML='<div class="pw"><span>••••••</span></div><div class="er"></div>';f.querySelector('.er').textContent=x;s.append(f);
  const run=()=>{f.classList.remove('err');void f.offsetWidth;f.classList.add('err');setTimeout(()=>f.classList.remove('err'),2200)};run();card._timers.push(setInterval(run,3000))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx151` rules from `site/fx.css`

_No dedicated `.fx151` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #151
