# 348 · Running Lamb Headbutt — 跑跑羊頂字

A lamb runs in place with a two-frame cycle, the background scrolls in parallax, and it times its jumps to headbutt each incoming letter away

- Component: Image & media (`media`)
- Timing: Idle loop, Hover & click
- Tech: GSAP
- Uses: Headline & hero, Emphasis, Logo & brand
- Style / keywords: 跑步 逐格 兩格動畫 角色 吉祥物 小羊 羊年 跳躍 頂字 視差 橫向捲動 跑酷 遊戲 插畫 Sprite Frame Animation Running Character Mascot Jump Parallax Runner Game
- Tag: Character · Illustration
- Example text: "BAA" (stage background: cream)
- Added: 2026-12-15

**AI prompt (site copy format):**

```text
"Running Lamb Headbutt" motion effect: A ground strip runs along the bottom with a row of distant hills behind it. On the left an illustrated character runs in place: stack two running poses (stretched and tucked) and show them alternately every 0.22 s by toggling opacity, never both at once. The ground scrolls left at about 20% of the stage width per second and the hills at 30% of that speed for parallax. Letters drift in from off-screen right one at a time, above the character's head, moving left at ground speed. When a letter reaches the spot where a jump would meet it at the peak, the character jumps: squash for 0.08 s, rise for 0.3 s to about 7.5% of the stage width (power2.out), headbutt the letter at the peak: it flies up, spins randomly, scales to 1.35x and fades, while 6 small stars burst out in a fan from the impact point; then fall back in 0.3 s (power2.in) and squash once on landing. During the jump show only the stretched pose, and the shadow on the ground shrinks and fades. Tapping anywhere on the stage also makes it jump. (GSAP: compute scroll and letter positions each frame with requestAnimationFrame; one timeline for the jump, with a call at the peak that finds the letter overhead and knocks it away; the run cycle is CSS keyframes with steps(1), the second image delayed by half a cycle)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx348">`, preview text "BAA". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Running Lamb Headbutt".

### JavaScript — `FX[348]` from `site/fx.js`

```js
348(s,x,card){const w=el('div','rsh'),far=el('div','rsh-far'),gd=el('div','rsh-gd'),lay=el('div','rsh-cl'),sh=el('i','rsh-sh'),
  sp=el('div','rsh-sp','<img src="/img/sheep-run1.webp" alt="" draggable="false"><img src="/img/sheep-run2.webp" alt="" draggable="false">'),
  cr=el('a','rsh-cr');cr.href='https://kittenjam.com/';cr.target='_blank';cr.rel='noopener';cr.textContent=TL('這隻羊來自 KittenJam 羊年商品 ↗','This lamb is from KittenJam ↗');
  cr.addEventListener('pointerdown',e=>e.stopPropagation());w.append(far,gd,lay,sh,sp,cr);s.append(w);
  // 單位都是 cqw（舞台寬的百分比）：V 捲動速度、HX 小羊頭的位置、GAP 字與字的間距、UP 起跳到最高點的時間
  const V=20,HX=33,GAP=30,UP=.3,cs=chars(x).filter(c=>c.trim());let off=0,last=0,next=0,k=0,air=false;const live=[];
  const spawn=X=>{const e=el('span','rsh-ch');e.textContent=cs[k++%cs.length];lay.append(e);const o={e,X,hit:false};live.push(o);return o};
  const stars=o=>{const u=w.clientWidth/100;for(let i=0;i<6;i++){const st=el('i','rsh-st');st.style.left=o.X+'cqw';lay.append(st);const a=-Math.PI*(.1+.8*i/5);
    gsap.fromTo(st,{xPercent:-50,yPercent:-50,x:0,y:0,scale:0},{x:Math.cos(a)*10*u,y:Math.sin(a)*10*u,scale:1,rotation:140,duration:.55,ease:'power2.out',onComplete:()=>gsap.to(st,{autoAlpha:0,duration:.25,onComplete:()=>st.remove()})})}};
  const hit=o=>{if(!o||o.hit)return;o.hit=true;stars(o);gsap.to(o.e,{yPercent:-260,rotation:gsap.utils.random(-40,40),scale:1.35,duration:.6,ease:'power2.out'});gsap.to(o.e,{autoAlpha:0,duration:.3,delay:.35})};
  // 起跳：腳離地時固定成伸展那格、影子變小；最高點時頂到正上方的字
  const jump=()=>{if(air)return;air=true;sp.classList.add('rsh-air');
    gsap.timeline({onComplete:()=>{air=false;sp.classList.remove('rsh-air')}})
      .to(sp,{scaleY:.9,scaleX:1.06,duration:.08,ease:'power1.out'})
      .to(sp,{y:()=>-.075*w.clientWidth,scaleY:1.04,scaleX:.97,duration:UP,ease:'power2.out'},'>')
      .to(sh,{scale:.6,opacity:.35,duration:UP,ease:'power2.out'},'<')
      .call(()=>hit(live.find(o=>!o.hit&&Math.abs(o.X-HX)<6)))
      .to(sp,{y:0,scaleY:1,scaleX:1,duration:.3,ease:'power2.in'})
      .to(sh,{scale:1,opacity:1,duration:.3,ease:'power2.in'},'<')
      .to(sp,{scaleY:.93,scaleX:1.04,duration:.07,yoyo:true,repeat:1})};
  w.addEventListener('pointerdown',jump);
  ticks.set(card,t=>{const dt=last?Math.min(.05,t-last):0;last=t;off+=V*dt;
    gd.style.backgroundPositionX=-off+'cqw';far.style.backgroundPositionX=-off*.3+'cqw';
    if(cs.length&&off>=next){spawn(106);next=off+GAP}
    for(let i=live.length-1;i>=0;i--){const o=live[i];o.X-=V*dt;o.e.style.left=o.X+'cqw';
      // 字飄到「小羊起跳後剛好在最高點碰到」的位置就起跳
      if(!o.hit&&!air&&o.X-HX<=V*(UP+.08)&&o.X>HX)jump();
      if(o.X<-12){o.e.remove();live.splice(i,1)}}})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx348` rules from `site/fx.css`

_No dedicated `.fx348` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #348
