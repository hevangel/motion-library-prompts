# 313 · Cookie Banner — Cookie 同意橫幅

A cookie consent card pops up at the bottom with a wobbling cookie, then slides away after a button press

- Component: Layout & page (`layout`)
- Timing: Enter, Exit
- Tech: GSAP
- Uses: UI interaction
- Style / keywords: Cookie 同意 橫幅 隱私 GDPR 提示 Consent Banner Privacy Notice 版面 頁面
- Tag: GSAP
- Example text: "THIS SITE USES COOKIES" (stage background: dark)
- Added: 2026-10-21

**AI prompt (site copy format):**

```text
"Cookie Banner" motion effect: A cookie consent card at the bottom of a site: on page load it slides up from below with a bounce, and the cookie icon on the left springs from small and tilted to upright and full size; the card has a title, a short description and two buttons (Essential only / Accept all); pressing either button gives a small press, then the card slides down and fades out. (GSAP: card fromTo yPercent 140 → 0, ease back.out(1.4); icon rotation −40 → 0, scale .4 → 1, ease elastic.out; on close yPercent → 140, power3.in)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx313">`, preview text "THIS SITE USES COOKIES". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Cookie Banner".

### JavaScript — `FX[313]` from `site/fx.js`

```js
313(s,x,card){const f=lyPage(s);f.insertAdjacentHTML('beforeend',TL('<div class="pg-pc"><b>首頁</b><i class="ly-bl"></i><i class="ly-bl s"></i><i class="ly-bl"></i></div><div class="pg-ck"><span class="pg-cki">🍪</span><p><b></b><br><small>我們使用 Cookie 改善瀏覽體驗。</small></p><div><button class="no">只用必要</button><button class="ok">全部接受</button></div></div>','<div class="pg-pc"><b>Home</b><i class="ly-bl"></i><i class="ly-bl s"></i><i class="ly-bl"></i></div><div class="pg-ck"><span class="pg-cki">🍪</span><p><b></b><br><small>We use cookies to improve your experience.</small></p><div><button class="no">Essential only</button><button class="ok">Accept all</button></div></div>'));f.querySelector('.pg-ck b').textContent=x;const ck=f.querySelector('.pg-ck');let real=0;
  const show=()=>{gsap.fromTo(ck,{yPercent:140,opacity:0},{yPercent:0,opacity:1,duration:.6,ease:'back.out(1.4)'});gsap.fromTo(ck.querySelector('.pg-cki'),{rotation:-40,scale:.4},{rotation:0,scale:1,duration:.7,ease:'elastic.out(1,.5)',delay:.25})};
  const hide=b=>{gsap.timeline().to(b,{scale:.92,duration:.08}).to(b,{scale:1,duration:.15}).to(ck,{yPercent:140,opacity:0,duration:.4,ease:'power3.in'})};
  ck.querySelectorAll('button').forEach(b=>b.onclick=()=>{real=Date.now();hide(b);setTimeout(show,1800)});show();card._timers.push(setInterval(()=>{if(Date.now()-real<5000)return;hide(ck.querySelector('.ok'));setTimeout(show,1400)},3600))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx313` rules from `site/fx.css`

_No dedicated `.fx313` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #313
