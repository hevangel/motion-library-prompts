# 341 · Morphing Pill Nav — 膠囊導覽變形

Press the hamburger on a floating pill navbar and it morphs into a menu panel like a Dynamic Island, links rising in turn as the page dims

- Component: Layout & page (`layout`)
- Timing: Switch
- Tech: GSAP
- Uses: UI interaction, App UI
- Style / keywords: 漢堡選單 膠囊導覽 浮動導覽列 動態島 變形 展開 選單面板 Hamburger Pill Navbar Floating Nav Dynamic Island Morph Expand Menu Panel
- Tag: Hamburger · Pill
- Example text: "Studio" (stage background: cream)
- Added: 2026-11-23

**AI prompt (site copy format):**

```text
"Morphing Pill Nav" motion effect: A dark pill-shaped navbar floats at the top center of the page: an accent-colored dot and the brand name on the left, a round two-line hamburger button on the right. Pressing the hamburger: the pill first shrinks slightly to wind up, then its width and height expand together into a rounded menu panel (the corner radius stays the same, morphing like a Dynamic Island) while a translucent dark layer covers the page behind; inside the panel, four large text links (each with ↗ on the right and thin dividers between rows) followed by an accent call-to-action button and small social dots fade in from below one after another. The two lines turn into an × at the same time. Hovering a link nudges the text right and pops the arrow up-right. Pressing again (or clicking the dark background): the content fades out in reverse order, the panel shrinks back into the pill and the dark layer fades away. When idle it opens and closes on its own. (GSAP: the timeline first scales to 0.95 for about 0.12 s, then tweens width and height together with expo.out over about 0.75 s; the panel content is laid out at the expanded width so text doesn't reflow during the morph)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx341">`, preview text "Studio". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Morphing Pill Nav".

### JavaScript — `FX[341]` from `site/fx.js`

```js
341(s,x,card){const pg=el('div','pl-pg','<i class="pl-tt"></i><i></i><i class="pl-ss"></i><div><i></i><i></i></div>'),dim=el('div','pl-dim'),p=el('div','pln'),
    bar=el('div','pl-bar','<i class="pl-dot"></i><b></b><button class="pl-hb" aria-label="'+TL('選單','Menu')+'"><i></i><i></i></button>'),body=el('div','pl-body');bar.querySelector('b').textContent=x;
  const links=[TL('作品','Work'),TL('服務','Services'),TL('團隊','Team'),TL('聯絡我們','Contact')].map(v=>{const a=el('a','pl-lk','<span></span><em>↗</em>');a.querySelector('span').textContent=v;body.append(a);return a});
  const ft=el('div','pl-ft','<span class="pl-cta">'+TL('開始合作','Start a project')+'</span><span class="pl-so"><i></i><i></i><i></i></span>');body.append(ft);
  p.append(bar,body);s.append(pg,dim,p);const hb=bar.querySelector('.pl-hb'),parts=[...links,ft];
  gsap.set(p,{xPercent:-50});gsap.set(parts,{autoAlpha:0,y:s.clientWidth*.016});gsap.set(dim,{autoAlpha:0});
  let open=false,tl=null,act=-1e9,nx=performance.now()/1000+1.2;
  const go=o=>{open=o;p.classList.toggle('on',o);tl&&tl.kill();const u=s.clientWidth/100;
    tl=o?gsap.timeline().to(p,{scale:.95,duration:.12,ease:'power2.out'}).to(p,{scale:1,width:46*u,height:bar.offsetHeight+body.offsetHeight,duration:.75,ease:'expo.out'}).to(dim,{autoAlpha:1,duration:.4},'<')
        .to(parts,{autoAlpha:1,y:0,duration:.45,stagger:.05,ease:'power3.out'},'<.15')
      :gsap.timeline().to(parts,{autoAlpha:0,y:-.8*u,duration:.2,stagger:{each:.03,from:'end'},ease:'power2.in'}).to(p,{scale:1,width:30*u,height:6.4*u,duration:.6,ease:'expo.inOut'},'-=.05')
        .to(dim,{autoAlpha:0,duration:.35},'<').set(parts,{y:1.6*u}).set(p,{clearProps:'width,height'})};
  hb.addEventListener('click',()=>{act=performance.now();go(!open)});dim.addEventListener('click',()=>{act=performance.now();go(false)});
  card._kill.push(()=>tl&&tl.kill());
  ticks.set(card,t=>{if(performance.now()-act<4000||t<nx)return;nx=t+(open?2:3.4);go(!open)})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx341` rules from `site/fx.css`

