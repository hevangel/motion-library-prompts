# 243 · Password Strength — 密碼強度條

As you type a password, strength bars grow below and a hint updates

- Component: Form & control (`control`)
- Timing: Switch
- Tech: CSS
- Uses: UI interaction, Numbers & data
- Style / keywords: 密碼 強度 註冊 驗證 表單 Password Strength Meter Signup Validation 表單 控制項
- Tag: JS + CSS
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Password Strength" motion effect: Four strength bars under a password field: as the user types, strength is calculated live (at least 8 characters, uppercase, numbers, symbols), and the more conditions are met, the more bars grow in from left to right; the stronger it is, the bolder the bars look, and the text below reads “Too weak / Fair / Good / Strong” in turn; an eye button on the right shows / hides the password, and the field's border lights up on focus. (JS: compute a score of 0–4 on input, set data-level and each bar's class; newly lit bars grow with scaleX 0→1 keyframes)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx243">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Password Strength".

### JavaScript — `FX[243]` from `site/fx.js`

```js
243(s,x,card){const w=el('div','fm-pw');w.innerHTML=TL('<label>密碼</label><div class="fm-pf"><input type="text" spellcheck="false" autocomplete="off"><button type="button" aria-label="顯示密碼">👁</button></div><div class="fm-bar"><i></i><i></i><i></i><i></i></div><small></small>','<label>Password</label><div class="fm-pf"><input type="text" spellcheck="false" autocomplete="off"><button type="button" aria-label="Show password">👁</button></div><div class="fm-bar"><i></i><i></i><i></i><i></i></div><small></small>');s.append(w);
  const inp=w.querySelector('input'),bars=[...w.querySelectorAll('.fm-bar i')],tip=w.querySelector('small'),eye=w.querySelector('button');let show=false;const L=['',TL('太弱','Too weak'),TL('普通','Okay'),TL('不錯','Good'),TL('很強','Strong')];
  const score=v=>!v?0:Math.min(4,(v.length>=8)+/[A-Z]/.test(v)+/\d/.test(v)+/[^\w]/.test(v)+(v.length>=4?0:-1)+1);
  const upd=()=>{const n=Math.max(0,score(inp.value));w.dataset.lv=n;bars.forEach((b,i)=>b.classList.toggle('on',i<n));tip.textContent=L[n]};
  const mask=()=>{inp.type=show?'text':'password'};eye.onclick=()=>{show=!show;mask()};show=false;mask();inp.addEventListener('input',()=>{real=Date.now();upd()});inp.addEventListener('focus',()=>real=Date.now());
  let real=0,i=0;const D=['m','mo','mot','moti','motio','motion','Motion','Motion2','Motion26','Motion26!'];upd();
  card._timers.push(setInterval(()=>{if(Date.now()-real<6000||document.activeElement===inp)return;inp.value=i<D.length?D[i]:'';i=(i+1)%(D.length+4);upd()},320))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx243` rules from `site/fx.css`

_No dedicated `.fx243` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #243
