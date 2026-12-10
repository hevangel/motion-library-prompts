# 329 · Lanyard Badge — 掛繩識別證

A badge on a lanyard swings down; grab and fling it, and fast flings flip it to the back

- Component: Card & group (`card`)
- Timing: Enter, Drag & gesture
- Tech: Canvas
- Uses: Headline & hero, UI interaction
- Style / keywords: 掛繩 識別證 名牌 工作證 通行證 擺盪 繩子 物理 拖曳 甩動 翻面 Lanyard Badge ID Card Pass Rope Swing Physics Drag Verlet Canvas
- Tag: Canvas Verlet
- Example text: "HANNAH" (stage background: dark)
- Added: 2026-10-31
- Source: [Framer Marketplace](https://www.framer.com/marketplace/components/)

**AI prompt (site copy format):**

```text
"Lanyard Badge" motion effect: An ID badge on a lanyard is flung in from the top of the screen, swings like a pendulum and slowly comes to rest in the middle. The front has an avatar, a name, “VISITOR PASS” and a barcode, with a metal clip and hole at the top. Visitors can grab the badge and drag or fling it sideways; the cord pulls taut and slackens and the badge swings with it; the faster the horizontal fling, the more the badge spins around its vertical axis, showing its back (a big “PASS”) past halfway. When idle it gets a gentle nudge now and then. (Canvas 2D + Verlet: the cord is a chain of particles that only resist stretching, fixed at the top; the badge's swing angle comes from its top and bottom particles; the flip angle is a spring driven by horizontal speed, scaleX = cos(angle))
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx329">`, preview text "HANNAH". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Lanyard Badge".

### JavaScript — `FX[329]` from `site/fx.js`

```js
329(s,x,card){cfx(s,card,{init:(c,W,H,m)=>{const a=accRGB(s),bw=Math.min(W*.2,H*.36),bh=bw*1.42,N=9,len=H*.36,seg=len/N,P=[];
    for(let k=0;k<=N;k++)P.push({x:W*.5+k*seg*.95,y:-4-k*1.5,ox:0,oy:0});P.forEach(p=>{p.ox=p.x;p.oy=p.y});
    const T=P[N],Bt={x:T.x+bh,y:T.y,ox:T.x+bh,oy:T.y};
    const o={a,bw,bh,P,Bt,seg,N,grab:null,gox:0,goy:0,tw:0,tv:0,next:5};
    m.click=(mx,my)=>{const ang=Math.atan2(Bt.x-T.x,Bt.y-T.y),dx=mx-T.x,dy=my-T.y,lx=dx*Math.cos(ang)-dy*Math.sin(ang),ly=dx*Math.sin(ang)+dy*Math.cos(ang);
      if(Math.abs(lx)<bw*.6&&ly>-bw*.15&&ly<bh*1.05){const p=ly<bh*.5?T:Bt;o.grab=p;o.gox=p.x-mx;o.goy=p.y-my}};
    return o},
  frame:(c,W,H,t,dt,m,o)=>{const{P,Bt,bw,bh,N}=o,T=P[N],g=H*2.6,SUB=3,hs=dt/SUB,pts=[...P.slice(1),Bt];if(!m.down)o.grab=null;
    if(!m.in&&!o.grab&&t>o.next){Bt.ox=Bt.x-rnd(-1,1)*W*.012;o.next=t+rnd(4,6)}
    let hv=0;
    for(let u=0;u<SUB;u++){pts.forEach(p=>{const vx=(p.x-p.ox)*.993,vy=(p.y-p.oy)*.993;p.ox=p.x;p.oy=p.y;p.x+=vx;p.y+=vy+g*hs*hs});hv+=Bt.x-Bt.ox;
      P[0].x=W*.5;P[0].y=-4;
      for(let it=0;it<10;it++){const link=(p,q,l,pin)=>{const dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||1;if(d<l&&!pin)return;const f=(d-l)/d;if(pin){q.x-=dx*f;q.y-=dy*f}else{p.x+=dx*f*.5;p.y+=dy*f*.5;q.x-=dx*f*.5;q.y-=dy*f*.5}};
        link(P[0],P[1],o.seg,true);for(let k=1;k<N;k++)link(P[k],P[k+1],o.seg,false);
        const dx=Bt.x-T.x,dy=Bt.y-T.y,d=Math.hypot(dx,dy)||1,f=(d-bh)/d*.5;T.x+=dx*f;T.y+=dy*f;Bt.x-=dx*f;Bt.y-=dy*f;
        pts.forEach(p=>{if(p.x<8)p.x=8;if(p.x>W-8)p.x=W-8;if(p.y>H-8)p.y=H-8});
        if(o.grab){o.grab.x=m.x+o.gox;o.grab.y=m.y+o.goy}}}
    o.tv+=hv*.0011-o.tw*.012;o.tv*=.95;o.tw+=o.tv;
    c.clearRect(0,0,W,H);c.lineCap='round';c.lineJoin='round';
    const strap=(lw,col)=>{c.beginPath();c.moveTo(P[0].x,P[0].y);for(let k=1;k<=N;k++)c.lineTo(P[k].x,P[k].y);c.lineWidth=lw;c.strokeStyle=col;c.stroke()};
    strap(bw*.15,`rgb(${o.a})`);c.setLineDash([2,4]);strap(1,'rgba(0,0,0,.35)');c.setLineDash([]);
    const ang=Math.atan2(Bt.x-T.x,Bt.y-T.y),sx=Math.cos(o.tw),front=sx>=0;
    c.save();c.translate(T.x,T.y);c.rotate(-ang);
    c.fillStyle='#b9bcc4';c.fillRect(-bw*.09,-bw*.06,bw*.18,bw*.2);
    c.scale(Math.max(.04,Math.abs(sx)),1);const rr=(x0,y0,w,h,r)=>{c.beginPath();c.moveTo(x0+r,y0);c.arcTo(x0+w,y0,x0+w,y0+h,r);c.arcTo(x0+w,y0+h,x0,y0+h,r);c.arcTo(x0,y0+h,x0,y0,r);c.arcTo(x0,y0,x0+w,y0,r);c.closePath()};
    c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=18;c.shadowOffsetY=8;rr(-bw/2,bw*.1,bw,bh,bw*.08);c.fillStyle=front?'#f4f1e8':`rgb(${o.a})`;c.fill();c.shadowColor='transparent';
    c.fillStyle='rgba(0,0,0,.55)';rr(-bw*.13,bw*.17,bw*.26,bw*.06,bw*.03);c.fill();
    c.textAlign='center';c.textBaseline='middle';
    if(front){c.fillStyle=`rgb(${o.a})`;c.beginPath();c.arc(0,bw*.62,bw*.24,0,7);c.fill();c.fillStyle='rgba(0,0,0,.55)';c.beginPath();c.arc(0,bw*.57,bw*.09,0,7);c.fill();
      c.beginPath();c.ellipse(0,bw*.79,bw*.15,bw*.08,0,Math.PI,0);c.fill();
      const fs=Math.min(bw*.17,bw*1.5/Math.max(1,chars(x).length));c.fillStyle='#111';c.font=`900 ${fs}px "Noto Sans TC",system-ui,sans-serif`;c.fillText(x,0,bw*1.03);
      c.font=`700 ${bw*.065}px system-ui,sans-serif`;c.fillStyle='rgba(0,0,0,.5)';c.fillText('VISITOR PASS',0,bw*1.17);
      for(let k=0;k<22;k++){const xx=-bw*.32+k*bw*.03;c.fillStyle='#111';c.fillRect(xx,bw*1.28,(k*7%3+1)*bw*.007,bw*.12)}}
    else{c.fillStyle='rgba(0,0,0,.75)';c.font=`900 ${bw*.24}px system-ui,sans-serif`;c.fillText('PASS',0,bw*.8);c.font=`700 ${bw*.07}px system-ui,sans-serif`;c.fillText('ALL ACCESS',0,bw*1.02)}
    c.restore()}})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx329` rules from `site/fx.css`

```css
.fx328 .cvx,.fx329 .cvx{cursor:grab;touch-action:none}
.fx328 .cvx:active,.fx329 .cvx:active{cursor:grabbing}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #329
