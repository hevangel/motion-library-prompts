# 215 · Pricing Toggle — 價格方案切換

Switching monthly / yearly rolls each plan's price, with the featured plan standing out

- Component: Card & group (`card`)
- Timing: Switch
- Tech: GSAP
- Uses: Numbers & data, UI interaction
- Style / keywords: 價格 方案 訂閱 月付 年付 定價表 Pricing Table Plans Toggle Monthly Yearly SaaS 卡片 群組
- Tag: GSAP
- Example text: "BASIC PRO ENTERPRISE" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Pricing Toggle" motion effect: A pricing page with a “Monthly / Yearly” pill switch at the top whose slider moves across on click; the price on each of the three plan cards rolls from the old value to the new one (about 0.6 s), the unit changes to “/mo” or “/yr”, and each card lifts gently and settles in turn; the middle featured plan is enlarged by default with a border and a “Recommended” badge. (GSAP: numbers tween a value on an object + onUpdate; card y yoyo staggered by index with delay; the pill switch uses a CSS transform transition)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx215">`, preview text "BASIC PRO ENTERPRISE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Pricing Toggle".

### JavaScript — `FX[215]` from `site/fx.js`

```js
215(s,x,card){const P=[[290,2900],[590,5900],[990,9900]],N=words(x);const w=el('div','kd-pr');w.innerHTML=TL('<div class="kd-tg"><i></i><span class="on">月付</span><span>年付 <em>省 17%</em></span></div><div class="kd-pl"></div>','<div class="kd-tg"><i></i><span class="on">Monthly</span><span>Yearly <em>−17%</em></span></div><div class="kd-pl"></div>');const pl=w.querySelector('.kd-pl'),tg=w.querySelector('.kd-tg');
  const cs=P.map((p,i)=>{const c=el('div','kd-pc'+(i===1?' hot':''));c.innerHTML=(i===1?TL('<small>推薦</small>','<small>Popular</small>'):'')+'<b></b><div class="kd-pv">NT$<strong>'+p[0]+TL('</strong><span>/月</span></div><i></i><i class="s"></i>','</strong><span>/mo</span></div><i></i><i class="s"></i>');c.querySelector('b').textContent=N[i%N.length];pl.append(c);return c});s.append(w);let yr=false,real=0;
  const set=y=>{yr=y;tg.classList.toggle('yr',y);tg.querySelectorAll('span').forEach((e,i)=>e.classList.toggle('on',i===(y?1:0)));cs.forEach((c,i)=>{const st=c.querySelector('strong'),o={v:+st.textContent};gsap.to(o,{v:P[i][y?1:0],duration:.6,ease:'power2.out',onUpdate:()=>st.textContent=Math.round(o.v)});c.querySelector('.kd-pv span').textContent=y?TL('/年','/yr'):TL('/月','/mo');gsap.fromTo(c,{y:0},{y:-4,duration:.2,yoyo:true,repeat:1,delay:i*.06})})};
  tg.onclick=()=>{real=Date.now();set(!yr)};card._timers.push(setInterval(()=>{if(Date.now()-real>4000)set(!yr)},2200))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx215` rules from `site/fx.css`

_No dedicated `.fx215` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #215
