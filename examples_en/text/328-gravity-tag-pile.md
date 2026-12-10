# 328 · Gravity Tag Pile — 重力標籤堆

Pill tags drop from above and pile up; grab and toss them, or tap empty space to blast them away

- Component: Text (`text`)
- Timing: Enter, Drag & gesture
- Tech: Canvas
- Uses: Headline & hero, UI interaction
- Style / keywords: 重力 物理 標籤 掉落 堆疊 碰撞 拖曳 甩動 技能 Gravity Physics Tag Pill Pile Drop Stack Drag Throw Verlet Canvas 互動
- Tag: Canvas Verlet
- Example text: "Branding, Illustration, UI/UX, Motion, Characters, Design System, Flutter, Frontend" (stage background: dark)
- Added: 2026-10-31
- Source: [Framer Marketplace](https://www.framer.com/marketplace/components/)

**AI prompt (site copy format):**

```text
"Gravity Tag Pile" motion effect: A set of pill-shaped tags (skills or services) drop one after another from the top of the screen, accelerating under gravity, colliding and piling up naturally at the bottom with rotation; tags alternate between solid, outlined and inverted styles. Visitors can grab any tag with a mouse or finger and drag or toss it; on release it flies off at the toss speed and falls again; tapping empty space blasts nearby tags outward and upward from that point. When idle, a tag gently bounces up on its own every few seconds. (Canvas 2D + Verlet physics: each tag is a row of round particles kept straight and at length with distance constraints, particles push apart with circle collisions, the floor adds friction; custom text separated by commas becomes the tags)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx328">`, preview text "Branding, Illustration, UI/UX, Motion, Characters, Design System, Flutter, Frontend". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Gravity Tag Pile".

### JavaScript — `FX[328]` from `site/fx.js`

```js
328(s,x,card){const ws=x.split(/[、,，|]+/).map(w=>w.trim()).filter(Boolean);
  const tags=(ws.length>1?ws:TL('品牌設計、插畫、UI/UX、動態設計、IP 角色、Design System、Flutter、前端','Branding, Illustration, UI/UX, Motion, Characters, Design System, Flutter, Frontend').split('、')).slice(0,14);
  cfx(s,card,{init:(c,W,H,m)=>{const a=accRGB(s),fs=Math.max(10,W*.03),h=fs*2.15,r=h/2;c.font=`700 ${fs}px "Noto Sans TC",system-ui,sans-serif`;
    const B=tags.map((w,i)=>{const L=Math.min(W*.6,Math.max(h*1.7,c.measureText(w).width+fs*1.9)),n=Math.max(2,Math.ceil((L-h)/(r*.85))+1),ang=rnd(-.5,.5);
      const cx=rnd(L/2+4,W-L/2-4),cy=-h-i*h*.9,P=[];
      for(let k=0;k<n;k++){const off=-(L-h)/2+(L-h)*k/(n-1),px=cx+Math.cos(ang)*off,py=cy+Math.sin(ang)*off;P.push({x:px,y:py,ox:px+rnd(-1.5,1.5),oy:py-rnd(0,2)})}
      return{w,L,n,P,seg:(L-h)/(n-1),st:i%3}});
    const o={B,a,fs,h,r,grab:null,next:5};
    m.click=(mx,my)=>{let best=null,bd=r*1.4;B.forEach(b=>b.P.forEach(p=>{const d=Math.hypot(p.x-mx,p.y-my);if(d<bd){bd=d;best=p}}));
      if(best){o.grab=best;return}
      B.forEach(b=>b.P.forEach(p=>{const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy)||1,k=Math.max(0,1-d/(W*.35));p.ox-=dx/d*k*W*.03;p.oy-=(dy/d*.5+.8)*k*W*.03}))};
    return o},
  frame:(c,W,H,t,dt,m,o)=>{const{B,r,h}=o,g=H*2.4,SUB=2,hs=dt/SUB,all=[];B.forEach((b,i)=>b.P.forEach(p=>{p.b=i;all.push(p)}));
    if(!m.down)o.grab=null;
    if(!m.in&&t>o.next){const b=B[Math.floor(Math.random()*B.length)];b.P.forEach((p,k)=>{p.oy=p.y+H*.02;p.ox=p.x+(k-(b.n-1)/2)*.6});o.next=t+rnd(4,6)}
    for(let u=0;u<SUB;u++){
      all.forEach(p=>{const vx=(p.x-p.ox)*.996,vy=(p.y-p.oy)*.996;p.ox=p.x;p.oy=p.y;p.x+=vx;p.y+=vy+g*hs*hs});
      for(let it=0;it<4;it++){
        B.forEach(b=>{const P=b.P,link=(p,q,len,st)=>{const dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||1,f=(d-len)/d*.5*st;p.x+=dx*f;p.y+=dy*f;q.x-=dx*f;q.y-=dy*f};
          for(let k=0;k<b.n-1;k++)link(P[k],P[k+1],b.seg,1);for(let k=0;k<b.n-2;k++)link(P[k],P[k+2],b.seg*2,1);link(P[0],P[b.n-1],b.L-h,1)});
        for(let i=0;i<all.length;i++){const p=all[i];for(let j=i+1;j<all.length;j++){const q=all[j];if(p.b===q.b)continue;const dx=q.x-p.x,dy=q.y-p.y,d2=dx*dx+dy*dy;
          if(d2<4*r*r&&d2>1e-6){const d=Math.sqrt(d2),f=(2*r-d)/d*.5;p.x-=dx*f;p.y-=dy*f;q.x+=dx*f;q.y+=dy*f}}}
        all.forEach(p=>{if(p.x<r){p.x=r}if(p.x>W-r){p.x=W-r}if(p.y>H-r){p.y=H-r;p.ox=p.x-(p.x-p.ox)*.85}});
        if(o.grab){o.grab.x=m.x;o.grab.y=m.y}}}
    c.clearRect(0,0,W,H);c.textAlign='center';c.textBaseline='middle';c.font=`700 ${o.fs}px "Noto Sans TC",system-ui,sans-serif`;
    B.forEach(b=>{const p0=b.P[0],p1=b.P[b.n-1],cx=(p0.x+p1.x)/2,cy=(p0.y+p1.y)/2;let an=Math.atan2(p1.y-p0.y,p1.x-p0.x);if(an>Math.PI/2)an-=Math.PI;if(an<-Math.PI/2)an+=Math.PI;c.save();c.translate(cx,cy);c.rotate(an);
      c.beginPath();c.moveTo(-b.L/2+r,-r);c.arc(b.L/2-r,0,r,-Math.PI/2,Math.PI/2);c.arc(-b.L/2+r,0,r,Math.PI/2,Math.PI*1.5);c.closePath();
      if(b.st===0){c.fillStyle=`rgb(${o.a})`;c.fill();c.fillStyle='#111'}else if(b.st===1){c.fillStyle='rgb(21,22,26)';c.fill();c.lineWidth=1.5;c.strokeStyle='rgba(255,255,255,.85)';c.stroke();c.fillStyle='#fff'}else{c.fillStyle='#f4f1e8';c.fill();c.fillStyle='#111'}
      c.fillText(b.w,0,1);c.restore()})}})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx328` rules from `site/fx.css`

```css
.fx328 .cvx,.fx329 .cvx{cursor:grab;touch-action:none}
.fx328 .cvx:active,.fx329 .cvx:active{cursor:grabbing}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #328
