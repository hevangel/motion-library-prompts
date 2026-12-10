# 143 · Bottom Sheet — 底部抽屜

The background dims and a sheet slides up from the bottom with a little spring

- Component: Layout & page (`layout`)
- Timing: Enter, Exit
- Tech: GSAP
- Uses: App UI, UI interaction
- Style / keywords: 底部抽屜 底部選單 彈出 分享 動作選單 Bottom Sheet Action Sheet Drawer Modal App 手機 行動裝置 微互動 Mobile App Micro-interaction
- Tag: Bottom sheet
- Example text: "SHARE TO" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Bottom Sheet" motion effect: After an action such as “Share”, a semi-transparent overlay gradually dims the screen and a menu panel slides up from the bottom with a slight bounce (about 0.6 s); a small grab handle sits at the top of the panel, and the options inside fade in from 8px below one after another. On close, the panel slides down quickly (about 0.35 s, accelerating) and the overlay fades out. (GSAP: panel yPercent 100→0, ease back.out(1.1); options stagger 0.06; close with power2.in; a real app can let users drag the handle down to close)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx143">`, preview text "SHARE TO". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Bottom Sheet".

### JavaScript — `FX[143]` from `site/fx.js`

```js
143(s,x){const ph=phone(s);const list=el('div','pl');for(let i=0;i<6;i++)list.append(mrow(i));const bd=el('i','bd');const sh=el('div','sh2');sh.innerHTML='<i class="hd3"></i><b></b>'+[0,1,2].map(()=>'<div class="op"><i></i><span></span></div>').join('');sh.querySelector('b').textContent=x;ph.append(list,bd,sh);
  gsap.timeline({repeat:-1,repeatDelay:.5}).set(sh,{yPercent:100},0).set(bd,{opacity:0},0).to(bd,{opacity:.55,duration:.35},.4).to(sh,{yPercent:0,duration:.6,ease:'back.out(1.1)'},.4)
    .fromTo(sh.querySelectorAll('.op'),{y:8,opacity:0},{y:0,opacity:1,duration:.4,stagger:.06,ease:'power2.out'},.65).to(sh,{yPercent:100,duration:.35,ease:'power2.in'},'+=1.6').to(bd,{opacity:0,duration:.3},'<')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx143` rules from `site/fx.css`

_No dedicated `.fx143` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #143
