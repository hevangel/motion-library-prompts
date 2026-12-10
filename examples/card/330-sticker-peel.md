# 330 · 撕貼紙 — Sticker Peel

游標靠近時貼紙最近的角跟著翻起、露出背面，點一下整張撕掉再啪地貼上新的

- 元件 Component: 卡片・群組 (`card`)
- 時機 Timing: 懸停・點擊、循環待機
- 技術 Tech: GSAP
- 情境 Uses: 強調重點、介面互動
- 風格／關鍵字 Style: 貼紙 撕開 翻角 捲角 背膠 撕下 貼上 Sticker Peel Corner Curl Fold Flap Clip Path 互動 懸停 點擊
- 標籤 Tag: clip-path
- 範例文字 Example text: 「HELLO!」（預覽底色：cream）
- 收錄日期 Added: 2026-10-31
- 參考來源 Source: [Framer Marketplace](https://www.framer.com/marketplace/components/)

**AI 提示詞（網站複製格式）:**

```text
「撕貼紙（Sticker Peel）」動態效果：一張有粗邊框的圓角貼紙，平常一個角微微翹起呼吸般起伏；游標移到貼紙上時，離游標最近的角會跟著游標翻起來，翻起的部分露出背膠面，摺線處有陰影與高光，翻起的部分在貼紙上投下影子；游標離開後角慢慢貼回去。點一下時整張貼紙從那個角撕下並往對角飛走，接著一張新樣式的貼紙從放大、透明的狀態「啪」地貼上並帶回彈與隨機小角度。（JS 幾何：摺線 = 角與游標連線的垂直平分線，用 clip-path polygon 切出剩下的貼紙，把被摺起的部分對摺線鏡射後畫成背面；GSAP 負責撕下與貼上的動畫）
配色：請依照網站既有的主題色與風格自行搭配，不要另外指定顏色。
```

## 範例實作 Example implementation

Preview stage: `<div class="stage cream fx330">`, preview text 「HELLO!」. Run it live by opening `site/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching 「撕貼紙」。

### JavaScript — `FX[330]` from `site/fx.js`

```js
330(s,x,card){const wrap=el('div','sk-w'),sh=el('div','sk-sh'),fr=el('div','sk-f'),txt=el('span','sk-t'),fw=el('div','sk-fw'),fl=el('div','sk-fl'),fd=el('div','sk-fd');
  txt.textContent=x;fr.append(txt);sh.append(fr);fl.append(fd);fw.append(fl);wrap.append(sh,fw);s.append(wrap);
  const st={ok:false,x:0,y:0,cx:0,cy:0,tx:0,ty:0,busy:false,hover:false,rot:-4,v:0,lx:0,ly:0};let W=0,H=0;
  const corners=()=>[[0,0],[W,0],[W,H],[0,H]];
  const setCorner=(px,py)=>{let b=null,bd=1e9;corners().forEach(([a,c])=>{const d=Math.hypot(a-px,c-py);if(d<bd){bd=d;b=[a,c]}});if(b[0]!==st.cx||b[1]!==st.cy){st.cx=b[0];st.cy=b[1];st.x=st.cx;st.y=st.cy}};
  const clip=(poly,M,n,keep)=>{const out=[],side=p=>((p[0]-M[0])*n[0]+(p[1]-M[1])*n[1])*keep;for(let i=0;i<poly.length;i++){const A=poly[i],B=poly[(i+1)%poly.length],sa=side(A),sb=side(B);
    if(sa<=0)out.push(A);if((sa<0)!==(sb<0)&&sa!==sb){const k=sa/(sa-sb);out.push([A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k])}}return out};
  const poly=(pts,ox,oy)=>pts.length<3?'polygon(0 0,0 0,0 0)':`polygon(${pts.map(p=>`${(p[0]+ox).toFixed(1)}px ${(p[1]+oy).toFixed(1)}px`).join(',')})`;
  const render=()=>{W=wrap.offsetWidth;H=wrap.offsetHeight;if(!W)return;const dx=st.cx-st.x,dy=st.cy-st.y,d=Math.hypot(dx,dy);
    if(d<.6){fr.style.clipPath='none';fw.style.visibility='hidden';return}fw.style.visibility='visible';
    const n=[dx/d,dy/d],M=[(st.cx+st.x)/2,(st.cy+st.y)/2],R=corners();
    fr.style.clipPath=poly(clip(R,M,n,1),0,0);
    const flap=clip(R,M,n,-1).map(p=>{const k=2*((p[0]-M[0])*n[0]+(p[1]-M[1])*n[1]);return[p[0]-k*n[0],p[1]-k*n[1]]});
    fl.style.clipPath=poly(flap,W,H);
    fd.style.left=(M[0]+W-2*W)+'px';fd.style.top=(M[1]+H)+'px';fd.style.width=4*W+'px';fd.style.height=Math.max(8,d/2)+'px';fd.style.transform=`rotate(${Math.atan2(n[0],-n[1])*180/Math.PI}deg)`};
  const local=e=>{const r=wrap.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,a=-st.rot*Math.PI/180,dx=e.clientX-cx,dy=e.clientY-cy;
    return[dx*Math.cos(a)-dy*Math.sin(a)+W/2,dx*Math.sin(a)+dy*Math.cos(a)+H/2]};
  const peelOff=()=>{if(st.busy)return;st.busy=true;const ox=W-st.cx,oy=H-st.cy;
    gsap.to(st,{x:st.cx+(ox-st.cx)*2.3,y:st.cy+(oy-st.cy)*2.3,duration:.6,ease:'power2.in',onUpdate:render,onComplete:()=>{
      st.v=(st.v+1)%3;wrap.className='sk-w v'+st.v;st.x=st.cx;st.y=st.cy;render();st.rot=rnd(-8,8);
      gsap.fromTo(wrap,{scale:1.4,opacity:0,rotation:st.rot+rnd(-14,14)},{scale:1,opacity:1,rotation:st.rot,duration:.5,ease:'back.out(2.4)',onComplete:()=>{st.busy=false}})}})};
  gsap.set(wrap,{rotation:st.rot});
  const mv=e=>{st.hover=true;if(st.busy)return;const[lx,ly]=local(e);st.lx=lx;st.ly=ly;const pad=Math.min(W,H)*.25;
    if(lx<-pad||ly<-pad||lx>W+pad||ly>H+pad){st.tx=st.cx;st.ty=st.cy;return}
    if(Math.hypot(st.x-st.cx,st.y-st.cy)<2)setCorner(lx,ly);st.tx=st.cx+(lx-st.cx)*.62;st.ty=st.cy+(ly-st.cy)*.62};
  const lv=()=>{st.hover=false;st.tx=st.cx;st.ty=st.cy};const dn=e=>{const[lx,ly]=local(e);if(lx>-10&&ly>-10&&lx<W+10&&ly<H+10){if(Math.hypot(st.x-st.cx,st.y-st.cy)<2)setCorner(lx,ly);peelOff()}};
  s.addEventListener('pointermove',mv);s.addEventListener('pointerleave',lv);s.addEventListener('pointerdown',dn);
  card._kill.push(()=>{s.removeEventListener('pointermove',mv);s.removeEventListener('pointerleave',lv);s.removeEventListener('pointerdown',dn)});
  let next=performance.now()/1000+6;
  ticks.set(card,t=>{W=wrap.offsetWidth;H=wrap.offsetHeight;if(!W)return;if(!st.ok){st.ok=true;st.cx=W;st.cy=H;st.x=W;st.y=H;st.tx=W;st.ty=H}
    if(!st.busy){if(!st.hover){const k=.07+.05*Math.sin(t*1.6);st.tx=st.cx+(W/2-st.cx)*k;st.ty=st.cy+(H/2-st.cy)*k;if(t>next){next=t+7;peelOff()}}else next=t+7;
      st.x+=(st.tx-st.x)*.2;st.y+=(st.ty-st.y)*.2}render()})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx330` rules from `site/fx.css`

```css
.fx330{touch-action:none;cursor:pointer}
.fx330 .sk-w{position:relative;width:40cqw;height:25cqw}
.fx330 .sk-sh{position:absolute;inset:0;filter:drop-shadow(0 .6cqw .8cqw rgba(0,0,0,.35))}
.fx330 .sk-f{position:absolute;inset:0;display:grid;place-items:center;border-radius:3cqw;border:1cqw solid #fff;background:var(--a);color:#111;overflow:hidden}
.fx330 .sk-f::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.45) 48%,transparent 60%);pointer-events:none}
.fx330 .v1 .sk-f{background:#15161a;color:var(--a)}
.fx330 .v2 .sk-f{background:#f4f1e8;color:#111;border-style:dashed;border-color:#111}
.fx330 .sk-t{font-weight:900;font-size:6.2cqw;letter-spacing:.02em;white-space:nowrap;transform:rotate(-4deg)}
.fx330 .sk-fw{position:absolute;inset:0;pointer-events:none;filter:drop-shadow(-.3cqw .9cqw .9cqw rgba(0,0,0,.4))}
.fx330 .sk-fl{position:absolute;left:-100%;top:-100%;width:300%;height:300%;background:linear-gradient(160deg,#fdfcf8,#e4dfd3)}
.fx330 .sk-fd{position:absolute;transform-origin:50% 0;background:linear-gradient(to bottom,rgba(0,0,0,.22),rgba(0,0,0,0) 35%,rgba(255,255,255,.6) 75%,rgba(255,255,255,0))}
```

Source: https://kittenjam-motion-library.vercel.app/ — item #330
