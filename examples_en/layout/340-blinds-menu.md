# 340 · Blinds Menu — 百葉簾選單

Click the hamburger and vertical strips drop down one after another to cover the page, then large menu items slide up out of their masks; closing reverses it

- Component: Layout & page (`layout`)
- Timing: Switch
- Tech: GSAP
- Uses: Transition, UI interaction
- Style / keywords: 漢堡選單 全螢幕選單 百葉簾 直條 遮罩 轉場 大字選單 導覽 Hamburger Fullscreen Menu Blinds Stripes Staggered Overlay Reveal Navigation
- Tag: Hamburger · Blinds
- Example text: "Work About Services Contact" (stage background: dark)
- Added: 2026-11-23

**AI prompt (site copy format):**

```text
"Blinds Menu" motion effect: A hamburger menu button in the top-right corner of a web page: on click, five equal-width vertical strips grow downward from the top one after another from left to right (about 0.06 s apart) until they cover the whole page, each strip a slightly different shade; as the strips finish, the large menu items (each with a small number in front) slide up out of their own masks from top to bottom. The hamburger's three lines turn into an × at the same time, and the lines and logo switch to a dark tone so they stay readable on the new background. Hovering a menu item nudges the text right and slides in an arrow. Clicking again closes it: the menu text slides up out of its masks in turn, then the strips retract upward one after another from right to left, revealing the original page. When idle it opens and closes on its own. (GSAP: strips scaleY 0→1 with transform-origin at the top, stagger 0.06, power3.inOut; the text sits in overflow:hidden wrappers and tweens yPercent 110→0)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx340">`, preview text "Work About Services Contact". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Blinds Menu".

### JavaScript — `FX[340]` from `site/fx.js`

```js
340(s,x,card){const f=lyPage(s,true);f.classList.add('bl-f');const bar=f.querySelector('.ly-bar'),bt=el('button','bl-hb','<i></i><i></i><i></i>');bt.setAttribute('aria-label',TL('選單','Menu'));bar.append(bt);
  f.append(el('div','ly-pg','<b>Hello.</b><i class="ly-bl"></i><i class="ly-bl s"></i><div class="ly-gr"><i style="background:#ffffff14"></i><i style="background:#ffffff0d"></i><i style="background:#ffffff14"></i></div>'));
  const ov=el('div','bl-ov'),S=[...Array(5)].map((_,i)=>{const e=el('i','bl-s');e.style.left=i*20+'%';e.style.background=`color-mix(in srgb,var(--a) ${100-i*7}%,#000)`;ov.append(e);return e});
  const nav=el('nav','bl-nav'),items=words(x).slice(0,4).map((v,i)=>{const a=el('a','bl-it','<span class="bl-in"><small>0'+(i+1)+'</small><b></b><em>→</em></span>');a.querySelector('b').textContent=v;nav.append(a);return a.querySelector('.bl-in')});
  ov.append(nav);f.append(ov);gsap.set(S,{scaleY:0,transformOrigin:'50% 0%'});gsap.set(items,{yPercent:110});
  let open=false,tl=null,act=-1e9,nx=performance.now()/1000+1.2;
  const go=o=>{open=o;bt.classList.toggle('on',o);f.classList.toggle('bl-open',o);tl&&tl.kill();
    tl=o?gsap.timeline().set(S,{transformOrigin:'50% 0%'}).to(S,{scaleY:1,duration:.6,stagger:.06,ease:'power3.inOut'}).to(items,{yPercent:0,duration:.6,stagger:.07,ease:'power3.out'},'-=.25')
      :gsap.timeline().to(items,{yPercent:-110,duration:.35,stagger:.04,ease:'power2.in'}).set(S,{transformOrigin:'50% 0%'}).to(S,{scaleY:0,duration:.5,stagger:{each:.06,from:'end'},ease:'power3.inOut'},'-=.1').set(items,{yPercent:110})};
  bt.addEventListener('click',()=>{act=performance.now();go(!open)});
  card._kill.push(()=>tl&&tl.kill());
  ticks.set(card,t=>{if(performance.now()-act<4000||t<nx)return;nx=t+(open?2:3.4);go(!open)})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx340` rules from `site/fx.css`

```css
.fx340 .bl-f{top:12cqw}
.fx340 .bl-hb{position:relative;width:4.4cqw;height:4.4cqw;border:0;padding:0;background:none;cursor:pointer;color:#fff;transition:color .3s}
.fx340 .bl-hb i{position:absolute;left:.7cqw;right:.7cqw;height:.4cqw;border-radius:99px;background:currentColor;transition:transform .45s cubic-bezier(.6,0,.2,1),opacity .3s,right .3s}
.fx340 .bl-hb i:nth-child(1){top:1.25cqw}
.fx340 .bl-hb i:nth-child(2){top:2cqw;right:1.8cqw}
.fx340 .bl-hb i:nth-child(3){top:2.75cqw}
.fx340 .bl-hb:hover i:nth-child(2){right:.7cqw}
.fx340 .bl-hb.on{color:#111;transition-delay:.3s}
.fx340 .bl-hb.on i:nth-child(1){transform:translateY(.75cqw) rotate(45deg)}
.fx340 .bl-hb.on i:nth-child(2){opacity:0;transform:translateX(1cqw)}
.fx340 .bl-hb.on i:nth-child(3){transform:translateY(-.75cqw) rotate(-45deg)}
.fx340 .ly-logo{transition:background .3s}
.fx340 .bl-open .ly-logo{background:#111;transition-delay:.3s}
.fx340 .bl-ov{position:absolute;inset:0;z-index:5;pointer-events:none}
.fx340 .bl-open .bl-ov{pointer-events:auto}
.fx340 .bl-s{position:absolute;top:0;bottom:0;width:20.5%}
.fx340 .bl-nav{position:absolute;left:5cqw;top:8.4cqw;display:flex;flex-direction:column;gap:.3cqw}
.fx340 .bl-it{display:block;overflow:hidden;color:#111;cursor:pointer;text-decoration:none}
.fx340 .bl-in{display:flex;align-items:baseline;gap:1.4cqw;padding:.15cqw 0}
.fx340 .bl-in small{font-size:1.2cqw;font-weight:600;opacity:.55;font-variant-numeric:tabular-nums}
.fx340 .bl-in b{font-size:4.6cqw;font-weight:800;line-height:1.05;letter-spacing:-.02em;transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.fx340 .bl-in em{font-style:normal;font-size:2.8cqw;opacity:0;transform:translateX(-1.5cqw);transition:opacity .3s,transform .35s cubic-bezier(.2,.8,.2,1)}
.fx340 .bl-it:hover b{transform:translateX(1cqw)}
.fx340 .bl-it:hover em{opacity:1;transform:translateX(0)}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #340
