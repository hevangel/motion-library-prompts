# 245 · OTP Input — 驗證碼輸入

Four code boxes auto-advance; correct codes hop in turn, wrong ones shake the row

- Component: Form & control (`control`)
- Timing: Switch
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 驗證碼 OTP 一次性密碼 簡訊 登入 PIN Code Input Verification Auto Focus 表單 控制項
- Tag: JS + CSS
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"OTP Input" motion effect: A four-box verification code input: each box takes one digit, gives a small pop and jumps to the next box after input, and pressing Backspace in an empty box goes back and clears the previous one. Once all four are filled it verifies automatically: if correct, each box hops up in turn and fills with color; if wrong, the whole row shakes left and right and the borders switch to a warning style. (JS: each box maxLength=1, inputMode="numeric", focus the next box after input, handle Backspace on keydown; results trigger CSS keyframes by class, with the hop staggered by animation-delay; keep the font size at least 16px on mobile to avoid auto-zoom)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx245">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "OTP Input".

### JavaScript — `FX[245]` from `site/fx.js`

```js
245(s,x,card){const w=el('div','fm-otp');w.innerHTML=TL('<p>輸入驗證碼</p><div class="fm-ob"></div>','<p>Enter code</p><div class="fm-ob"></div>');const ob=w.querySelector('.fm-ob');const ins=[...Array(4)].map(()=>{const i=el('input');i.inputMode='numeric';i.maxLength=1;i.autocomplete='one-time-code';ob.append(i);return i});s.append(w);let real=0;
  const check=()=>{const v=ins.map(i=>i.value).join('');w.classList.remove('ok','bad');if(v.length===4){void w.offsetWidth;w.classList.add(v==='2026'?'ok':'bad')}};
  ins.forEach((i,k)=>{i.addEventListener('input',()=>{real=Date.now();i.value=i.value.replace(/\D/g,'').slice(-1);i.classList.toggle('f',!!i.value);if(i.value&&ins[k+1])ins[k+1].focus();check()});
    i.addEventListener('keydown',e=>{if(e.key==='Backspace'&&!i.value&&ins[k-1]){ins[k-1].focus();ins[k-1].value='';ins[k-1].classList.remove('f');check()}});i.addEventListener('focus',()=>{if(Date.now()-real>6000){ins.forEach(x=>{x.value='';x.classList.remove('f')});n=0;check();real=Date.now();if(i!==ins[0])return ins[0].focus()}real=Date.now();i.select()})});
  let n=0;card._timers.push(setInterval(()=>{if(Date.now()-real<6000||ins.includes(document.activeElement))return;if(n<4){ins[n].value='2026'[n];ins[n].classList.add('f')}else if(n===7){ins.forEach(i=>{i.value='';i.classList.remove('f')})}n=(n+1)%9;check()},380))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx245` rules from `site/fx.css`

_No dedicated `.fx245` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #245
