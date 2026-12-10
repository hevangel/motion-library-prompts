# 331 · 揉紙攤開 — Crumpled Paper Reveal

一團揉皺的紙球旋轉著攤開成平整的海報，留下淡淡摺痕，再揉回去循環

- 元件 Component: 圖片・媒體 (`media`)
- 時機 Timing: 進場、循環待機
- 技術 Tech: Canvas
- 情境 Uses: 標題・Hero、轉場切換
- 風格／關鍵字 Style: 揉紙 紙團 皺紙 攤開 展開 摺痕 海報 圖片揭示 Crumpled Paper Unfold Reveal Crease Wrinkle Mesh Texture Mapping Canvas 3D
- 標籤 Tag: Canvas mesh
- 範例文字 Example text: 「MEMORY」（預覽底色：dark）
- 收錄日期 Added: 2026-10-31
- 參考來源 Source: [Framer Marketplace](https://www.framer.com/marketplace/components/)

**AI 提示詞（網站複製格式）:**

```text
「揉紙攤開（Crumpled Paper Reveal）」動態效果：一張圖片（或海報）一開始被揉成一團紙球，紙球邊旋轉邊從中心往外攤開，最後帶一點回彈變成平整的紙張，但表面仍留下淡淡的摺痕光影；停一下後又從邊緣開始揉回紙球，循環播放；點一下重新播放。紙球狀態能看到紙的背面與明暗起伏，底下的影子跟著從小團變成整張紙的大小。（Canvas 2D：圖片切成三角網格，每格用仿射變換 setTransform + clip 貼圖；每個頂點有揉皺位置、深度 z 與攤平位置，依進度內插並加旋轉；三角形依平均深度排序，依法線與光源方向疊加明暗，背面朝上時畫紙背色）
配色：請依照網站既有的主題色與風格自行搭配，不要另外指定顏色。
```

## 範例實作 Example implementation

Preview stage: `<div class="stage dark fx331">`, preview text 「MEMORY」. Run it live by opening `site/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching 「揉紙攤開」。

### JavaScript — `FX[331]` from `site/fx.js`

```js
331(s,x,card){cfx(s,card,{init:(c,W,H,m)=>{const a=accRGB(s),dpr=Math.min(2,devicePixelRatio||1),pw=Math.min(W*.54,H*.74*1.33),ph=pw*.75,cx=W/2,cy=H/2,x0=cx-pw/2,y0=cy-ph/2,Rb=Math.min(pw,ph)*.3;
    const img=document.createElement('canvas');img.width=Math.round(pw*dpr);img.height=Math.round(ph*dpr);const g=img.getContext('2d');g.scale(dpr,dpr);
    g.fillStyle='#f4f1e8';g.fillRect(0,0,pw,ph);const m0=pw*.06,iw=pw-m0*2,ih=ph*.66;const sk=g.createLinearGradient(0,m0,0,m0+ih);sk.addColorStop(0,`rgb(${a})`);sk.addColorStop(1,`rgba(${a},.35)`);g.fillStyle=sk;g.fillRect(m0,m0,iw,ih);
    g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(m0+iw*.7,m0+ih*.38,ih*.16,0,7);g.fill();
    g.fillStyle='rgba(0,0,0,.55)';g.beginPath();g.moveTo(m0,m0+ih);g.lineTo(m0+iw*.28,m0+ih*.45);g.lineTo(m0+iw*.5,m0+ih*.75);g.lineTo(m0+iw*.66,m0+ih*.55);g.lineTo(m0+iw,m0+ih);g.fill();
    g.fillStyle='#111';g.textBaseline='middle';const fs=Math.min(ph*.12,iw*1.6/Math.max(1,chars(x).length));g.font=`900 ${fs}px "Noto Sans TC",system-ui,sans-serif`;g.fillText(x,m0,m0+ih+(ph-m0-ih)/2-fs*.1);
    g.font=`700 ${ph*.045}px system-ui,sans-serif`;g.fillStyle='rgba(0,0,0,.45)';g.textAlign='right';g.fillText('No. 331',pw-m0,m0+ih+(ph-m0-ih)/2);
    const NX=12,NY=9,V=[],Tr=[];
    for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){const u=i/NX,v=j/NY,ed=(i%NX&&j%NY)?1:0,fx=x0+u*pw+ed*rnd(-1,1)*pw*.008,fy=y0+v*ph+ed*rnd(-1,1)*ph*.008,dn=Math.hypot(u-.5,v-.5)/.7071;
      V.push({fx,fy,u:u*img.width,v:v*img.height,dn,kx:cx+(u-.5)*pw*.3+rnd(-1,1)*Rb*.55,ky:cy+(v-.5)*ph*.3+rnd(-1,1)*Rb*.55,kz:rnd(-1,1)*Rb*.8+(1-dn)*Rb*.5,wz:rnd(-1,1)*pw*.006,x:0,y:0,z:0})}
    for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const p=j*(NX+1)+i,q=p+1,r=p+NX+1,t=r+1;Tr.push([p,q,r],[q,t,r])}
    const o={img,V,Tr,cx,cy,pw,ph,Rb,t0:null};m.click=()=>{o.t0=null};return o},
  frame:(c,W,H,t,dt,m,o)=>{if(o.t0===null)o.t0=t;const CR=.7,UN=1.8,FL=2.8,RE=1.1,tt=(t-o.t0)%(CR+UN+FL+RE);let e;
    if(tt<CR)e=0;else if(tt<CR+UN){const k=(tt-CR)/UN,s1=1.4;e=1+(s1+1)*Math.pow(k-1,3)+s1*Math.pow(k-1,2)}else if(tt<CR+UN+FL)e=1;else{const k=(tt-CR-UN-FL)/RE;e=1-k*k*k}
    const{V,Tr,cx,cy,img}=o;
    V.forEach(p=>{const ev=Math.min(1,Math.max(0,e*1.35-p.dn*.35)),ov=e>1?e:ev,rot=(1-ev)*1.1,dx=p.kx-cx,dy=p.ky-cy,kx=cx+dx*Math.cos(rot)-dy*Math.sin(rot),ky=cy+dx*Math.sin(rot)+dy*Math.cos(rot);
      p.z=p.kz+(p.wz-p.kz)*ev;const f=1/(1-p.z/(W*1.4));p.x=cx+((kx+(p.fx-kx)*ov)-cx)*f;p.y=cy+((ky+(p.fy-ky)*ov)-cy)*f});
    c.clearRect(0,0,W,H);const sw=o.Rb*2.2+(o.pw-o.Rb*2.2)*Math.min(1,e),shh=o.Rb*2+(o.ph-o.Rb*2)*Math.min(1,e);
    c.save();c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=30;c.shadowOffsetY=12;c.fillStyle='rgb(21,22,26)';c.beginPath();c.ellipse(cx,cy,sw*.48,shh*.48,0,0,7);c.fill();c.restore();
    const L=[-.4,-.6,.7],ll=Math.hypot(...L);
    Tr.map(tr=>[tr,(V[tr[0]].z+V[tr[1]].z+V[tr[2]].z)/3]).sort((A,B)=>A[1]-B[1]).forEach(([tr])=>{const[A,B,C]=tr.map(i=>V[i]);
      const ux=B.x-A.x,uy=B.y-A.y,uz=B.z-A.z,vx=C.x-A.x,vy=C.y-A.y,vz=C.z-A.z,area=ux*vy-uy*vx;let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=area;const nl=Math.hypot(nx,ny,nz)||1;if(nz<0){nx=-nx;ny=-ny;nz=-nz}
      const dot=(nx*L[0]+ny*L[1]+nz*L[2])/nl/ll,mx=(A.x+B.x+C.x)/3,my=(A.y+B.y+C.y)/3,ex=p=>{const dx=p.x-mx,dy=p.y-my,l=Math.hypot(dx,dy)||1;return[p.x+dx/l*.7,p.y+dy/l*.7]};
      const path=(g)=>{c.beginPath();[A,B,C].forEach((p,i)=>{const[qx,qy]=g?ex(p):[p.x,p.y];i?c.lineTo(qx,qy):c.moveTo(qx,qy)});c.closePath()};
      if(area>0){c.save();path(1);c.clip();const den=A.u*(B.v-C.v)+B.u*(C.v-A.v)+C.u*(A.v-B.v);
        if(den){c.transform((A.x*(B.v-C.v)+B.x*(C.v-A.v)+C.x*(A.v-B.v))/den,(A.y*(B.v-C.v)+B.y*(C.v-A.v)+C.y*(A.v-B.v))/den,(A.x*(C.u-B.u)+B.x*(A.u-C.u)+C.x*(B.u-A.u))/den,(A.y*(C.u-B.u)+B.y*(A.u-C.u)+C.y*(B.u-A.u))/den,
          (A.x*(B.u*C.v-C.u*B.v)+B.x*(C.u*A.v-A.u*C.v)+C.x*(A.u*B.v-B.u*A.v))/den,(A.y*(B.u*C.v-C.u*B.v)+B.y*(C.u*A.v-A.u*C.v)+C.y*(A.u*B.v-B.u*A.v))/den);c.drawImage(img,0,0)}c.restore()}
      else{path(1);c.fillStyle='#e6e0d2';c.fill()}
      const df=dot-L[2]/ll;path();c.fillStyle=df<0?`rgba(0,0,0,${Math.min(.6,-df*(e<1?1.3:.7))})`:`rgba(255,255,255,${Math.min(.35,df*(e<1?1.3:.7))})`;c.fill()})}})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx331` rules from `site/fx.css`

_No dedicated `.fx331` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/ — item #331