```css
.fx341 .pl-pg{position:absolute;left:22cqw;right:22cqw;top:23cqw;display:flex;flex-direction:column;gap:1.4cqw}
.fx341 .pl-pg i{display:block;height:1.4cqw;border-radius:99px;background:rgba(0,0,0,.09)}
.fx341 .pl-pg .pl-tt{height:4cqw;width:72%;background:rgba(0,0,0,.14)}
.fx341 .pl-pg .pl-ss{width:55%}
.fx341 .pl-pg div{display:flex;gap:1.4cqw;margin-top:1cqw}
.fx341 .pl-pg div i{flex:1;height:11cqw;border-radius:1.4cqw}
.fx341 .pl-dim{position:absolute;inset:0;background:rgba(20,18,15,.3)}
.fx341 .pln{position:absolute;left:50%;top:12.6cqw;width:30cqw;height:6.4cqw;border-radius:3.2cqw;background:#141416;color:#fff;overflow:hidden;transform-origin:50% 0;box-shadow:0 1.4cqw 3.4cqw rgba(0,0,0,.25)}
.fx341 .pl-bar{display:flex;align-items:center;gap:1.2cqw;height:6.4cqw;padding:0 1.1cqw 0 2.2cqw}
.fx341 .pl-dot{width:1.6cqw;height:1.6cqw;border-radius:50%;background:var(--a);flex-shrink:0}
.fx341 .pl-bar b{flex:1;font-size:1.8cqw;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx341 .pl-hb{position:relative;flex-shrink:0;width:4.2cqw;height:4.2cqw;border-radius:50%;border:0;padding:0;cursor:pointer;background:rgba(255,255,255,.1);transition:background .3s}
.fx341 .pl-hb:hover{background:rgba(255,255,255,.2)}
.fx341 .pl-hb i{position:absolute;left:1.2cqw;right:1.2cqw;height:.3cqw;border-radius:99px;background:#fff;transition:transform .45s cubic-bezier(.6,0,.2,1)}
.fx341 .pl-hb i:first-child{top:1.6cqw}
.fx341 .pl-hb i:last-child{top:2.3cqw}
.fx341 .on .pl-hb i:first-child{transform:translateY(.35cqw) rotate(45deg)}
.fx341 .on .pl-hb i:last-child{transform:translateY(-.35cqw) rotate(-45deg)}
.fx341 .pl-body{width:46cqw;box-sizing:border-box;padding:.6cqw 2.2cqw 2cqw}
.fx341 .pl-lk{display:flex;justify-content:space-between;align-items:center;padding:1cqw 0;border-bottom:1px solid rgba(255,255,255,.1);font-size:2.5cqw;font-weight:700;color:#fff;text-decoration:none;cursor:pointer}
.fx341 .pl-lk span{transition:transform .3s}
.fx341 .pl-lk:hover span{transform:translateX(.6cqw)}
.fx341 .pl-lk em{font-style:normal;font-size:1.8cqw;opacity:.4;transition:transform .3s,opacity .3s}
.fx341 .pl-lk:hover em{opacity:1;transform:translate(.3cqw,-.3cqw)}
.fx341 .pl-ft{display:flex;justify-content:space-between;align-items:center;margin-top:1.8cqw}
.fx341 .pl-cta{font-size:1.5cqw;font-weight:700;padding:1cqw 2cqw;border-radius:99px;background:var(--a);color:#111}
.fx341 .pl-so{display:flex;gap:.8cqw}
.fx341 .pl-so i{width:2.6cqw;height:2.6cqw;border-radius:50%;background:rgba(255,255,255,.12)}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #341
