# 149 · Star Rating — 星星評分

Picking a rating lights up stars left to right with a bounce

- Component: Form & control (`control`)
- Timing: Hover & click
- Tech: CSS
- Uses: App UI, UI interaction
- Style / keywords: 評分 星星 評價 回饋 Rating Stars Review Feedback App 手機 行動裝置 微互動 Mobile App Micro-interaction
- Tag: Rating
- Example text: "RATE YOUR EXPERIENCE" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Star Rating" motion effect: Five outlined stars; when the user picks the Nth star, stars 1 to N fill in from left to right, each springing up from small (about 0.08 s apart), while the rest stay outlined; text feedback below updates to match (e.g. “Great”, “Amazing!”). Picking fewer stars turns the extra ones back to outlines. (CSS: toggle .on for the fill and .pop bounce keyframes, staggered by index with setTimeout or transition-delay; each star is a button with an aria-label)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx149">`, preview text "RATE YOUR EXPERIENCE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Star Rating".

### JavaScript — `FX[149]` from `site/fx.js`

```js
149(s,x,card){const c=el('div','rtc');const w=el('div','rtw');const lb=el('div','rtl');lb.textContent=x;const rs=el('div','rts');c.append(w,lb,rs);s.append(c);let real=0;const T2=['',TL('很差','Poor'),TL('普通','Okay'),TL('不錯','Good'),TL('很好','Great'),TL('超讚！','Amazing!')];
  const st=[...Array(5)].map((_,i)=>{const b=el('button','star');b.setAttribute('aria-label',(i+1)+TL(' 顆星',' stars'));b.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.3l-5.6 2.9 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>';b.onclick=()=>{real=Date.now();rate(i+1)};w.append(b);return b});
  let gen=0;const rate=n=>{const g=++gen;st.forEach((b,k)=>{b.classList.remove('pop');if(k<n)setTimeout(()=>{if(g===gen)b.classList.add('on','pop')},k*80);else b.classList.remove('on')});rs.textContent=T2[n]};
  const demo=()=>{if(Date.now()-real<4000)return;rate(0);setTimeout(()=>{if(Date.now()-real>=4000)rate(3+Math.floor(Math.random()*3))},500)};demo();card._timers.push(setInterval(demo,2600))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx149` rules from `site/fx.css`

_No dedicated `.fx149` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #149
