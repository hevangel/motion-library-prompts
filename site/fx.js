// ===== 各效果的動畫程式：FX[id](stage, 預覽文字, card) =====

const rnd=(a,b)=>a+Math.random()*(b-a);
const chars=s=>[...s];
function T(text,size){const t=document.createElement('div');t.className='t';t.style.fontSize=(size||Math.min(17,74/chars(text).length))+'cqw';t.textContent=text;return t}
function split(text,size){const t=T(text,size);t.textContent='';chars(text).forEach((ch,i)=>{const s=document.createElement('span');s.className='c';s.textContent=ch;s.style.setProperty('--i',i);t.appendChild(s)});return t}
function el(tag,cls,html){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
function ringOf(text,r,size,dir){const g=el('div','ring2 '+dir);const cs=chars(text);cs.forEach((ch,i)=>{const s=el('span');s.textContent=ch;s.style.fontSize=size+'cqw';s.style.transform=`rotate(${i*360/cs.length}deg) translate(-50%,-${r}cqw)`;g.appendChild(s)});return g}

const ticks=new Map();
(function loop(ts){ticks.forEach(f=>f(ts/1000));requestAnimationFrame(loop)})(0);

const FX={
1(s,x){s.append(el('div','flash'));s.insertAdjacentHTML('beforeend','<svg viewBox="0 0 160 90" preserveAspectRatio="none"><polyline points="95,0 82,30 92,32 74,60 84,62 70,90" fill="none" stroke="#fff" stroke-width="1.6"/></svg>');s.append(T(x))},
2(s,x){const w=el('div','w');const a=T(x);a.classList.add('top');const b=T(x);b.classList.add('bot');w.append(a,b,el('div','laser'));s.append(w)},
3(s,x){s.append(split(x))},
4(s,x){const t=split(x);t.querySelectorAll('.c').forEach(c=>{c.style.setProperty('--dx',rnd(-40,40)+'cqw');c.style.setProperty('--dy',rnd(-30,30)+'cqw');c.style.setProperty('--r',rnd(-200,200)+'deg')});s.append(t)},
5(s,x){const w=el('div');w.style.position='relative';const t=split(x,18);w.append(t);for(let i=0;i<46;i++){const p=el('i','p');p.style.left=rnd(5,95)+'%';p.style.top=rnd(10,90)+'%';p.style.setProperty('--dx',rnd(5,40)+'cqw');p.style.setProperty('--dy',rnd(-25,5)+'cqw');p.style.animationDelay=(parseFloat(p.style.left)/100*.5)+'s';w.append(p)}s.append(w)},
6(s,x){s.append(el('div','ring'),el('div','ring b'),T(x,18))},
7(s,x){const k=el('div','k');for(let i=0;i<12;i++){const sp=el('span');sp.innerHTML=`<span class="in">${x}</span>`;sp.style.transform=`rotate(${i*30}deg) translateY(-50%)`;k.append(sp)}s.append(k)},
8(s,x,card){const seq=['3','2','1','GO!'];let i=0;const show=()=>{s.querySelector('.n')?.remove();const n=el('div','n'+(seq[i]==='GO!'?' go':''),seq[i]);s.append(n);i=(i+1)%seq.length};show();card._timers.push(setInterval(show,750))},
9(s,x){s.append(split(x))},
10(s,x){s.append(split(x))},
11(s,x){s.classList.add('fx11');const pool=chars(x);for(let i=0;i<13;i++){const c=el('div','col'+(Math.random()<.25?' a':''));let str='';for(let j=0;j<12;j++)str+=pool[Math.floor(Math.random()*pool.length)];c.textContent=str;c.style.left=(i*7.8+1)+'%';const d=rnd(2.8,5.5);c.style.animationDuration=d+'s';c.style.animationDelay=-rnd(0,d)+'s';s.append(c)}},
12(s,x,card){const w=el('div','w');const b=T(x);b.classList.add('base');const o=T(x);o.classList.add('ov');const l=el('div','lens');w.append(b,o,l);s.append(w);
  ticks.set(card,t=>{const W=w.offsetWidth,H=w.offsetHeight;if(!W)return;const px=W*(.5+.42*Math.sin(t*1.1));const r=H*.62;o.style.transformOrigin=`${px}px 50%`;o.style.transform='scale(1.55)';o.style.clipPath=`circle(${r}px at ${px}px 50%)`;l.style.left=px+'px';l.style.width=l.style.height=(r*2*1.55)+'px'})},
13(s,x,card){const t=T(x);s.append(t);const tgt=chars(x),pool=TL('甲乙丙丁戊己庚辛壬癸#$%&@01XZ密碼解讀完成','ABCDEFGHJKLMNPQRSTUVWXYZ#$%&@01');let f=0;
  card._timers.push(setInterval(()=>{f++;const cyc=f%(tgt.length*7+40);t.innerHTML=tgt.map((c,i)=>cyc>8+i*7?`<span class="r">${c}</span>`:pool[Math.floor(Math.random()*pool.length)]).join('')},55))},
14(s,x){s.append(split(x),el('div','floor'))},
15(s,x){s.append(T(x))},
16(s,x){s.append(ringOf(x.repeat(Math.max(1,Math.round(28/chars(x).length))),18,4,'cw'),ringOf(x.repeat(Math.max(1,Math.round(18/chars(x).length))),11,3.4,'ccw'))},
17(s,x){const w=el('div','w');const a=T(x,18);const r=T(x,18);r.classList.add('ref');w.append(a,el('div','line'),r);s.append(w)},
18(s,x){s.append(split(x))},
19(s,x){const w=el('div','w');w.append(el('div','pole'),split(x));s.append(w)},
20(s,x){s.append(split(x))},
21(s,x){const t=split(x);const cs=t.querySelectorAll('.c');const mid=(cs.length-1)/2;cs.forEach((c,i)=>c.style.setProperty('--o',(i-mid)));s.append(t)},
22(s,x){const g=el('div','g');for(let r=0;r<4;r++)for(let c=0;c<8;c++){const sp=el('span');sp.textContent=chars(x)[0];sp.style.setProperty('--d',Math.hypot(c-3.5,(r-1.5)*1.6).toFixed(2));g.append(sp)}s.append(g)},
23(s,x){s.append(T(x))},
24(s,x){const w=el('div','w');const ch=chars(x)[0];for(let i=0;i<7;i++){const sp=el('span');sp.textContent=ch;sp.style.setProperty('--a2',(i-3)*24+'deg');sp.style.opacity=i===3?1:.45+Math.abs(3-i)*-.08+.25;if(i!==3)sp.style.color='var(--a)';sp.style.zIndex=i===3?2:1;w.append(sp)}s.append(w)},
25(s,x,card){const w=el('div','w');const t=split(x);const ball=el('div','ball');w.append(t,ball);s.append(w);const cs=[...t.querySelectorAll('.c')];const per=.38,n=cs.length,cyc=n*per+1.2;
  ticks.set(card,tt=>{const ph=tt%cyc;const k=ph/per;const idx=Math.min(n-1,Math.floor(k));const fr=Math.min(1,k-idx);const c=cs[idx];if(!c)return;const cx=c.offsetLeft+c.offsetWidth/2;ball.style.left=cx+'px';ball.style.transform=`translateY(${-Math.sin(Math.PI*fr)*w.offsetHeight*.35}px)`;cs.forEach((e,i)=>e.classList.toggle('on',ph<n*per+1?i<=idx&&(i<idx||fr>.5):false))})},
26(s,x){s.append(split(x))},
27(s,x){s.append(T(x));const px=el('div','px');for(let i=0;i<24*14;i++){const c=el('i',Math.random()<.12?'k':(Math.random()<.06?'h':''));c.style.setProperty('--d',(Math.random()*.9).toFixed(2)+'s');px.append(c)}s.append(px)},
28(s,x,card){s.append(ringOf(TL('春天・夏天・秋天・冬天・','SPRING・SUMMER・FALL・WINTER・'),'17','3.6','cw'));const c=el('div','center');s.append(c);const cs=chars(x);let i=0;const show=()=>{c.textContent=cs[i];c.classList.remove('flip');void c.offsetWidth;c.classList.add('flip');i=(i+1)%cs.length};show();card._timers.push(setInterval(show,1300))},
29(s,x){s.append(el('div','lines'));const w=el('div','w');for(let k=4;k>=1;k--){const g=T(x,20);g.classList.add('g');g.style.setProperty('--op',(.5/k).toFixed(2));g.style.animation=`dash 2.6s ${-0.035*k}s infinite cubic-bezier(.7,0,.3,1)`;w.append(g)}w.append(T(x,20));s.append(w)},
30(s,x){const g=el('div','g');for(let r=0;r<4;r++)for(let c=0;c<10;c++){const sp=el('span',(r+c)%2?'d':'l');sp.textContent=chars(x)[0];sp.style.setProperty('--d',c+r);g.append(sp)}s.append(g)},
31(s,x){const P='M160,90 C200,30 280,30 280,90 C280,150 200,150 160,90 C120,30 40,30 40,90 C40,150 120,150 160,90 Z';const cs=chars(x);
  s.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 320 180"><path d="${P}" fill="none" stroke="#111" stroke-opacity=".25" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/>${cs.map((c,i)=>`<text font-size="30" font-weight="900" text-anchor="middle" dy="10" fill="${i%2?'#111':'var(--a)'}">${c}<animateMotion dur="4.5s" repeatCount="indefinite" rotate="auto" begin="${-(cs.length-i)*0.22}s" path="${P}"/></text>`).join('')}</svg>`)},
32(s,x,card){const cs=chars(x),n=cs.length;const t=T(x);t.classList.add('w');t.style.width=(n*1.05)+'em';const sp=cs.map((c,i)=>{const e=el('span','c');e.textContent=c;t.append(e);return e});s.append(t);
  const place=o=>sp.forEach((e,i)=>{e.style.left=(o[i]*1.05)+'em';e.style.transform=o[i]===i?'none':`translateY(${(Math.random()-.5)*40}%) rotate(${(Math.random()-.5)*30}deg)`});
  const shuf=()=>{const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  let step=0;place(shuf());card._timers.push(setInterval(()=>{step=(step+1)%7;place(step<4?shuf():[...Array(n).keys()])},600))},
33(s,x){const sp=el('div','sp');const cs=chars(x);for(let i=0;i<46;i++){const e=el('span');e.textContent=cs[i%cs.length];const a=i*.48,r=2.5+i*.85;e.style.fontSize=(1.6+i*.09)+'cqw';e.style.transform=`rotate(${a}rad) translate(${r}cqw,0) rotate(90deg)`;e.style.color=i%3?'#fff':'var(--a)';e.style.animationDelay=(-i*.15)+'s';sp.append(e)}s.append(sp)},
34(s,x){s.append(split(x))},
35(s,x){s.append(split(x))},
36(s,x){const g=el('div','goo');g.append(split(x));s.append(g)},
37(s,x){const t=split(x);t.querySelectorAll('.c').forEach(c=>{c.style.setProperty('--dx',rnd(-35,35)+'cqw');c.style.setProperty('--dy',rnd(-22,22)+'cqw');c.style.setProperty('--r',rnd(-180,180)+'deg')});s.append(t)},
38(s,x){const F=['"Noto Sans TC";font-weight:900','"Noto Serif TC";font-weight:900','"DotGothic16"','"Huninn";font-weight:700','"LXGW WenKai TC"','"Rampart One"','"Reggae One"','"Cactus Classical Serif";font-weight:700'];const g=el('div','g');chars(x).slice(0,8).forEach((c,i)=>{const e=el('span');e.textContent=c;e.style.cssText+=`;font-family:${F[i%8]}`;e.style.setProperty('--i',i);g.append(e)});s.append(g)},
39(s,x){const t=split(x);t.querySelectorAll('.c').forEach(c=>{c.style.setProperty('--r0',rnd(-12,12)+'deg');c.style.setProperty('--r',rnd(-90,90)+'deg')});s.append(t)},
40(s,x){const t=split(x);t.querySelectorAll('.c').forEach(c=>c.style.setProperty('--dur',rnd(2.8,4.4).toFixed(2)+'s'));s.append(t)},
};

const words=x=>x.split(/\s+/).filter(Boolean);
function mqRow(text,size,dur,rev,extra){const m=el('div','mq'+(rev?' rev':''));const i=el('span','mqi');i.textContent=text.repeat(2);i.style.setProperty('--dur',dur+'s');m.style.fontSize=size+'cqw';if(extra)m.style.cssText+=';'+extra;m.append(i);return m}
const rep=(s,n)=>Array(n).fill(s).join('');
Object.assign(FX,{
41(s,x){const r=el('div','rays');for(let i=0;i<14;i++){const e=el('i');e.style.setProperty('--r',i*360/14+'deg');r.append(e)}s.append(r,T(x,Math.min(20,74/chars(x).length)))},
42(s,x){s.append(split(x))},
43(s,x){[[x,'-9deg','18%','24%','0s'],[TL('核准','OK'),'7deg','55%','46%','.55s']].forEach(([w,r,l,t,d])=>{const e=el('div','st');e.textContent=w;e.style.cssText+=`;left:${l};top:${t};--r:${r};--d:${d}`;s.append(e)})},
44(s,x){const w=el('div','w');for(let k=4;k>=1;k--){const g=T(x,18);g.classList.add('g');g.style.setProperty('--op',(.55/k).toFixed(2));g.style.setProperty('--d',(k*.05)+'s');w.append(g)}w.append(T(x,18));s.append(w)},
45(s,x){const w=el('div','w');const ws=words(x);const dirs=[['-60cqw','0','-20deg'],['60cqw','0','15deg'],['0','40cqw','0deg'],['0','-40cqw','8deg']];ws.forEach((t,i)=>{const d=el('div');d.textContent=t;d.style.setProperty('--i',i);d.style.fontSize=(i===ws.length-1?9:i===1?13:8)+'cqw';const [fx,fy,fr]=dirs[i%4];d.style.setProperty('--fx',fx);d.style.setProperty('--fy',fy);d.style.setProperty('--fr',fr);w.append(d)});s.append(w)},
46(s,x,card){const ws=words(x);let i=0;const show=()=>{const e=el('div','zt');e.textContent=ws[i%ws.length];if(i%2)e.style.color='var(--a)';s.append(e);setTimeout(()=>e.remove(),1500);i++};show();card._timers.push(setInterval(show,1150))},
47(s,x){const ws=words(x);let i=0;const e=el('div','sq');e.textContent=ws[0];e.addEventListener('animationiteration',()=>{i++;e.textContent=ws[i%ws.length];e.style.color=i%2?'var(--a)':'#fff'});s.append(e)},
48(s,x){s.append(mqRow(rep(x+'・',3),34,9,false,'font-weight:900;line-height:1;color:#fff'));const sm=mqRow(rep(x+'・',10),4,5,true);sm.className+=' small';s.append(sm)},
49(s,x){const c=el('div','cols');for(let i=0;i<6;i++){const e=el('div','col'+(i%2?' rev':''));const w=i%2?TL('疾走','DASH'):x;e.innerHTML=chars(rep(w+'　',8)).join('<br>');e.style.fontSize=(i%2?5:9)+'cqw';e.style.setProperty('--dur',(i%2?6:11)+'s');c.append(e)}s.append(c)},
50(s,x){const a=mqRow(rep(x+'・',8),7,9,false,'background:var(--a);color:#111');a.className+=' band';a.style.top='22%';a.style.transform='rotate(-9deg)';const b=mqRow(rep(x+'・',8),7,7,true,'background:#fff;color:#111');b.className+=' band';b.style.top='56%';b.style.transform='rotate(6deg)';s.append(a,b)},
51(s,x){const id='rb'+Math.random().toString(36).slice(2);const unit=x+'・';const L=chars(unit).length*18;const P='M-30,130 C40,40 110,40 160,95 S270,150 350,55';
  s.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 320 180"><path id="${id}" d="${P}" fill="none" stroke="#ffffff12" stroke-width="34"/><text font-size="18" font-weight="900" fill="#fff" dy="6"><textPath href="#${id}" startOffset="0">${rep(unit,9)}<animate attributeName="startOffset" from="${-L}" to="0" dur="2.4s" repeatCount="indefinite"/></textPath></text></svg>`)},
52(s,x){const r=el('div','rows');const ws=words(x);const F=['"Noto Sans TC"','"Huninn"','"Noto Serif TC"','"Reggae One"'];const sz=[6,9,5,8],du=[7,11,5,9];for(let i=0;i<4;i++){const w=ws[i%ws.length];r.append(mqRow(rep(w+'・',10),sz[i],du[i],i%2,`font-family:${F[i]}`))}s.append(r)},
53(s,x){[[9,'#0001',6,5],[6,'#0004',10,8],[3,'#111',16,13]].forEach(([n,c,d,f])=>{const l=el('div','lay');for(let i=0;i<n;i++){const e=el('div','col');e.innerHTML=chars(rep(x,6)).join('<br>');e.style.cssText+=`;color:${c};font-size:${f}cqw;--dur:${d+i%3}s`;if(i%2)e.style.animationDirection='reverse';l.append(e)}s.append(l)})},
54(s,x){const st='background:repeating-linear-gradient(90deg,#ffd400 0 100%);color:#111;border-block:.6cqw solid #111';const a=mqRow(rep(x+'・',8),6.5,8,false,st);a.className+=' band';a.style.top='36%';a.style.transform='rotate(-15deg)';const b=mqRow(rep(x+'・',8),6.5,6,true,st);b.className+=' band';b.style.top='38%';b.style.transform='rotate(13deg)';s.append(b,a)},
55(s,x){for(let i=0;i<7;i++){const l=el('div','tl');l.innerHTML=`<span>${x}</span>`;l.style.animationDelay=(-i*3.6/7)+'s';s.append(l)}},
56(s,x){const u=rep(x+'　',14);const rows=Array(28).fill(`<div style="white-space:nowrap;font-weight:900;font-size:6cqw;line-height:1.3">${u}</div>`).join('');
  const P=(tf,w,h,anim)=>`<div style="position:absolute;left:50%;top:50%;width:${w}cqw;height:${h}cqw;margin:${-h/2}cqw 0 0 ${-w/2}cqw;transform:${tf};overflow:hidden;background:var(--a);color:#111"><div style="animation:${anim}">${rows}${rows}</div></div>`;
  s.insertAdjacentHTML('beforeend',`<div style="position:absolute;inset:0;perspective:30cqw;transform-style:preserve-3d">
  ${P('translateY(13cqw) translateZ(-138cqw) rotateX(90deg)',52,300,'mqv 6s linear infinite reverse')}
  ${P('translateY(-13cqw) translateZ(-138cqw) rotateX(-90deg)',52,300,'mqv 6s linear infinite reverse')}
  ${P('translateX(-26cqw) translateZ(-138cqw) rotateY(90deg)',300,26,'mq 6s linear infinite')}
  ${P('translateX(26cqw) translateZ(-138cqw) rotateY(-90deg)',300,26,'mq 6s linear infinite reverse')}
  </div><div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,#111 0 4%,#1116 12%,transparent 30%)"></div>`)},
57(s,x){const w=el('div','w');chars(x).slice(0,3).forEach((c,k)=>{const cy=el('div','cy'+(k%2?' rev':''));for(let i=0;i<10;i++){const e=el('span');e.textContent=c;e.style.setProperty('--a2',i*36+'deg');cy.append(e)}w.append(cy)});s.append(w)},
58(s,x){for(let i=0;i<6;i++){const l=el('div','tl');l.append(ringOf(rep(x,Math.max(1,Math.round(16/chars(x).length))),9,2.4,i%2?'cw':'ccw'));l.querySelector('.ring2').style.position='static';l.style.animationDelay=(-i*4.2/6)+'s';s.append(l)}},
59(s,x,card){s.append(el('div','ell'));const o=el('div','ob');o.textContent=x;s.append(o);ticks.set(card,t=>{const W=s.offsetWidth;const a=t*1.3;const sc=.55+.45*(1+Math.sin(a))/2;o.style.transform=`translate(-50%,-50%) translate(${Math.cos(a)*W*.31}px,${Math.sin(a)*W*.08}px) scale(${sc})`;o.style.opacity=.45+.55*(1+Math.sin(a))/2;o.style.zIndex=Math.sin(a)>0?3:0})},
60(s,x){const c=el('div','cube');const cs=chars(x);for(let i=0;i<4;i++){const e=el('span');e.textContent=cs[i%cs.length];e.style.setProperty('--a2',-i*90+'deg');c.append(e)}s.append(c)},
61(s,x){const e=el('div','ex');for(let i=14;i>=1;i--){const l=T(x,20);l.classList.add('l');l.style.transform=`translateZ(${-i*.45}cqw)`;l.style.color=`hsl(15 60% ${12+i*.6}%)`;e.append(l)}const f=T(x,20);f.style.color='#fff';e.append(f);s.append(e)},
62(s,x,card){const tg=chars(x).slice(0,6);const w=el('div','w');const cells=tg.map(()=>{const c=el('div','fl');c.innerHTML='<span></span>';w.append(c);return c});s.append(w);const pool=[...TL('準時延誤出發抵達東西南北甲乙丙丁一二三四五ABC0123','ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789')];let f=0;
  card._timers.push(setInterval(()=>{f=(f+1)%70;cells.forEach((c,i)=>{const stop=12+i*7;if(f<stop){c.firstChild.textContent=pool[Math.floor(Math.random()*pool.length)];c.classList.remove('f');void c.offsetWidth;c.classList.add('f')}else c.firstChild.textContent=tg[i]})},85))},
63(s,x){const w=el('div','w');const a=chars(x).slice(0,4);const b=x===TL('夜未眠','AWAKE')?[...TL('月光下','MOON')]:[...a].reverse();a.forEach((c,i)=>{const d=el('div','cd');d.style.setProperty('--i',i);d.innerHTML=`<b>${c}</b><b>${b[i]}</b>`;w.append(d)});s.append(w)},
64(s,x,card){const sets=[words(x),[TL('說好的事','PROMISE'),TL('明天見','SEE YOU')]];const tw=el('div','tw');const l1=el('div'),l2=el('div');const cur=el('span','cur');tw.append(l1,l2);s.append(tw);let si=0,p=0,phase=0,hold=0;
  card._timers.push(setInterval(()=>{const set=sets[si%2];const full=set.join('\n');if(phase===0){p++;if(p>=chars(full).length){phase=1;hold=14}}else if(phase===1){if(--hold<=0)phase=2}else{p--;if(p<=0){phase=0;si++}}
    const sh=chars(full).slice(0,p).join('').split('\n');l1.textContent=sh[0]||'';l2.textContent=sh[1]||'';(sh.length>1?l2:l1).append(cur)},phase===2?60:140))},
65(s,x,card){const w=el('div','w');s.append(w);const tg=chars(x).slice(0,4);const pool=[...TL('大吉利福壽財中凶7★♥','WINLUCKJACKPOT7★♥')];const spin=()=>{w.innerHTML='';tg.forEach((t,i)=>{const r=el('div','reel');const st=el('div','strip');const n=18+i*6;for(let k=0;k<n;k++){const e=el('span');e.textContent=k===n-1?t:pool[Math.floor(Math.random()*pool.length)];st.append(e)}r.append(st);w.append(r);st.animate([{transform:'translateY(0)'},{transform:`translateY(calc(${-(n-1)} * 20cqw))`}],{duration:1400+i*500,easing:'cubic-bezier(.2,.75,.25,1.04)',fill:'forwards'})})};spin();card._timers.push(setInterval(spin,4200))},
66(s,x,card){const w=el('div','w');w.innerHTML=`<span class="lab">${x}</span>`;const reels=[];const N=5;for(let i=0;i<N;i++){if(i===2)w.insertAdjacentHTML('beforeend','<span class="cm">,</span>');const d=el('div','dg');const inner=el('div');inner.innerHTML=Array.from({length:10},(_,k)=>`<span>${k}</span>`).join('');d.append(inner);w.append(d);reels.push(inner)}w.insertAdjacentHTML('beforeend',TL('<span class="lab" style="margin:0 0 0 1cqw">人</span>','<span class="lab" style="margin:0 0 0 1cqw">users</span>'));s.append(w);let v=12400;
  const set=()=>{const str=String(v).padStart(N,'0');reels.forEach((r,i)=>r.style.transform=`translateY(${-+str[i]*11}cqw)`)};set();card._timers.push(setInterval(()=>{v+=Math.floor(rnd(3,40));if(v>99000)v=12400;set()},1100))},
67(s,x,card){const w=el('div','w');w.innerHTML=TL('<div class="lab">快訊</div>','<div class="lab">NEWS</div>');const box=el('div','box');w.append(box);s.append(w);const ws=words(x);let i=0;const show=()=>{box.querySelector('.hl:not(.out)')?.classList.add('out');const h=el('div','hl');h.textContent=ws[i++%ws.length];box.append(h);setTimeout(()=>{box.querySelectorAll('.out').forEach(o=>o.remove())},500)};show();card._timers.push(setInterval(show,1600))},
68(s,x,card){const cv=el('canvas');s.append(cv);const R=16;const off=document.createElement('canvas');const oc=off.getContext('2d');oc.font=`900 ${R-2}px "Noto Sans TC",sans-serif`;const tw=Math.ceil(oc.measureText(x).width)+R;off.width=tw;off.height=R;oc.font=`900 ${R-2}px "Noto Sans TC",sans-serif`;oc.fillStyle='#fff';oc.textBaseline='middle';oc.fillText(x,0,R/2+1);const px=oc.getImageData(0,0,tw,R).data;const on=(cx,cy)=>px[(cy*tw+((cx%tw)+tw)%tw)*4+3]>110;const ctx=cv.getContext('2d');
  ticks.set(card,t=>{const W=s.offsetWidth,H=s.offsetHeight;if(!W)return;const dpr=devicePixelRatio||1;if(cv.width!==W*dpr){cv.width=W*dpr;cv.height=H*dpr}const cell=cv.height/(R+6);const cols=Math.ceil(cv.width/cell);const sh=Math.floor(t*14);ctx.fillStyle='#161616';ctx.fillRect(0,0,cv.width,cv.height);for(let cy=0;cy<R;cy++)for(let cx=0;cx<cols;cx++){const o=on(cx+sh,cy);ctx.fillStyle=o?getComputedStyle(s).getPropertyValue('--a')||'#d9f53a':'#2a2a2a';if(o)ctx.fillStyle='#d9f53a';ctx.beginPath();ctx.arc(cx*cell+cell/2,(cy+3)*cell+cell/2,cell*.38,0,7);ctx.fill()}})},
69(s,x){const r=el('div','rows');for(let i=0;i<5;i++){const m=mqRow(rep(x+'・',6),11,10+i*2,i%2);m.className+=' row';m.style.setProperty('--i',i);r.append(m)}s.append(r)},
70(s,x,card){const w=el('div','w');const base=T(x,22);w.append(base);const sl=[];for(let i=0;i<6;i++){const e=T(x,22);e.classList.add('sl');e.style.clipPath=`inset(${i*100/6}% 0 ${100-(i+1)*100/6}% 0)`;w.append(e);sl.push(e)}s.append(w);
  card._timers.push(setInterval(()=>{const g=Math.random()<.32;base.style.opacity=g?0:1;sl.forEach(e=>{e.style.transform=g?`translateX(${rnd(-9,9)}cqw)`:'none';e.style.color=g&&Math.random()<.4?'#fff':'#111';e.style.textShadow=g?'.8cqw 0 #3cf,-.8cqw 0 #f24':'none';e.style.opacity=g?1:0})},110))},
71(s,x){s.append(T(x,22))},
72(s,x,card){const t=T(x);s.append(t);ticks.set(card,tt=>{const a=tt*.9;const fs=parseFloat(getComputedStyle(t).fontSize)||40;const st=fs/40;let sh=[];for(let k=1;k<=34;k++)sh.push(`${(Math.cos(a)*k*st).toFixed(1)}px ${(Math.sin(a)*k*st).toFixed(1)}px 0 ${k<3?'#f47fae':'#c4527f'}`);t.style.textShadow=sh.join(',')})},
73(s,x){s.append(T(x,chars(x).length<2?30:undefined))},
74(s,x){const p=el('div','panel');p.append(T(x,Math.min(9,64/chars(x).length)));s.append(p)},
75(s,x){const a=el('div','lay');a.append(T(x,24));const b=el('div','lay b');b.append(T(x,24));s.append(a,b)},
});

// ---------- GSAP ----------
let HAS_GS=!!window.gsap;
try{gsap.registerPlugin(SplitText,ScrambleTextPlugin,TextPlugin,CustomEase,CustomBounce,DrawSVGPlugin,MorphSVGPlugin,MotionPathPlugin,Flip,ScrollTrigger,Draggable,InertiaPlugin,Physics2DPlugin,Observer);CustomBounce.create('tmBounce',{strength:.55,squash:2.5,squashID:'tmBounce-squash'})}catch(e){HAS_GS=false}
const GC=['#ff7a2f','#ffd23f','#0ae448','#f2f2f0','#ff4d6d'];
const SH=['M50,10 C72,10 90,28 90,50 C90,72 72,90 50,90 C28,90 10,72 10,50 C10,28 28,10 50,10 Z','M50,8 L61,38 L93,38 L67,57 L77,89 L50,70 L23,89 L33,57 L7,38 L39,38 Z','M50,88 C20,68 6,50 6,32 C6,18 17,8 30,8 C40,8 47,14 50,22 C53,14 60,8 70,8 C83,8 94,18 94,32 C94,50 80,68 50,88 Z','M30,78 C14,78 6,66 10,55 C4,44 14,30 28,34 C30,20 46,14 56,22 C66,12 86,18 84,36 C96,40 96,60 86,66 C88,76 76,82 66,78 Z'];
function layer(s){const l=el('div','abs gl');s.append(l);return l}
// 沒有滑鼠時用示範游標自動跑；滑鼠移進來就改跟真實游標
function pointer(l,onMove,pts,showCur=true){const cur=el('div','vcur');if(showCur){cur.innerHTML='<svg viewBox="0 0 24 24"><path d="M3 2l17 9-7.5 2L9 20z" fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/></svg>';l.append(cur)}
  const p={x:.5,y:.5};let hover=false;const tl=gsap.timeline({repeat:-1,onUpdate:()=>{if(hover)return;const W=l.offsetWidth,H=l.offsetHeight;if(!W)return;gsap.set(cur,{x:p.x*W,y:p.y*H});onMove(p.x*W,p.y*H)}});
  (pts||[[.2,.3],[.45,.48],[.75,.3],[.55,.55],[.3,.75],[.5,.5]]).forEach(([x,y])=>tl.to(p,{x,y,duration:1.1,ease:'sine.inOut'}).to({},{duration:.3}));
  l.addEventListener('pointermove',e=>{const r=l.getBoundingClientRect();hover=true;cur.style.opacity=0;onMove(e.clientX-r.left,e.clientY-r.top)});
  l.addEventListener('pointerleave',()=>{hover=false;cur.style.opacity=''})}
// 捲動類示範：自動上下捲，使用者一碰就暫停
function autoScroll(sc,...more){const p={t:0};const tw=gsap.to(p,{t:1,duration:4.5,ease:'power1.inOut',repeat:-1,yoyo:true,repeatDelay:.8,onUpdate:()=>{sc.scrollTop=p.t*(sc.scrollHeight-sc.clientHeight)}});
  let dc;const hold=()=>{tw.pause();dc&&dc.kill()};[sc,...more].forEach(t=>{['wheel','touchstart','pointerdown'].forEach(e=>t.addEventListener(e,hold,{passive:true}));
  t.addEventListener('pointerleave',()=>{dc&&dc.kill();dc=gsap.delayedCall(1.5,()=>tw.resume())})})}
function scrollBox(s,len){const sc=el('div','scr nopad');const wrap=el('div','hwrap');const view=el('div','hview');wrap.append(view);sc.append(wrap);s.append(sc);return{sc,wrap,view}}
Object.assign(FX,{
76(s,x){const t=T(x);s.append(t);const sp=SplitText.create(t,{type:'chars',mask:'chars'});
  gsap.timeline({repeat:-1,repeatDelay:.5}).from(sp.chars,{yPercent:110,duration:.8,ease:'power4.out',stagger:.06}).to(sp.chars,{yPercent:-110,duration:.5,ease:'power3.in',stagger:.04},'+=1.3')},
77(s,x){const t=T(x);t.style.fontFamily='"DotGothic16",monospace';t.style.fontWeight=400;t.style.minHeight='1.15em';t.textContent='';s.append(t);const o={chars:TL('甲乙丙丁戊己庚辛#%&01XZ','ABCDEFGHJKMNPQRX#%&01'),speed:.5,newClass:'r'};
  gsap.timeline({repeat:-1,repeatDelay:.3}).to(t,{duration:1.8,scrambleText:{...o,text:x,revealDelay:.4}}).to(t,{duration:.8,scrambleText:{...o,text:' '}},'+=1.4')},
78(s,x){const ph=[x,TL('讓介面動起來','Bring UI to life'),TL('換一句再打','Type the next line')];const w=el('div','tw2');const t=el('span');w.append(t,el('span','cur2'));w.style.fontSize=Math.min(9,64/Math.max(...ph.map(v=>chars(v).length)))+'cqw';s.append(w);
  const tl=gsap.timeline({repeat:-1});ph.forEach(v=>{const n=chars(v).length,o={n};tl.to(t,{duration:n*.1,text:{value:v},ease:'none'}).to(o,{n:0,duration:n*.05,ease:'none',onUpdate:()=>t.textContent=chars(v).slice(0,Math.round(o.n)).join('')},'+=1.1').set(o,{n})})},
79(s,x){const t=T(x);s.append(t);const sp=SplitText.create(t,{type:'chars'});
  gsap.timeline({repeat:-1,repeatDelay:.3}).from(sp.chars,{yPercent:-420,rotation:'random(-50,50)',duration:1.3,ease:'elastic.out(1,0.35)',stagger:{each:.07,from:'random'}}).to(sp.chars,{yPercent:420,rotation:'random(-40,40)',opacity:0,duration:.6,ease:'power2.in',stagger:.04},'+=1')},
80(s,x){const t=T(x);s.append(t);const sp=SplitText.create(t,{type:'chars'});const o={transformOrigin:'50% 50% -30'};
  gsap.timeline({repeat:-1,repeatDelay:.3}).from(sp.chars,{...o,rotationX:-95,opacity:0,duration:.9,ease:'back.out(1.8)',stagger:.07}).to(sp.chars,{...o,rotationX:95,opacity:0,duration:.6,ease:'power2.in',stagger:.05},'+=1.2')},
81(s,x){const t=T(x);s.append(t);const sp=SplitText.create(t,{type:'chars'});const v={xPercent:'random(-400,400)',yPercent:'random(-300,300)',rotation:'random(-200,200)',scale:'random(0,2)',opacity:0};
  gsap.timeline({repeat:-1,repeatDelay:.2}).from(sp.chars,{...v,duration:1.3,ease:'expo.out',stagger:{each:.05,from:'random'}}).to(sp.chars,{...v,duration:.9,ease:'expo.in',stagger:{each:.03,from:'random'}},'+=1.1')},
82(s,x){const g=el('div','gg');const ch=chars(x)[0];for(let i=0;i<50;i++){const e=el('span');e.textContent=ch;g.append(e)}s.append(g);const c=g.children;
  gsap.timeline({repeat:-1}).to(c,{scale:.2,rotation:180,opacity:.3,duration:.7,ease:'power2.inOut',stagger:{grid:[5,10],from:'center',amount:1}}).to(c,{scale:1,rotation:360,opacity:1,duration:.7,ease:'power2.inOut',stagger:{grid:[5,10],from:'edges',amount:1}}).set(c,{rotation:0})},
83(s,x){const ws=words(x);const w=el('div','wm');const pre=el('span');pre.textContent=TL('我們做','We make');const box=el('span','box');w.append(pre,box);w.style.fontSize=Math.min(11,62/(3+Math.max(...ws.map(v=>chars(v).length))))+'cqw';s.append(w);
  const tl=gsap.timeline({repeat:-1});ws.forEach(v=>{const e=el('span','it');e.textContent=v;box.append(e);const sp=SplitText.create(e,{type:'chars',mask:'chars'});tl.fromTo(sp.chars,{yPercent:110},{yPercent:0,duration:.6,ease:'power3.out',stagger:.04}).to(sp.chars,{yPercent:-110,duration:.45,ease:'power3.in',stagger:.03},'+=1')})},
84(s,x){const w=el('div','ctr');w.innerHTML='<div class="lb"></div><div class="num">0</div><div class="bar"><i></i></div>';w.querySelector('.lb').textContent=x;s.append(w);const n=w.querySelector('.num'),b=w.querySelector('.bar i'),o={v:0};
  gsap.timeline({repeat:-1,repeatDelay:.3}).fromTo(w,{opacity:0},{opacity:1,duration:.3}).fromTo(o,{v:0},{v:128450,duration:2.4,ease:'power3.out',onUpdate:()=>n.textContent=Math.round(o.v).toLocaleString()},0).fromTo(b,{scaleX:0},{scaleX:1,duration:2.4,ease:'power3.out'},0).to(w,{opacity:0,duration:.4},'+=1.4')},
85(s,x){const l=layer(s);const t=T(x);l.append(t);const sp=SplitText.create(t,{type:'chars'});
  const qs=sp.chars.map(c=>({c,x:gsap.quickTo(c,'x',{duration:.5,ease:'power3.out'}),y:gsap.quickTo(c,'y',{duration:.5,ease:'power3.out'})}));
  pointer(l,(px,py)=>{const r=l.getBoundingClientRect();const R=r.width*.22;qs.forEach(q=>{const b=q.c.getBoundingClientRect();const cx=b.left+b.width/2-r.left-gsap.getProperty(q.c,'x'),cy=b.top+b.height/2-r.top-gsap.getProperty(q.c,'y');const dx=cx-px,dy=cy-py,d=Math.hypot(dx,dy)||1,f=Math.max(0,1-d/R);q.x(dx/d*f*R*.7);q.y(dy/d*f*R*.7);q.c.style.color=f>.15?'var(--a)':''})})},
86(s,x){const ws=words(x);const w=el('div','ln');w.style.fontSize=Math.min(10,62/Math.max(...ws.map(v=>chars(v).length)))+'cqw';const inn=ws.map((v,i)=>{const m=el('div','m');const e=el('div','i');e.textContent=v;if(i===ws.length-1)e.style.color='var(--a)';m.append(e);w.append(m);return e});const rule=el('div','rule');w.append(rule);s.append(w);
  gsap.timeline({repeat:-1,repeatDelay:.3}).from(inn,{yPercent:115,rotation:4,duration:.9,ease:'power4.out',stagger:.14}).fromTo(rule,{scaleX:0,transformOrigin:'0% 50%'},{scaleX:1,duration:.8,ease:'power3.inOut'},'-=.5').to(inn,{yPercent:-115,duration:.5,ease:'power3.in',stagger:.08},'+=1.4').to(rule,{scaleX:0,transformOrigin:'100% 50%',duration:.5,ease:'power3.in'},'<')},
87(s,x){const w=el('div','bn');const t=T(x);const sh=el('div','sh');w.append(t,sh);s.append(w);
  gsap.timeline({repeat:-1,repeatDelay:.3}).fromTo(w,{opacity:0},{opacity:1,duration:.2}).fromTo(t,{yPercent:-260},{yPercent:0,duration:1.8,ease:'tmBounce'},0).fromTo(t,{scaleX:1,scaleY:1},{scaleX:1.35,scaleY:.7,duration:1.8,ease:'tmBounce-squash',transformOrigin:'50% 100%'},0).fromTo(sh,{scaleX:.2,opacity:.1},{scaleX:1,opacity:.45,duration:1.8,ease:'tmBounce'},0).to(w,{opacity:0,duration:.3},'+=.8')},
88(s,x){const w=el('div','dr');w.append(T(x,Math.min(13,56/chars(x).length)));w.insertAdjacentHTML('beforeend','<svg viewBox="0 0 200 100" preserveAspectRatio="none"><path d="M150,20 C120,4 48,6 24,30 C2,54 30,88 100,90 C172,92 198,66 188,42 C180,22 142,10 104,12"/><path d="M34,104 C74,98 130,100 172,103"/></svg>');s.append(w);const ps=w.querySelectorAll('path');
  gsap.timeline({repeat:-1,repeatDelay:.4}).fromTo(ps,{drawSVG:'0%'},{drawSVG:'100%',duration:1,ease:'power2.inOut',stagger:.6}).to(ps,{drawSVG:'100% 100%',duration:.6,ease:'power2.in',stagger:.1},'+=1.3')},
89(s){s.insertAdjacentHTML('beforeend',`<svg class="mo" viewBox="0 0 100 100"><path d="${SH[0]}" fill="${GC[2]}"/></svg>`);const p=s.querySelector('.mo path');const tl=gsap.timeline({repeat:-1});
  [1,2,3,0].forEach(k=>tl.to(p,{morphSVG:SH[k],fill:[GC[1],GC[4],GC[3],GC[2]][k===0?3:k-1],duration:.9,ease:'expo.inOut'},'+=.6'));gsap.to(s.querySelector('.mo'),{rotation:360,duration:14,repeat:-1,ease:'none'})},
90(s){const id='mp'+Math.random().toString(36).slice(2);s.insertAdjacentHTML('beforeend',`<svg class="mpth" viewBox="0 0 320 180"><path id="${id}" d="M-30,130 C40,130 60,40 115,58 C160,74 130,132 100,112 C72,92 112,36 175,58 C235,80 255,135 350,95" fill="none" stroke="#111" stroke-opacity=".35" stroke-width="2" stroke-dasharray="4 7" stroke-linecap="round"/><g class="pl"><path d="M-11,-9 L13,0 L-11,9 L-6,0 Z" fill="#111"/></g></svg>`);
  gsap.to(s.querySelector('.pl'),{motionPath:{path:'#'+id,align:'#'+id,alignOrigin:[.5,.5],autoRotate:true},duration:4.2,repeat:-1,repeatDelay:.3,ease:'power1.inOut'})},
91(s,x,card){const g=el('div','fg');for(let i=0;i<8;i++){const e=el('div','ft');e.textContent=i+1;e.style.background=GC[i%4];g.append(e)}s.append(g);let k=0;
  card._timers.push(setInterval(()=>{const ts=[...g.children];const st=Flip.getState(ts);g.classList.toggle('alt',++k%2===1);gsap.utils.shuffle(ts).forEach(e=>g.append(e));Flip.from(st,{duration:.8,ease:'power3.inOut',stagger:.03})},1900))},
92(s,x){const sc=el('div','scr');const bar=el('div','pbar');const bi=el('i');bar.append(bi);sc.append(bar);s.append(sc);
  [x,TL('元素依序淡入','Elements fade in'),TL('進度條跟著捲動','The bar follows scroll'),TL('到底了 ✓','The end ✓')].forEach(v=>{const b=el('div','blk');b.textContent=v;sc.append(b);gsap.from(b,{opacity:0,x:-40,duration:.6,ease:'power3.out',scrollTrigger:{trigger:b,scroller:sc,start:'top 85%',toggleActions:'play none none reverse'}})});
  gsap.fromTo(bi,{scaleX:0},{scaleX:1,ease:'none',scrollTrigger:{scroller:sc,start:0,end:'max',scrub:true}});autoScroll(sc)},
93(s,x){const{sc,wrap,view}=scrollBox(s);const tr=el('div','htrack');words(x).forEach((v,i)=>{const p=el('div','hp');p.innerHTML=`<small>0${i+1}</small><b></b>`;p.querySelector('b').textContent=v;p.style.background=GC[i%4];tr.append(p)});view.append(tr);
  gsap.to(tr,{x:()=>-(tr.scrollWidth-view.clientWidth),ease:'none',scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:.5,invalidateOnRefresh:true}});autoScroll(sc)},
94(s,x){const{sc,wrap,view}=scrollBox(s);view.classList.add('pv');view.innerHTML=TL('<div class="l1">遠景</div><div class="l2"></div><div class="l3"></div>','<div class="l1">FAR</div><div class="l2"></div><div class="l3"></div>');view.querySelector('.l3').textContent=x;const l2=view.querySelector('.l2');
  [[12,20,9],[78,15,14],[60,62,6],[22,70,12],[88,72,8]].forEach(([l,t,z])=>{const i=el('i');i.style.cssText=`left:${l}%;top:${t}%;width:${z}cqw;height:${z}cqw;opacity:.85`;l2.append(i)});
  gsap.timeline({scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:.5}}).fromTo(view.querySelector('.l1'),{yPercent:15},{yPercent:-15,ease:'none'},0).fromTo(l2,{yPercent:45},{yPercent:-45,ease:'none'},0).fromTo(view.querySelector('.l3'),{yPercent:260},{yPercent:-260,ease:'none'},0);autoScroll(sc)},
95(s,x){const l=layer(s);const b=el('button','mbtn');const sp=el('span');sp.textContent=x;b.append(sp);l.append(b);const q=(e,k)=>gsap.quickTo(e,k,{duration:.7,ease:'elastic.out(1,.4)'});const bx=q(b,'x'),by=q(b,'y'),tx=q(sp,'x'),ty=q(sp,'y');
  pointer(l,(px,py)=>{const W=l.offsetWidth,H=l.offsetHeight,dx=px-W/2,dy=py-H/2,on=Math.hypot(dx,dy)<W*.26;bx(on?dx*.4:0);by(on?dy*.4:0);tx(on?dx*.2:0);ty(on?dy*.2:0);b.classList.toggle('on',on)},[[.15,.25],[.42,.45],[.56,.56],[.5,.5],[.85,.3],[.62,.62],[.2,.8]])},
96(s,x){const l=layer(s);l.append(T(x,Math.min(14,60/chars(x).length)));const big=el('div','fbig');const ds=[...Array(5)].map((_,i)=>{const d=el('div','fdot');d.style.opacity=1-i*.17;l.append(d);return d});l.append(big);gsap.set([big,...ds],{xPercent:-50,yPercent:-50});
  const qs=[big,...ds].map((d,i)=>[gsap.quickTo(d,'x',{duration:i?.12+i*.1:.5,ease:'power3'}),gsap.quickTo(d,'y',{duration:i?.12+i*.1:.5,ease:'power3'})]);
  pointer(l,(px,py)=>qs.forEach(([a,b])=>{a(px);b(py)}),null,false)},
97(s,x,card){const l=layer(s);const cs=[x,'✦','●'].map((v,i)=>{const c=el('div','dcard');c.textContent=v;c.style.left=[10,40,66][i]+'%';c.style.top=[22,52,18][i]+'%';l.append(c);return c});let idle=true,it;
  const ds=Draggable.create(cs,{bounds:l,inertia:true,edgeResistance:.7,zIndexBoost:true,onPress(){idle=false;clearTimeout(it);gsap.killTweensOf(this.target)},onRelease(){it=setTimeout(()=>idle=true,4000)}});card._kill.push(()=>ds.forEach(d=>d.kill()));
  card._timers.push(setInterval(()=>{if(!idle)return;const c=gsap.utils.random(cs);const W=l.offsetWidth,H=l.offsetHeight;gsap.to(c,{x:gsap.utils.random(-W*.15,W*.15),y:gsap.utils.random(-H*.15,H*.15),rotation:gsap.utils.random(-14,14),duration:1,ease:'power3.out'})},1600))},
98(s,x){const w=el('div','deal');const cs=chars(x);const cds=[...Array(5)].map((_,i)=>{const c=el('div','dc');c.textContent=cs[i%cs.length];w.append(c);return c});s.append(w);
  gsap.timeline({repeat:-1,repeatDelay:.2}).fromTo(cds,{xPercent:0,yPercent:170,rotation:0},{xPercent:i=>(i-2)*115,yPercent:0,rotation:i=>(i-2)*6,duration:.7,ease:'back.out(1.4)',stagger:.1}).to(cds,{xPercent:0,yPercent:170,rotation:0,duration:.5,ease:'power3.in',stagger:{each:.06,from:'end'}},'+=1.3')},
99(s,x,card){const t=T(x,Math.min(16,64/chars(x).length));s.append(t);const R=gsap.utils.random;const burst=()=>{const W=s.offsetWidth,H=s.offsetHeight;if(!W)return;gsap.fromTo(t,{scale:.6},{scale:1,duration:.8,ease:'elastic.out(1,.4)'});
  for(let i=0;i<36;i++){const p=el('i','cf');p.style.background=GC[i%5];s.append(p);gsap.set(p,{x:W/2,y:H*.62,rotation:R(0,360)});gsap.to(p,{physics2D:{velocity:R(H*.9,H*1.8),angle:R(215,325),gravity:H*1.9},rotation:'+='+R(-540,540),duration:2,ease:'none',onComplete:()=>p.remove()});gsap.to(p,{opacity:0,duration:.5,delay:1.5})}};
  burst();card._timers.push(setInterval(burst,2300))},
100(s,x,card){const l=layer(s);l.classList.add('vm');const U=rep(x+' ✦ ',6);const inns=[0,1].map(()=>{const r=el('div','vr');const i=el('div','vi');i.textContent=U+U;r.append(i);l.append(r);return i});
  const tws=inns.map((e,i)=>gsap.fromTo(e,{xPercent:i?-50:0},{xPercent:i?0:-50,duration:16,ease:'none',repeat:-1}));let st,busy=0;
  const boost=v=>{v=gsap.utils.clamp(-8,8,v);tws.forEach(tw=>gsap.to(tw,{timeScale:Math.max(1,Math.abs(v)),duration:.25,overwrite:true}));gsap.to(inns,{skewX:-v*2,duration:.25,overwrite:true});clearTimeout(st);
    st=setTimeout(()=>{tws.forEach(tw=>gsap.to(tw,{timeScale:1,duration:1.4,overwrite:true}));gsap.to(inns,{skewX:0,duration:1.2,ease:'elastic.out(1,.5)',overwrite:true})},180)};
  const ob=Observer.create({target:l,type:'wheel,touch,pointer',onChangeY:self=>{busy=Date.now();boost(self.velocityY/150)}});card._kill.push(()=>ob.kill());
  card._timers.push(setInterval(()=>{if(Date.now()-busy>3000)boost(gsap.utils.random([7,-6,8]))},3200))},
101(s,x){const sc=el('div','scr nopad');const nav=el('nav','dnav');const fill=el('i');const track=el('div','dtrack');track.append(fill);nav.append(track);s.append(sc,nav);
  const dots=[];words(x).slice(0,6).forEach((n,i)=>{const sec=el('section','dsec');sec.innerHTML=`<small>0${i+1}</small><b></b>`;sec.querySelector('b').textContent=n;sc.append(sec);
    const d=el('button','dd');d.setAttribute('aria-label',n);const lab=el('span');lab.textContent=n;d.append(lab);nav.append(d);dots.push(d);
    d.onclick=()=>gsap.to(sc,{scrollTop:sec.offsetTop,duration:.8,ease:'power3.inOut',overwrite:true});
    ScrollTrigger.create({trigger:sec,scroller:sc,start:'top center',end:'bottom center',onToggle:t=>{if(t.isActive)dots.forEach((o,k)=>o.classList.toggle('on',k===i))}})});
  gsap.fromTo(fill,{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{scroller:sc,start:0,end:'max',scrub:true}});autoScroll(sc,nav)},
102(s,x,card){const b=el('button','rbtn');b.setAttribute('aria-label',x);const lab=el('span','rl');b.style.fontSize=Math.min(5,40/chars(x).length)+'cqw';
  chars(x).forEach((ch,i)=>{const c=el('span','rc');c.style.setProperty('--i',i);c.textContent=c.dataset.t=ch===' '?'\u00a0':ch;lab.append(c)});
  const ar=el('i','ra');ar.textContent='→';b.append(lab,ar);s.append(b);
  // 沒人操作時自動示範 hover；滑鼠移上去就交給真正的 :hover
  let real=false;b.addEventListener('pointerenter',()=>{real=true;b.classList.remove('hv')});b.addEventListener('pointerleave',()=>real=false);
  card._timers.push(setInterval(()=>{if(!real)b.classList.toggle('hv')},1500))},
103(s,x,card){const b=el('button','fbtn');b.setAttribute('aria-label',x);b.style.fontSize=Math.min(5,40/chars(x).length)+'cqw';const f=el('span','fl');const t=el('span','ft2');t.textContent=x;b.append(f,t);
  const cur=el('div','vcur');cur.style.transition='transform .35s ease,opacity .2s';cur.innerHTML='<svg viewBox="0 0 24 24"><path d="M3 2l17 9-7.5 2L9 20z" fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/></svg>';s.append(b,cur);
  // 把圓心設在進入（或離開）的位置，半徑取到最遠的角，保證能蓋滿整顆按鈕
  const at=(px,py,on)=>{const W=b.offsetWidth,H=b.offsetHeight,r=Math.hypot(Math.max(px,W-px),Math.max(py,H-py));b.style.setProperty('--x',px+'px');b.style.setProperty('--y',py+'px');b.style.setProperty('--r',r*2+'px');b.classList.toggle('on',on)};
  const rel=e=>{const r=b.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};let real=false,on=false;
  b.addEventListener('pointerenter',e=>{real=true;cur.style.opacity=0;at(...rel(e),true)});b.addEventListener('pointerleave',e=>{at(...rel(e),false);real=false;on=false;cur.style.opacity=''});
  // 示範：游標從按鈕隨機一邊進來、再從另一邊出去
  const edge=()=>{const W=b.offsetWidth,H=b.offsetHeight,k=Math.floor(Math.random()*4),r=Math.random();return[[0,r*H],[W,r*H],[r*W,0],[r*W,H]][k]};
  card._timers.push(setInterval(()=>{if(real)return;const[px,py]=edge();on=!on;cur.style.transform=`translate(${b.offsetLeft+px}px,${b.offsetTop+py}px)`;setTimeout(()=>{if(!real)at(px,py,on)},350)},1400))},
104(s,x){const g=el('div','cg');const ws=words(x);for(let i=0;i<6;i++){const c=el('div','cgc');c.innerHTML='<i class="th"></i><b></b><span class="ln"></span><span class="ln s"></span>';c.querySelector('b').textContent=ws[i%ws.length];c.querySelector('.th').style.background=GC[i%5];g.append(c)}s.append(g);
  const cs=g.children,inner=g.querySelectorAll('.th,b,.ln'),grid={grid:[2,3]};
  gsap.timeline({repeat:-1,repeatDelay:.4})
    .fromTo(cs,{y:30,opacity:0,scale:.94,filter:'blur(6px)'},{y:0,opacity:1,scale:1,filter:'blur(0px)',duration:.7,ease:'power3.out',stagger:{...grid,from:'start',amount:.6}})
    .fromTo(inner,{y:8,opacity:0},{y:0,opacity:1,duration:.4,ease:'power2.out',stagger:.02},'-=.65')
    .to(cs,{y:-16,opacity:0,duration:.4,ease:'power2.in',stagger:{...grid,from:'end',amount:.3}},'+=1.6')},
105(s,x){const l=layer(s);l.style.perspective='700px';const id='tg'+Math.random().toString(36).slice(2);const f=el('div','tilt');
  f.innerHTML=`<svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb36b"/><stop offset="1" stop-color="#ff6b8b"/></linearGradient></defs><rect x="-20" y="-20" width="200" height="160" fill="url(#${id})"/><g class="l1"><circle cx="108" cy="42" r="15" fill="#fff3d6"/></g><g class="l2"><path d="M-30,92 L28,48 L60,72 L96,36 L140,80 L190,56 L190,140 L-30,140Z" fill="#8a3f6e"/></g><g class="l3"><path d="M-30,110 L18,82 L54,102 L92,78 L132,104 L190,84 L190,140 L-30,140Z" fill="#3b1f45"/></g></svg><div class="glare"></div><div class="cap"><small>PHOTO</small><b></b></div>`;
  f.querySelector('.cap b').textContent=x;l.append(f);
  const q=(e,k,d=.5)=>gsap.quickTo(e,k,{duration:d,ease:'power3.out'});const rx=q(f,'rotationX'),ry=q(f,'rotationY'),sc=q(f,'scale');
  const ls=[...f.querySelectorAll('.l1,.l2,.l3')].map((g,i)=>[q(g,'x',.6),q(g,'y',.6),[4,8,13][i]]);
  pointer(l,(px,py)=>{const nx=(px-f.offsetLeft)/f.offsetWidth,ny=(py-f.offsetTop)/f.offsetHeight,inside=nx>=0&&nx<=1&&ny>=0&&ny<=1;f.classList.toggle('on',inside);
    const dx=inside?nx-.5:0,dy=inside?ny-.5:0;rx(-dy*18);ry(dx*22);sc(inside?1.05:1);ls.forEach(([a,b,k])=>{a(-dx*k);b(-dy*k*.6)});f.style.setProperty('--gx',nx*100+'%');f.style.setProperty('--gy',ny*100+'%')},
    [[.5,.5],[.36,.34],[.64,.38],[.6,.66],[.38,.64],[.08,.2],[.92,.85]])},
106(s,x){const a=el('div','aur');for(let i=0;i<4;i++)a.append(el('i'));s.append(a,T(x,Math.min(14,60/chars(x).length)))},
107(s,x,card){const l=el('div','abs gl sgrid');l.append(el('div','spot'),T(x,Math.min(12,56/chars(x).length)));s.append(l);vpointer(l,card,(px,py)=>{l.style.setProperty('--mx',px+'px');l.style.setProperty('--my',py+'px')})},
108(s,x,card){const cv=el('canvas','pnet');s.append(cv,T(x,Math.min(13,56/chars(x).length)));const ctx=cv.getContext('2d');const col=getComputedStyle(s).getPropertyValue('--a').trim()||'#3dd9b8';let P=[],m={x:-1e4,y:-1e4};
  cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();m={x:(e.clientX-r.left)*devicePixelRatio,y:(e.clientY-r.top)*devicePixelRatio}});cv.addEventListener('pointerleave',()=>m={x:-1e4,y:-1e4});
  ticks.set(card,()=>{const dpr=devicePixelRatio||1,W=s.offsetWidth*dpr,H=s.offsetHeight*dpr;if(!W)return;
    if(cv.width!==W){cv.width=W;cv.height=H;P=[...Array(46)].map(()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.6*dpr,vy:(Math.random()-.5)*.6*dpr}))}
    const D=W*.16;ctx.clearRect(0,0,W,H);ctx.fillStyle=ctx.strokeStyle=col;
    P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;const dm=Math.hypot(p.x-m.x,p.y-m.y);if(dm<D*1.4){p.x+=(m.x-p.x)*.012;p.y+=(m.y-p.y)*.012}});
    for(let i=0;i<P.length;i++){for(let j=i+1;j<P.length;j++){const d=Math.hypot(P[i].x-P[j].x,P[i].y-P[j].y);if(d<D){ctx.globalAlpha=(1-d/D)*.6;ctx.lineWidth=dpr;ctx.beginPath();ctx.moveTo(P[i].x,P[i].y);ctx.lineTo(P[j].x,P[j].y);ctx.stroke()}}
      const dm=Math.hypot(P[i].x-m.x,P[i].y-m.y);if(dm<D*1.4){ctx.globalAlpha=(1-dm/(D*1.4))*.9;ctx.beginPath();ctx.moveTo(P[i].x,P[i].y);ctx.lineTo(m.x,m.y);ctx.stroke()}
      ctx.globalAlpha=.9;ctx.beginPath();ctx.arc(P[i].x,P[i].y,1.8*dpr,0,7);ctx.fill()}ctx.globalAlpha=1})},
109(s,x){const b=el('button','shb');b.textContent=x;b.style.fontSize=Math.min(5,40/chars(x).length)+'cqw';s.append(b)},
110(s,x){const b=el('button','rgb');const sp=el('span');sp.textContent=x;b.append(sp);b.style.fontSize=Math.min(5,40/chars(x).length)+'cqw';s.append(b)},
111(s,x,card){const b=el('button','like');b.innerHTML='<span class="hw"><i class="ring"></i>'+[...Array(8)].map((_,i)=>`<i class="p" style="--r:${i*45}deg"></i>`).join('')+'<svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg></span><span class="lt"></span><span class="ct">128</span>';
  b.querySelector('.lt').textContent=x;s.append(b);const ct=b.querySelector('.ct');let real=false;
  const tog=()=>{const on=!b.classList.contains('on');b.classList.remove('on');void b.offsetWidth;b.classList.toggle('on',on);ct.textContent=on?129:128};
  b.onclick=tog;b.addEventListener('pointerenter',()=>real=true);b.addEventListener('pointerleave',()=>real=false);card._timers.push(setInterval(()=>{if(!real)tog()},1600))},
112(s,x,card){const w=el('div','lift');const ws=words(x);const cs=[0,1,2].map(i=>{const c=el('div','lc');c.innerHTML='<div class="im"><i></i></div><b></b><span></span>';c.querySelector('b').textContent=ws[i%ws.length];c.querySelector('.im i').style.background=`linear-gradient(135deg,${GC[i]},${GC[(i+1)%5]})`;w.append(c);return c});s.append(w);
  let k=0,real=false;w.addEventListener('pointerenter',()=>{real=true;cs.forEach(c=>c.classList.remove('hv'))});w.addEventListener('pointerleave',()=>real=false);
  card._timers.push(setInterval(()=>{if(real)return;cs.forEach((c,i)=>c.classList.toggle('hv',i===k%3));k++},1300))},
113(s,x,card){const l=el('div','abs gl');const w=el('div','spw');const ws=words(x);const cs=[0,1,2].map(i=>{const c=el('div','spc');c.innerHTML='<i></i><b></b><span></span><span class="s"></span>';c.querySelector('b').textContent=ws[i%ws.length];w.append(c);return c});l.append(w);s.append(l);
  vpointer(l,card,(px,py)=>cs.forEach(c=>{c.style.setProperty('--x',px-c.offsetLeft+'px');c.style.setProperty('--y',py-c.offsetTop+'px')}))},
114(s,x,card){const c=el('div','skc');c.innerHTML=TL('<div class="sk"><i class="av"></i><i class="l1"></i><i class="l2"></i><i class="im"></i></div><div class="rl"><i class="av"></i><b></b><span>剛剛 · 3 分鐘閱讀</span><i class="im"></i></div>','<div class="sk"><i class="av"></i><i class="l1"></i><i class="l2"></i><i class="im"></i></div><div class="rl"><i class="av"></i><b></b><span>Just now · 3 min read</span><i class="im"></i></div>');c.querySelector('.rl b').textContent=x;s.append(c);card._timers.push(setInterval(()=>c.classList.toggle('ld'),2200))},
115(s){const f=el('div','rv');f.innerHTML=scene('#9fd3ff','#ffe1b0','#4f7a6a','#264a3f','#fff6d8');s.append(f)},
116(s,x,card){const w=el('div','ba');w.innerHTML=`<div class="b1">${scene('#9fd3ff','#ffe1b0','#4f7a6a','#264a3f','#fff6d8')}</div><div class="b2">${scene('#1b1f4a','#4a2a6b','#2c2a55','#14122e','#f4f1d0')}</div><div class="hd"><i></i></div><span class="lb l">BEFORE</span><span class="lb r">AFTER</span>`;s.append(w);
  let drag=false,idle=0;const set=v=>w.style.setProperty('--p',v*100+'%');set(.5);const move=e=>{const r=w.getBoundingClientRect();set(Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)))};
  w.addEventListener('pointerdown',e=>{drag=true;idle=Infinity;w.setPointerCapture(e.pointerId);move(e)});w.addEventListener('pointermove',e=>{if(drag)move(e)});w.addEventListener('pointerup',()=>{drag=false;idle=performance.now()+3000});
  ticks.set(card,t=>{if(!drag&&performance.now()>idle)set(.5+.38*Math.sin(t*1.2))})},
117(s,x,card){const sc=el('div','scr nopad');const h=el('header','shd');h.innerHTML='<b></b><nav><i></i><i></i><i></i></nav>';h.querySelector('b').textContent=x;const c=el('div','shc');for(let i=0;i<8;i++)c.append(el('i'));sc.append(h,c);s.append(sc);
  sc.addEventListener('scroll',()=>h.classList.toggle('sm',sc.scrollTop>12));let idle=0;['wheel','touchstart','pointerdown'].forEach(e=>sc.addEventListener(e,()=>idle=performance.now()+3500,{passive:true}));
  ticks.set(card,t=>{if(performance.now()<idle)return;sc.scrollTop=(.5-.5*Math.cos(t*.9))*(sc.scrollHeight-sc.clientHeight)})},
118(s,x,card){const box=el('div','tst');s.append(box);const msgs=[x,TL('上傳完成','Upload complete'),TL('有 3 則新留言','3 new comments'),TL('已加入收藏','Added to favorites')];let k=0;
  const push=()=>{const t=el('div','ti');t.innerHTML=TL('<div><div class="tb"><i>✓</i><b></b><small>剛剛</small></div></div>','<div><div class="tb"><i>✓</i><b></b><small>now</small></div></div>');t.querySelector('b').textContent=msgs[k++%msgs.length];box.append(t);
    const live=[...box.querySelectorAll('.ti:not(.out)')];if(live.length>3)live[0].classList.add('out');setTimeout(()=>t.classList.add('out'),3400);setTimeout(()=>t.remove(),4000)};
  push();card._timers.push(setInterval(push,1100))},
119(s,x,card){const l=el('div','abs gl cz');const row=el('div','czr');const ts=[0,1,2].map(i=>{const t=el('div','czt');t.style.background=`linear-gradient(135deg,${GC[i]},${GC[i+1]})`;row.append(t);return t});
  const c=el('div','cx');const cb=el('div','cb');const lb=el('span');lb.textContent=x;cb.append(lb);c.append(cb);l.append(row,c);s.append(l);
  vpointer(l,card,(px,py)=>{c.style.transform=`translate(${px}px,${py}px)`;let on=false;ts.forEach(t=>{const h=px>=t.offsetLeft&&px<=t.offsetLeft+t.offsetWidth&&py>=t.offsetTop&&py<=t.offsetTop+t.offsetHeight;t.classList.toggle('hv',h);on=on||h});c.classList.toggle('big',on)})},
120(s,x,card){const l=el('div','abs hl');const rows=words(x).slice(0,4).map((w,i)=>{const r=el('div','hr');r.innerHTML=`<b></b><span>0${i+1}</span>`;r.querySelector('b').textContent=w;l.append(r);return r});const im=el('div','himg');l.append(im);s.append(l);let lx=0;
  vpointer(l,card,(px,py)=>{const i=rows.findIndex(r=>py>=r.offsetTop&&py<r.offsetTop+r.offsetHeight);rows.forEach((r,k)=>r.classList.toggle('on',k===i));im.classList.toggle('on',i>=0);if(i>=0)im.style.background=`linear-gradient(135deg,${GC[i%5]},${GC[(i+2)%5]})`;
    const vx=px-lx;lx=px;im.style.transform=`translate(${px}px,${py}px) rotate(${Math.max(-12,Math.min(12,vx*.8))}deg)`})},
121(s,x,card){const cv=el('canvas','pnet trail');s.append(cv);const ctx=cv.getContext('2d');const col=getComputedStyle(s).getPropertyValue('--a').trim()||'#ff7a2f';let pts=[],m=null;
  cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();m=[e.clientX-r.left,e.clientY-r.top]});cv.addEventListener('pointerleave',()=>m=null);
  ticks.set(card,t=>{const dpr=devicePixelRatio||1,W=s.offsetWidth,H=s.offsetHeight;if(!W)return;if(cv.width!==Math.round(W*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
    const p=m||[W*(.5+.38*Math.sin(t*1.7)),H*(.5+.3*Math.sin(t*2.6+1))];pts.push(p);if(pts.length>28)pts.shift();
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);ctx.lineCap='round';ctx.strokeStyle=col;
    for(let i=1;i<pts.length;i++){const k=i/pts.length;ctx.globalAlpha=k;ctx.lineWidth=k*W*.022;ctx.beginPath();ctx.moveTo(...pts[i-1]);ctx.lineTo(...pts[i]);ctx.stroke()}
    ctx.globalAlpha=1;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(p[0],p[1],W*.012,0,7);ctx.fill()})},
122(s,x,card){const l=el('div','abs gl rp');l.append(T(x,Math.min(9,50/chars(x).length)));const cur=el('div','vcur');cur.style.transition='transform .35s ease,opacity .2s';cur.innerHTML=ARROW;l.append(cur);s.append(l);let real=0;
  const ripple=(px,py)=>{for(let k=0;k<2;k++){const r=el('i','rpl'+(k?'':' f'));r.style.left=px+'px';r.style.top=py+'px';r.style.animationDelay=k*.12+'s';l.append(r);setTimeout(()=>r.remove(),1100)}};
  l.addEventListener('pointerdown',e=>{const r=l.getBoundingClientRect();real=Date.now();cur.style.opacity=0;ripple(e.clientX-r.left,e.clientY-r.top)});l.addEventListener('pointerleave',()=>cur.style.opacity='');
  card._timers.push(setInterval(()=>{if(Date.now()-real<3000)return;cur.style.opacity='';const W=l.offsetWidth,H=l.offsetHeight,px=W*(.2+Math.random()*.6),py=H*(.25+Math.random()*.5);cur.style.transform=`translate(${px}px,${py}px)`;setTimeout(()=>ripple(px,py),380)},1100))},
123(s,x,card){const l=el('div','abs gl tcur');l.append(T(TL('探索作品','Explore work'),12));const id='tc'+Math.random().toString(36).slice(2);const u=x+' • ';const c=el('div','tcr');
  c.innerHTML=`<svg viewBox="0 0 100 100"><defs><path id="${id}" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"/></defs><text font-size="10" font-weight="800"><textPath href="#${id}" textLength="236" lengthAdjust="spacing"></textPath></text></svg><i></i>`;
  c.querySelector('textPath').textContent=rep(u,Math.max(1,Math.round(24/chars(u).length)));l.append(c);s.append(l);vpointer(l,card,(px,py)=>c.style.transform=`translate(${px}px,${py}px)`)},
124(s,x,card){const l=el('div','abs fl1');l.innerHTML='<div class="b"></div><div class="r"></div>';l.querySelectorAll('div').forEach(d=>d.append(T(x,Math.min(16,64/chars(x).length))));s.append(l);
  vpointer(l,card,(px,py)=>{l.style.setProperty('--mx',px+'px');l.style.setProperty('--my',py+'px')})},
125(s,x){const w=el('div','gs');w.innerHTML=TL('<small>NEW · 2026</small><b></b><i class="ln"></i><i class="ln s"></i><span class="bt">了解更多</span>','<small>NEW · 2026</small><b></b><i class="ln"></i><i class="ln s"></i><span class="bt">Learn more</span>');w.querySelector('b').textContent=x;s.append(w);const it=w.children;
  gsap.timeline({repeat:-1,repeatDelay:.3}).fromTo(it,{y:18,opacity:0},{y:0,opacity:1,duration:.9,ease:'power2.out',stagger:.14}).to(it,{opacity:0,duration:.5,ease:'power1.in'},'+=1.8')},
126(s,x){const w=el('div','sl');words(x).forEach(v=>{const d=el('div');d.textContent=v;w.append(d)});s.append(w);const it=w.children;
  gsap.timeline({repeat:-1,repeatDelay:.3}).fromTo(it,{y:10,opacity:0,filter:'blur(4px)'},{y:0,opacity:1,filter:'blur(0px)',duration:1.1,ease:'power2.out',stagger:.28}).to(it,{opacity:0,duration:.6},'+=1.6')},
127(s,x){const w=el('div','vt');w.innerHTML='<i class="rail"></i>';const its=words(x).slice(0,4).map(v=>{const r=el('div','vi2');r.innerHTML='<i class="dot"></i><b></b><span></span>';r.querySelector('b').textContent=v;w.append(r);return r});s.append(w);
  const tl=gsap.timeline({repeat:-1,repeatDelay:.3}).set(w,{opacity:1},0).fromTo(w.querySelector('.rail'),{scaleY:0},{scaleY:1,duration:2.4,ease:'power1.inOut'},0);
  its.forEach((r,i)=>tl.fromTo(r.children,{x:-10,opacity:0},{x:0,opacity:1,duration:.7,ease:'power2.out',stagger:.08},.2+i*.6));tl.to(w,{opacity:0,duration:.5},'+=1.6')},
128(s,x){const w=el('div','abs zp');w.innerHTML=TL('<svg viewBox="0 0 100 56" preserveAspectRatio="none"><path d="M10,7 L90,7 L12,47 L90,47"/></svg><i class="lg"></i><div class="nv"><i></i><i></i><i></i></div><b class="hd2"></b><i class="ph"></i><i class="im2"></i><span class="cta">開始</span><i class="lk"></i>','<svg viewBox="0 0 100 56" preserveAspectRatio="none"><path d="M10,7 L90,7 L12,47 L90,47"/></svg><i class="lg"></i><div class="nv"><i></i><i></i><i></i></div><b class="hd2"></b><i class="ph"></i><i class="im2"></i><span class="cta">Start</span><i class="lk"></i>');
  w.querySelector('.hd2').textContent=x;s.append(w);const q=c=>w.querySelector(c),path=q('path');
  gsap.timeline({repeat:-1,repeatDelay:.3}).set(w,{opacity:1},0).set(path,{opacity:1},0).fromTo(path,{drawSVG:'0%'},{drawSVG:'100%',duration:3,ease:'power1.inOut'},0)
    .fromTo(['.lg','.nv','.hd2','.ph','.im2','.cta','.lk'].map(q),{opacity:0,y:12},{opacity:1,y:0,duration:.8,ease:'power2.out',stagger:.42},.1)
    .to(path,{opacity:0,duration:.6},'-=.2').to(w,{opacity:0,duration:.5},'+=1.4')},
129(s,x){const w=el('div','stp');const parts=[];words(x).slice(0,3).forEach((v,i)=>{if(i){const c=el('i','cn');w.append(c);parts.push(['c',c])}const c=el('div','sc');c.innerHTML=`<em>0${i+1}</em><b></b><span></span>`;c.querySelector('b').textContent=v;w.append(c);parts.push(['s',c])});s.append(w);
  const tl=gsap.timeline({repeat:-1,repeatDelay:.3}).set(w,{opacity:1},0);let t=0;
  parts.forEach(([k,e])=>{if(k==='s'){tl.fromTo(e,{opacity:0,y:14},{opacity:1,y:0,duration:.8,ease:'power2.out'},t);t+=.45}else{tl.fromTo(e,{scaleX:0},{scaleX:1,duration:.6,ease:'power1.inOut'},t);t+=.55}});tl.to(w,{opacity:0,duration:.5},'+=1.6')},
130(s,x){const w=el('div','gs');w.innerHTML=TL('<b>準備好開始了嗎？</b><i class="ln"></i><i class="ln s"></i><span class="bt ctaa"></span>','<b>Ready to start?</b><i class="ln"></i><i class="ln s"></i><span class="bt ctaa"></span>');const bt=w.querySelector('.bt');bt.textContent=x;s.append(w);const it=[...w.children];
  gsap.timeline({repeat:-1,repeatDelay:.3}).fromTo(it,{opacity:0,y:14},{opacity:1,y:0,duration:.8,ease:'power2.out',stagger:.12})
    .fromTo(bt,{'--ring':0},{'--ring':1,duration:1.3,ease:'power2.out',repeat:1},'+=.3').fromTo(bt,{y:0},{y:-3,duration:.5,ease:'power2.out',yoyo:true,repeat:1},'<').to(it,{opacity:0,duration:.5},'+=1.2')},
131(s){const f=el('div','smr');f.innerHTML=scene('#ffd9c2','#c9b6ff','#7b6ca8','#3f3566','#fff6e6');s.append(f);
  gsap.timeline({repeat:-1,repeatDelay:.3}).set(f,{opacity:1},0).fromTo(f,{'--p':-25},{'--p':100,duration:1.9,ease:'power2.out'},0).fromTo(f.querySelector('svg'),{scale:1.08,x:-8},{scale:1,x:0,duration:2.3,ease:'power2.out'},0).to(f,{opacity:0,duration:.6},'+=1.6')},
132(s,x){const w=el('div','zz');const ws=words(x);for(let i=0;i<4;i++){const r=el('div','zr'+(i%2?' rt':''));r.innerHTML='<i></i><span><b></b><em></em></span>';r.querySelector('i').style.background=`linear-gradient(135deg,${GC[i]},${GC[i+1]})`;r.querySelector('b').textContent=ws[i%ws.length];w.append(r)}s.append(w);const rs=[...w.children];
  gsap.timeline({repeat:-1,repeatDelay:.3}).fromTo(rs,{x:i=>i%2?20:-20,opacity:0},{x:0,opacity:1,duration:.9,ease:'power2.out',stagger:.35}).to(rs,{opacity:0,duration:.5},'+=1.6')},
133(s,x,card){const w=el('div','abs gl cdraw');const box=el('div','cdbox');const ui=el('div','cdui');ui.innerHTML=TL('<label class="cdbtn">上傳 SVG<input type="file" accept=".svg,image/svg+xml" hidden></label><button class="cdbtn" type="button">重播</button><span class="cdmsg"></span>','<label class="cdbtn">Upload SVG<input type="file" accept=".svg,image/svg+xml" hidden></label><button class="cdbtn" type="button">Replay</button><span class="cdmsg"></span>');w.append(box,ui);s.append(w);
  const msg=ui.querySelector('.cdmsg');let tl;card._kill.push(()=>tl&&tl.kill());
  const play=()=>{tl&&tl.kill();gsap.set(box,{opacity:1});const ps=[...box.querySelectorAll('path,line,polyline,polygon,circle,ellipse,rect')];const L=ps.map(p=>{try{return p.getTotalLength()||1}catch(e){return 1}}),sum=L.reduce((a,b)=>a+b,0);
    tl=gsap.timeline({repeat:-1,repeatDelay:.6});tl.set(box,{opacity:1},0);let t=0;ps.forEach((p,i)=>{const d=Math.max(.2,L[i]/sum*3.2);tl.fromTo(p,{drawSVG:'0%'},{drawSVG:'100%',duration:d,ease:'power1.inOut'},t);t+=d*.85});tl.to(box,{opacity:0,duration:.5},'+=1.4')};
  const load=(txt,quiet)=>{const sv=cleanSVG(txt);if(!sv){msg.textContent=TL('找不到可描繪的線條','No drawable lines found');return false}box.innerHTML='';box.append(sv);if(!quiet)msg.textContent='';play();return true};
  ui.querySelector('input').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{if(load(t))card._svgTxt=t});e.target.value=''});
  ui.querySelector('button').onclick=play;
  w.addEventListener('dragover',e=>{e.preventDefault();w.classList.add('drag')});w.addEventListener('dragleave',()=>w.classList.remove('drag'));
  w.addEventListener('drop',e=>{e.preventDefault();w.classList.remove('drag');const f=e.dataTransfer.files[0];if(f)f.text().then(t=>{if(load(t))card._svgTxt=t})});
  load(card._svgTxt||PLANT,true)},
134(s){const id='sg'+Math.random().toString(36).slice(2);s.insertAdjacentHTML('beforeend',`<svg class="sig" viewBox="0 0 160 90"><path id="${id}" d="M14,58 C22,30 30,18 34,22 C38,27 30,52 26,64 C34,44 44,36 48,42 C52,48 46,62 52,62 C58,62 60,44 66,42 C72,40 70,58 66,60 C62,62 62,48 70,46 C78,44 76,62 82,60 C88,58 90,40 96,40 C102,40 98,60 104,58 C110,56 112,42 118,42 C124,42 120,60 126,58 C132,56 136,36 142,30"/><path class="sw" d="M20,74 C60,66 110,66 146,72"/><circle class="nib" r="2.4"/></svg>`);
  const sv=s.querySelector('.sig'),p=sv.querySelector('#'+id),sw=sv.querySelector('.sw'),nib=sv.querySelector('.nib');
  gsap.timeline({repeat:-1,repeatDelay:.5}).set(sv,{opacity:1},0).fromTo(p,{drawSVG:'0%'},{drawSVG:'100%',duration:2.6,ease:'power1.inOut'},0).fromTo(nib,{opacity:1},{motionPath:{path:p,align:p,alignOrigin:[.5,.5]},duration:2.6,ease:'power1.inOut'},0)
    .fromTo(sw,{drawSVG:'0%'},{drawSVG:'100%',duration:.7,ease:'power2.out'}).to(nib,{opacity:0,duration:.2},'<').to(sv,{opacity:0,duration:.5},'+=1.4')},
135(s){s.insertAdjacentHTML('beforeend','<svg class="ill" viewBox="0 0 120 90"><path class="fl2" d="M34,40 L38,70 C40,76 80,76 82,70 L86,40 Z"/><path d="M22,78 C40,84 80,84 98,78"/><path d="M34,40 L38,70 C40,76 80,76 82,70 L86,40 Z"/><path d="M86,46 C98,44 100,60 84,62"/><path class="st" d="M48,32 C44,26 52,22 48,14"/><path class="st" d="M60,32 C56,24 64,20 60,10"/><path class="st" d="M72,32 C68,26 76,22 72,14"/></svg>');
  const sv=s.querySelector('.ill'),ps=sv.querySelectorAll('path:not(.fl2)'),st=sv.querySelectorAll('.st');
  gsap.timeline({repeat:-1,repeatDelay:.4}).set(sv,{opacity:1},0).fromTo(ps,{drawSVG:'0%'},{drawSVG:'100%',duration:.9,ease:'power1.inOut',stagger:.32},0).fromTo(sv.querySelector('.fl2'),{opacity:0},{opacity:.28,duration:.8,ease:'power1.out'})
    .to(st,{y:-2,duration:.8,ease:'sine.inOut',yoyo:true,repeat:1,stagger:.15},'<').to(sv,{opacity:0,duration:.5},'+=.6')},
136(s,x,card){const IC=['<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>','<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>','<path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/>','<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>'];
  const w=el('div','icr');const tiles=IC.map(d=>{const t=el('div','ict');t.innerHTML=`<svg viewBox="0 0 24 24">${d}</svg>`;w.append(t);return t});s.append(w);
  const run=t=>{gsap.fromTo(t.querySelectorAll('path,circle'),{drawSVG:'0%'},{drawSVG:'100%',duration:.7,ease:'power2.inOut',stagger:.12,overwrite:true});gsap.fromTo(t,{y:0},{y:-6,duration:.3,yoyo:true,repeat:1,ease:'power2.out',overwrite:true});tiles.forEach(o=>o.classList.toggle('on',o===t))};
  let real=false,k=0;tiles.forEach(t=>t.addEventListener('pointerenter',()=>{real=true;run(t)}));w.addEventListener('pointerleave',()=>real=false);card._timers.push(setInterval(()=>{if(!real)run(tiles[k++%4])},1200))},
137(s,x){const ws=words(x);const N=[[25,45],[80,20],[80,70],[135,45]];const P=['M34,45 C52,45 56,20 71,20','M34,45 C52,45 56,70 71,70','M89,20 C104,20 108,45 126,45','M89,70 C104,70 108,45 126,45'];
  s.insertAdjacentHTML('beforeend',`<svg class="flow" viewBox="0 0 160 90">${P.map((d,i)=>`<path d="${d}"/><circle class="mv" r="1.8"><animateMotion dur="2.2s" begin="${-i*.55}s" repeatCount="indefinite" path="${d}"/></circle>`).join('')}${N.map(([cx,cy])=>`<circle class="nd" cx="${cx}" cy="${cy}" r="9"/>`).join('')}${N.map(([cx,cy],i)=>`<text x="${cx}" y="${cy+17}"></text>`).join('')}</svg>`);
  s.querySelectorAll('.flow text').forEach((t,i)=>t.textContent=ws[i%ws.length])},
138(s,x){const W='M0,20 C25,8 25,8 50,20 C75,32 75,32 100,20 C125,8 125,8 150,20 C175,32 175,32 200,20 L200,40 L0,40 Z';s.append(T(x,Math.min(10,50/chars(x).length)));
  s.insertAdjacentHTML('beforeend',`<div class="wv">${[0,1,2].map(i=>`<svg viewBox="0 0 200 40" preserveAspectRatio="none" class="w${i}"><path d="${W}"/></svg>`).join('')}</div>`)},
139(s,x){const w=el('div','cpg');w.innerHTML='<svg viewBox="0 0 100 100"><circle class="tr" cx="50" cy="50" r="40"/><circle class="br" cx="50" cy="50" r="40"/></svg><div class="cv"><b>0%</b><span></span></div>';w.querySelector('span').textContent=x;s.append(w);const b=w.querySelector('b'),o={v:0};
  gsap.timeline({repeat:-1,repeatDelay:.4}).set(w,{opacity:1},0).fromTo(w.querySelector('.br'),{drawSVG:'0%'},{drawSVG:'0% 78%',duration:1.8,ease:'power2.inOut'},0).fromTo(o,{v:0},{v:78,duration:1.8,ease:'power2.inOut',onUpdate:()=>b.textContent=Math.round(o.v)+'%'},0).to(w,{opacity:0,duration:.5},'+=1.6')},
140(s,x){const w=el('div','okw');w.innerHTML='<svg viewBox="0 0 52 52"><circle class="oc" cx="26" cy="26" r="23"/><path class="ok" d="M15 27l7 7 15-16"/></svg><b></b>';w.querySelector('b').textContent=x;s.append(w);const sv=w.querySelector('svg');
  gsap.timeline({repeat:-1,repeatDelay:.4}).set(w,{opacity:1},0).fromTo(w.querySelector('.oc'),{drawSVG:'0%'},{drawSVG:'100%',duration:.8,ease:'power2.inOut'}).fromTo(w.querySelector('.ok'),{drawSVG:'0%'},{drawSVG:'100%',duration:.45,ease:'power2.out'})
    .fromTo(sv,{scale:1},{scale:1.08,duration:.18,yoyo:true,repeat:1,ease:'power2.out'},'<.3').fromTo(w.querySelector('b'),{opacity:0,y:8},{opacity:1,y:0,duration:.5,ease:'power2.out'},'<').to(w,{opacity:0,duration:.5},'+=1.6')},
141(s,x,card){const w=el('div','tgw');w.innerHTML='<span class="tgl"></span><button class="tg" role="switch" aria-checked="false"><i></i></button>';w.querySelector('.tgl').textContent=x;s.append(w);const b=w.querySelector('.tg');let real=0;
  const tog=()=>{const on=!b.classList.contains('on');b.classList.toggle('on',on);b.setAttribute('aria-checked',on)};b.onclick=()=>{real=Date.now();tog()};card._timers.push(setInterval(()=>{if(Date.now()-real>3000)tog()},1400))},
142(s){const ph=phone(s);const sp=el('i','ptr');const fg=el('i','tap');const list=el('div','pl');for(let i=0;i<7;i++)list.append(mrow(i));ph.append(sp,list,fg);const H=()=>ph.offsetHeight;
  gsap.timeline({repeat:-1,repeatDelay:.6}).set([sp,fg],{opacity:0},0).set(fg,{y:()=>H()*.3},0).to(fg,{opacity:.7,duration:.2},.2)
    .to([list,fg],{y:i=>i?H()*.48:H()*.17,duration:.7,ease:'power2.out'},.3).fromTo(sp,{opacity:0,rotation:0},{opacity:1,rotation:240,duration:.7,ease:'power2.out'},.3).to(fg,{opacity:0,duration:.2})
    .to(sp,{rotation:'+=720',duration:1.2,ease:'none'}).to(list,{y:0,duration:.5,ease:'power3.out'}).to(sp,{opacity:0,duration:.2},'<').fromTo(list.firstChild,{backgroundColor:'rgba(255,255,255,.12)'},{backgroundColor:'rgba(255,255,255,0)',duration:1})},
143(s,x){const ph=phone(s);const list=el('div','pl');for(let i=0;i<6;i++)list.append(mrow(i));const bd=el('i','bd');const sh=el('div','sh2');sh.innerHTML='<i class="hd3"></i><b></b>'+[0,1,2].map(()=>'<div class="op"><i></i><span></span></div>').join('');sh.querySelector('b').textContent=x;ph.append(list,bd,sh);
  gsap.timeline({repeat:-1,repeatDelay:.5}).set(sh,{yPercent:100},0).set(bd,{opacity:0},0).to(bd,{opacity:.55,duration:.35},.4).to(sh,{yPercent:0,duration:.6,ease:'back.out(1.1)'},.4)
    .fromTo(sh.querySelectorAll('.op'),{y:8,opacity:0},{y:0,opacity:1,duration:.4,stagger:.06,ease:'power2.out'},.65).to(sh,{yPercent:100,duration:.35,ease:'power2.in'},'+=1.6').to(bd,{opacity:0,duration:.3},'<')},
144(s,x,card){const IC=['<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>','<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>','<path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/>','<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/>'];
  const bar=el('div','tbar');const ind=el('i','tind');bar.append(ind);const tabs=IC.map((d,i)=>{const t=el('button','tab');t.innerHTML=`<svg viewBox="0 0 24 24">${d}</svg>`;bar.append(t);return t});s.append(bar);let cur=0,real=0;
  const go=(j,first)=>{const a=tabs[cur],b=tabs[j];tabs.forEach((t,k)=>t.classList.toggle('on',k===j));if(first||!b.offsetWidth){gsap.set(ind,{x:b.offsetLeft,width:b.offsetWidth});cur=j;return}
    const L=Math.min(a.offsetLeft,b.offsetLeft),R=Math.max(a.offsetLeft+a.offsetWidth,b.offsetLeft+b.offsetWidth);
    gsap.timeline().to(ind,{x:L,width:R-L,duration:.18,ease:'power2.in'}).to(ind,{x:b.offsetLeft,width:b.offsetWidth,duration:.34,ease:'power3.out'});gsap.fromTo(b.querySelector('svg'),{scale:.7},{scale:1,duration:.45,ease:'back.out(3)'});cur=j};
  tabs.forEach((t,i)=>t.onclick=()=>{real=Date.now();go(i)});go(0,true);card._timers.push(setInterval(()=>{if(Date.now()-real>3000)go((cur+1)%4)},1300))},
145(s,x,card){const ws=words(x);const l=el('div','swl');const rows=[0,1,2].map(i=>{const r=el('div','swr');r.innerHTML=TL('<div class="del">刪除</div><div class="fr"><i></i><span><b></b><em></em></span></div>','<div class="del">Delete</div><div class="fr"><i></i><span><b></b><em></em></span></div>');r.querySelector('i').style.background=GC[i];r.querySelector('b').textContent=ws[i%ws.length];l.append(r);return r});s.append(l);let idle=0;
  const kill=r=>{const f=r.querySelector('.fr');gsap.timeline().to(f,{xPercent:-100,duration:.3,ease:'power2.in'}).to(r,{height:0,opacity:0,duration:.3,ease:'power2.inOut'}).set(f,{x:0,xPercent:0},'+=.9').to(r,{height:'auto',opacity:1,duration:.4,ease:'power2.out'})};
  const ds=rows.map(r=>Draggable.create(r.querySelector('.fr'),{type:'x',bounds:{minX:-r.offsetWidth*.6,maxX:0},edgeResistance:.8,onPress(){idle=Date.now()+4000},onRelease(){if(this.x<-r.offsetWidth*.3)kill(r);else gsap.to(this.target,{x:0,duration:.3,ease:'power3.out'})}})[0]);card._kill.push(()=>ds.forEach(d=>d.kill()));
  let k=0;card._timers.push(setInterval(()=>{if(Date.now()<idle)return;const r=rows[k++%3],f=r.querySelector('.fr');gsap.timeline().to(f,{x:-r.offsetWidth*.24,duration:.45,ease:'power2.out'}).add(()=>kill(r),'+=.7')},3200))},
146(s,x){const b=el('button','lb2');b.innerHTML='<span class="t2"></span><i class="spn"></i><svg class="ck" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';b.querySelector('.t2').textContent=x;s.append(b);const q=c=>b.querySelector(c);
  gsap.timeline({repeat:-1,repeatDelay:.8}).set(b,{width:'30cqw'},0).set(q('.spn'),{opacity:0},0).set(q('.ck path'),{drawSVG:'0%'},0)
    .to(b,{scale:.95,duration:.1},.3).to(b,{scale:1,duration:.15}).to(q('.t2'),{opacity:0,duration:.15},'<').fromTo(b,{width:'30cqw'},{width:'8cqw',duration:.4,ease:'power3.inOut'},'<')
    .to(q('.spn'),{opacity:1,duration:.15}).fromTo(q('.spn'),{rotation:0},{rotation:720,duration:1.2,ease:'none'},'<').to(q('.spn'),{opacity:0,duration:.15})
    .to(q('.ck path'),{drawSVG:'100%',duration:.35,ease:'power2.out'}).fromTo(b,{scale:1},{scale:1.08,duration:.15,yoyo:true,repeat:1},'<')
    .to(q('.ck path'),{drawSVG:'100% 100%',duration:.25},'+=.8').fromTo(b,{width:'8cqw'},{width:'30cqw',duration:.4,ease:'power3.inOut'}).to(q('.t2'),{opacity:1,duration:.2})},
147(s,x,card){const w=el('div','stw');w.innerHTML=TL('<span class="sl2"></span><div class="stp2"><button aria-label="減少">−</button><div class="nv2"><b>1</b></div><button aria-label="增加">+</button></div>','<span class="sl2"></span><div class="stp2"><button aria-label="Decrease">−</button><div class="nv2"><b>1</b></div><button aria-label="Increase">+</button></div>');w.querySelector('.sl2').textContent=x;s.append(w);
  const box=w.querySelector('.nv2'),[m,p]=w.querySelectorAll('button');let n=1,real=0,dir=1;
  const set=(d,btn)=>{btn.classList.add('pr');setTimeout(()=>btn.classList.remove('pr'),150);const nn=Math.max(0,Math.min(9,n+d));if(nn===n)return;const o=box.lastChild;const nb=el('b',d>0?'in-up':'in-dn');nb.textContent=nn;o.className=d>0?'out-up':'out-dn';box.append(nb);setTimeout(()=>o.remove(),300);n=nn};
  m.onclick=()=>{real=Date.now();set(-1,m)};p.onclick=()=>{real=Date.now();set(1,p)};card._timers.push(setInterval(()=>{if(Date.now()-real<3000)return;if(n>=4)dir=-1;if(n<=1)dir=1;set(dir,dir>0?p:m)},900))},
148(s,x,card){const f=el('div','fli');f.innerHTML='<label></label><div class="val"><span class="tx"></span><i class="caret"></i></div><i class="ul"></i>';f.querySelector('label').textContent=x;s.append(f);const tx=f.querySelector('.tx');const word='hello@example.com';
  const cycle=()=>{f.classList.remove('fo','filled');tx.textContent='';setTimeout(()=>{f.classList.add('fo');[...word].forEach((c,i)=>setTimeout(()=>tx.textContent=word.slice(0,i+1),400+i*70))},500);setTimeout(()=>{f.classList.remove('fo');f.classList.add('filled')},500+400+word.length*70+900)};
  cycle();card._timers.push(setInterval(cycle,4600))},
149(s,x,card){const c=el('div','rtc');const w=el('div','rtw');const lb=el('div','rtl');lb.textContent=x;const rs=el('div','rts');c.append(w,lb,rs);s.append(c);let real=0;const T2=['',TL('很差','Poor'),TL('普通','Okay'),TL('不錯','Good'),TL('很好','Great'),TL('超讚！','Amazing!')];
  const st=[...Array(5)].map((_,i)=>{const b=el('button','star');b.setAttribute('aria-label',(i+1)+TL(' 顆星',' stars'));b.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.3l-5.6 2.9 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>';b.onclick=()=>{real=Date.now();rate(i+1)};w.append(b);return b});
  let gen=0;const rate=n=>{const g=++gen;st.forEach((b,k)=>{b.classList.remove('pop');if(k<n)setTimeout(()=>{if(g===gen)b.classList.add('on','pop')},k*80);else b.classList.remove('on')});rs.textContent=T2[n]};
  const demo=()=>{if(Date.now()-real<4000)return;rate(0);setTimeout(()=>{if(Date.now()-real>=4000)rate(3+Math.floor(Math.random()*3))},500)};demo();card._timers.push(setInterval(demo,2600))},
150(s,x){const ph=phone(s);const home=el('div','home');home.innerHTML='<i class="hb"></i>';for(let i=0;i<4;i++)home.append(mrow(i));const sp=el('div','spl');const lg=el('i');lg.textContent=chars(x)[0]||'M';sp.append(lg);ph.append(home,sp);
  gsap.timeline({repeat:-1,repeatDelay:.6}).set(sp,{opacity:1},0).fromTo(lg,{scale:.6,opacity:0},{scale:1,opacity:1,duration:.6,ease:'back.out(1.7)'},.2).to(lg,{scale:1.06,duration:.35,yoyo:true,repeat:1,ease:'sine.inOut'})
    .to(lg,{scale:14,duration:.6,ease:'power3.in'},'+=.2').to(sp,{opacity:0,duration:.3},'-=.25').fromTo(home.children,{y:10,opacity:0},{y:0,opacity:1,duration:.5,stagger:.07,ease:'power2.out'},'-=.15').to({},{duration:1.6})},
151(s,x,card){const f=el('div','shk');f.innerHTML='<div class="pw"><span>••••••</span></div><div class="er"></div>';f.querySelector('.er').textContent=x;s.append(f);
  const run=()=>{f.classList.remove('err');void f.offsetWidth;f.classList.add('err');setTimeout(()=>f.classList.remove('err'),2200)};run();card._timers.push(setInterval(run,3000))},
152(s,x){const{sc,wrap,view}=scrollBox(s);view.classList.add('cen');const p=el('div','sfill');p.textContent=x;view.append(p);const sp=SplitText.create(p,{type:'chars'});
  gsap.fromTo(sp.chars,{opacity:.15},{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:true}});autoScroll(sc)},
153(s,x){const{sc,wrap,view}=scrollBox(s);view.classList.add('cen');const f=el('div','zim');f.innerHTML=scene('#9fd3ff','#ffe1b0','#4f7a6a','#264a3f','#fff6d8');const cap=T(x,Math.min(10,50/chars(x).length));cap.classList.add('zcap');f.append(cap);view.append(f);
  gsap.timeline({scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:true}}).fromTo(f,{width:'38%',height:'46%',borderRadius:'2cqw'},{width:'100%',height:'100%',borderRadius:'0cqw',ease:'none'},0)
    .fromTo(f.querySelector('svg'),{scale:1.3},{scale:1,ease:'none'},0).fromTo(cap,{opacity:0,y:20},{opacity:1,y:0,ease:'none',duration:.3},.7);autoScroll(sc)},
154(s,x){const sc=el('div','scr nopad');const c=el('div','stk');const ws=words(x);const cs=ws.slice(0,4).map((v,i)=>{const k=el('div','skc2');k.style.setProperty('--i',i);k.style.background=GC[i%5];k.innerHTML=`<small>0${i+1}</small><b></b>`;k.querySelector('b').textContent=v;c.append(k);return k});sc.append(c);s.append(sc);
  cs.forEach((k,i)=>{if(i<cs.length-1)gsap.to(k,{scale:.9,filter:'brightness(.55)',ease:'none',scrollTrigger:{trigger:cs[i+1],scroller:sc,start:'top bottom',end:'top top+=8%',scrub:true}})});autoScroll(sc)},
155(s,x){const sc=el('div','scr nopad');const ws=words(x);const T3=[[128,'',0],[99,'%',0],[4.9,'',1]];sc.innerHTML=TL('<div class="sp1">↓ 往下捲到數據區</div><div class="stg"></div><div class="sp2"></div>','<div class="sp1">↓ Scroll down to the stats</div><div class="stg"></div><div class="sp2"></div>');const g=sc.querySelector('.stg');
  const its=T3.map(([v,u,d],i)=>{const e=el('div','sti');e.innerHTML='<b>0</b><span></span>';e.querySelector('span').textContent=ws[i%ws.length];g.append(e);return [e,v,u,d]});s.append(sc);
  const play=()=>{gsap.fromTo(its.map(a=>a[0]),{y:16,opacity:0},{y:0,opacity:1,duration:.6,stagger:.12,ease:'power2.out',overwrite:true});its.forEach(([e,v,u,d])=>{const o={v:0},b=e.querySelector('b');gsap.to(o,{v,duration:1.6,ease:'power2.out',onUpdate:()=>b.textContent=o.v.toFixed(d)+u})})};
  const reset=()=>its.forEach(([e])=>{gsap.set(e,{opacity:0});e.querySelector('b').textContent='0'});reset();
  ScrollTrigger.create({trigger:g,scroller:sc,start:'top 80%',onEnter:play,onLeaveBack:reset});autoScroll(sc)},
156(s,x){const sc=el('div','scr nopad');const h=el('header','hh');h.innerHTML='<b></b><nav><i></i><i></i><i></i></nav>';h.querySelector('b').textContent=x;const c=el('div','shc');for(let i=0;i<10;i++)c.append(el('i'));sc.append(h,c);s.append(sc);
  ScrollTrigger.create({scroller:sc,start:0,end:'max',onUpdate:t=>h.classList.toggle('hide',t.direction===1&&t.scroll()>30)});autoScroll(sc)},
157(s,x){const{sc,wrap}=scrollBox(s);wrap.classList.add('dpw');wrap.insertAdjacentHTML('afterbegin','<svg class="dpath" viewBox="0 0 100 400" preserveAspectRatio="none"><path class="bg2" d="M50,0 C92,40 92,60 50,100 C8,140 8,160 50,200 C92,240 92,260 50,300 C8,340 8,360 50,400"/><path class="fg2" d="M50,0 C92,40 92,60 50,100 C8,140 8,160 50,200 C92,240 92,260 50,300 C8,340 8,360 50,400"/></svg>');
  words(x).slice(0,4).forEach((v,i)=>{const m=el('div','dms'+(i%2?' r':''));m.style.top=(12+i*25)+'%';m.innerHTML='<i></i><b></b>';m.querySelector('b').textContent=v;wrap.append(m);
    gsap.fromTo(m,{opacity:0,x:i%2?16:-16},{opacity:1,x:0,duration:.5,ease:'power2.out',scrollTrigger:{trigger:m,scroller:sc,start:'top 65%',toggleActions:'play none none reverse'}})});
  gsap.fromTo(wrap.querySelector('.fg2'),{drawSVG:'0%'},{drawSVG:'100%',ease:'none',scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:.5}});autoScroll(sc)},
158(s,x){const sc=el('div','scr');const ws=words(x);const P=[['#9fd3ff','#ffe1b0','#4f7a6a','#264a3f','#fff6d8'],['#ffd9c2','#c9b6ff','#7b6ca8','#3f3566','#fff6e6'],['#1b1f4a','#4a2a6b','#2c2a55','#14122e','#f4f1d0']];
  sc.innerHTML='<div class="pxs"></div>';const box=sc.firstChild;P.forEach((c,i)=>{const fr=el('figure','pxf');fr.innerHTML=`<div class="pxi">${scene(...c)}</div><figcaption></figcaption>`;fr.querySelector('figcaption').textContent=ws[i%ws.length];box.append(fr)});s.append(sc);
  box.querySelectorAll('.pxf').forEach(fr=>gsap.fromTo(fr.querySelector('.pxi'),{yPercent:-12},{yPercent:12,ease:'none',scrollTrigger:{trigger:fr,scroller:sc,start:'top bottom',end:'bottom top',scrub:true}}));autoScroll(sc)},
159(s,x){const{sc,wrap,view}=scrollBox(s);view.classList.add('smq');const U=rep(x+' ',5);const rows=[0,1,2].map(i=>{const r=el('div','smr2'+(i===1?' o':''));r.textContent=U;view.append(r);return r});
  const tl=gsap.timeline({scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:.6}});rows.forEach((r,i)=>tl.fromTo(r,{xPercent:i%2?-40:0},{xPercent:i%2?0:-40,ease:'none'},0));autoScroll(sc)},
160(s,x){const sc=el('div','scr nopad thm');const TH=[['#15161a','#fff'],['#f4f1e8','#111'],['#ff7a2f','#111'],['#7c5cff','#fff']];const ws=words(x);
  const secs=ws.slice(0,4).map((v,i)=>{const e=el('section','ths');e.innerHTML=`<small>CHAPTER 0${i+1}</small><b></b><i></i><i class="s"></i>`;e.querySelector('b').textContent=v;sc.append(e);return e});s.append(sc);
  const set=i=>{sc.style.background=TH[i][0];sc.style.color=TH[i][1]};set(0);secs.forEach((e,i)=>ScrollTrigger.create({trigger:e,scroller:sc,start:'top 50%',end:'bottom 50%',onToggle:t=>{if(t.isActive)set(i)}}));autoScroll(sc)},
161(s,x){const{sc,wrap,view}=scrollBox(s);view.classList.add('crv');view.innerHTML='<div class="c1"></div><div class="c2"></div>';const a=T(TL('第一章','Chapter one'),12),b=T(x,Math.min(12,56/chars(x).length));view.firstChild.append(a);view.lastChild.append(b);
  gsap.timeline({scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:true}}).fromTo(view.lastChild,{clipPath:'circle(0% at 50% 50%)'},{clipPath:'circle(75% at 50% 50%)',ease:'none'},0).fromTo(a,{scale:1,opacity:1},{scale:.8,opacity:.3,ease:'none'},0).fromTo(b,{scale:1.2},{scale:1,ease:'none'},0);autoScroll(sc)},
162(s,x,card){const n=el('nav','ul2');const its=words(x).slice(0,5).map(v=>{const a=el('span','lk2');a.textContent=v;n.append(a);return a});s.append(n);autoHover(n,its,card)},
163(s,x,card){const w=el('div','ofw');const its=words(x).slice(0,3).map(v=>{const d=el('div','ofl');d.textContent=v;w.append(d);return d});w.style.fontSize=Math.min(12,64/Math.max(...words(x).slice(0,3).map(v=>chars(v).length)))+'cqw';s.append(w);autoHover(w,its,card,1100)},
164(s,x,card){const w=el('div','flp');const ws=words(x);const cs=[0,1,2].map(i=>{const c=el('div','fc2');c.innerHTML='<div class="in"><div class="f"><b></b><small>PROJECT 0'+(i+1)+TL('</small></div><div class="b">查看專案 →</div></div>','</small></div><div class="b">View project →</div></div>');c.querySelector('.f').style.background=`linear-gradient(160deg,${GC[i]},${GC[(i+2)%5]})`;c.querySelector('b').textContent=ws[i%ws.length];w.append(c);return c});s.append(w);autoHover(w,cs,card,1400)},
165(s,x,card){const w=el('div','shw');const ws=words(x);const P=[['#9fd3ff','#ffe1b0','#4f7a6a','#264a3f','#fff6d8'],['#ffd9c2','#c9b6ff','#7b6ca8','#3f3566','#fff6e6'],['#1b1f4a','#4a2a6b','#2c2a55','#14122e','#f4f1d0']];
  const cs=P.map((p,i)=>{const c=el('figure','shp');c.innerHTML=`<div class="im3">${scene(...p)}</div><figcaption></figcaption>`;c.querySelector('figcaption').textContent=ws[i%ws.length];w.append(c);return c});s.append(w);autoHover(w,cs,card,1400)},
166(s,x,card){const l=el('div','abs dockw');const d=el('div','dock');const ic=[...Array(7)].map((_,i)=>{const e=el('i','dki');e.style.background=`linear-gradient(140deg,${GC[i%5]},${GC[(i+2)%5]})`;d.append(e);return e});l.append(d);s.append(l);
  vpointer(l,card,(px,py)=>{const r=d.getBoundingClientRect(),lr=l.getBoundingClientRect();const cy=r.top-lr.top+r.height/2,near=Math.abs(py-cy)<r.height*1.6;const R=l.offsetWidth*.18;
    ic.forEach(e=>{const cx=e.offsetLeft+e.offsetWidth/2+(d.offsetLeft);const k=near?Math.max(0,1-Math.abs(px-cx)/R):0;e.style.setProperty('--s',1+k*.9)})},(t,W,H)=>[W*(.5+.42*Math.sin(t*.8)),H*.62])},
167(s,x,card){const n=el('nav','npw');const pill=el('i','npl');n.append(pill);const its=words(x).slice(0,5).map(v=>{const a=el('span','npi');a.textContent=v;n.append(a);return a});s.append(n);let real=false,k=0;
  const go=i=>{const a=its[i];pill.style.width=a.offsetWidth+'px';pill.style.transform=`translateX(${a.offsetLeft}px)`;its.forEach(o=>o.classList.toggle('on',o===a))};
  its.forEach((a,i)=>a.addEventListener('pointerenter',()=>{real=true;go(i)}));n.addEventListener('pointerleave',()=>{real=false;go(0)});requestAnimationFrame(()=>go(0));card._timers.push(setInterval(()=>{if(!real)go(++k%its.length)},1000))},
168(s,x,card){const w=el('div','exp');const ws=words(x);const P=[['#9fd3ff','#ffe1b0','#4f7a6a','#264a3f','#fff6d8'],['#ffd9c2','#c9b6ff','#7b6ca8','#3f3566','#fff6e6'],['#1b1f4a','#4a2a6b','#2c2a55','#14122e','#f4f1d0'],['#ffb36b','#ff6b8b','#8a3f6e','#3b1f45','#fff3d6'],['#c9f0e6','#7fd1c7','#2f7d74','#16433f','#ffffff']];
  const ps=P.map((p,i)=>{const e=el('div','ep');e.innerHTML=scene(...p)+'<b></b>';e.querySelector('b').textContent=ws[i%ws.length];w.append(e);return e});s.append(w);autoHover(w,ps,card,1300)},
169(s,x,card){const w=el('div','ttw');const ws=words(x);const its=['?','i','↗'].map((g,i)=>{const b=el('span','tti');b.textContent=g;const t=el('span','tip');t.textContent=ws[i%ws.length];b.append(t);w.append(b);return b});s.append(w);autoHover(w,its,card,1200)},
170(s,x,card){x=x.replace(/ /g,'\u00a0');const t=split(x,Math.min(11,70/chars(x).length));t.classList.add('lw');s.append(t);const cs=[...t.querySelectorAll('.c')];
  const jump=c=>{c.classList.remove('j');void c.offsetWidth;c.classList.add('j')};cs.forEach(c=>{c.addEventListener('pointerenter',()=>jump(c));c.addEventListener('animationend',()=>c.classList.remove('j'))});
  let real=false;t.addEventListener('pointerenter',()=>real=true);t.addEventListener('pointerleave',()=>real=false);card._timers.push(setInterval(()=>{if(!real)cs.forEach((c,i)=>setTimeout(()=>jump(c),i*60))},2200))},
171(s,x,card){const b=el('button','bdr');b.innerHTML='<i class="t"></i><i class="r"></i><i class="b"></i><i class="l"></i><span></span>';b.querySelector('span').textContent=x;s.append(b);autoHover(b,[b],card,1600)},
172(s,x,card){cfx(s,card,{init:()=>({S:[...Array(320)].map(()=>({x:rnd(-1,1),y:rnd(-1,1),z:rnd(.05,1),pz:0})),v:.25,c:accRGB(s)}),
  frame:(c,W,H,t,dt,m,o)=>{o.v+=((m.in?1.4:.25)-o.v)*.05;c.fillStyle=`rgba(${BGD},.55)`;c.fillRect(0,0,W,H);const cx=W/2+(m.in?(m.x-W/2)*.25:0),cy=H/2+(m.in?(m.y-H/2)*.25:0),F=W*.45;
    o.S.forEach((p,i)=>{p.pz=p.z;p.z-=o.v*dt;if(p.z<=.02){p.x=rnd(-1,1);p.y=rnd(-1,1);p.z=1;p.pz=1}const sx=cx+p.x/p.z*F,sy=cy+p.y/p.z*F,px=cx+p.x/p.pz*F,py=cy+p.y/p.pz*F;
      c.strokeStyle=i%5?`rgba(255,255,255,${1-p.z})`:`rgba(${o.c},${1-p.z})`;c.lineWidth=(1-p.z)*2.2;c.beginPath();c.moveTo(px,py);c.lineTo(sx,sy);c.stroke()})}});
  const tx=T(x,Math.min(11,56/chars(x).length));tx.classList.add('cvt');s.append(tx)},
173(s,x,card){cfx(s,card,{init:(c,W,H)=>{c.fillStyle=`rgb(${BGD})`;c.fillRect(0,0,W,H);return{P:[...Array(700)].map(()=>({x:rnd(0,W),y:rnd(0,H),l:rnd(0,200)})),c:accRGB(s)}},
  frame:(c,W,H,t,dt,m,o)=>{c.fillStyle=`rgba(${BGD},.06)`;c.fillRect(0,0,W,H);c.lineWidth=1;const [mx,my]=demoPt(t,W,H,m),R=W*.18;
    o.P.forEach((p,i)=>{let a=(Math.sin(p.x*.012+t*.25)+Math.cos(p.y*.014-t*.18)+Math.sin((p.x+p.y)*.006))*Math.PI*.8;const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<R)a+=(1-d/R)*Math.PI*.9;
      const nx=p.x+Math.cos(a)*W*.0025,ny=p.y+Math.sin(a)*W*.0025;c.strokeStyle=i%3?`rgba(${o.c},.55)`:'rgba(255,255,255,.35)';c.beginPath();c.moveTo(p.x,p.y);c.lineTo(nx,ny);c.stroke();p.x=nx;p.y=ny;
      if(--p.l<0||p.x<0||p.x>W||p.y<0||p.y>H){p.x=rnd(0,W);p.y=rnd(0,H);p.l=rnd(100,260)}})}})},
174(s,x,card){cfx(s,card,{init:(c,W,H)=>({P:[...Array(90)].map(()=>({x:rnd(0,W),y:rnd(-H,H),vx:0,vy:rnd(.3,.8),r:rnd(.006,.013)*W,a:rnd(0,6.3),va:rnd(-1.5,1.5),ph:rnd(0,6.3)}))}),
  frame:(c,W,H,t,dt,m,o)=>{c.clearRect(0,0,W,H);const [mx,my]=demoPt(t,W,H,m);const wx=m.in?(m.x-m.px):Math.cos(t*.8)*2.2,wy=m.in?(m.y-m.py):Math.sin(t*1.6)*1.2;
    o.P.forEach(p=>{const d=Math.hypot(p.x-mx,p.y-my);if(d<W*.15){const k=1-d/(W*.15);p.vx+=wx*k*.08;p.vy+=wy*k*.05}p.vx*=.96;p.vy+=(.55-p.vy)*.02;
      p.x+=p.vx+Math.sin(t*1.3+p.ph)*.35;p.y+=p.vy*H*.004;p.a+=p.va*dt;if(p.y>H+20){p.y=-20;p.x=rnd(0,W)}if(p.x<-20)p.x=W+20;if(p.x>W+20)p.x=-20;
      c.save();c.translate(p.x,p.y);c.rotate(p.a);c.scale(1,.6+.4*Math.sin(t*2+p.ph));c.fillStyle='rgba(255,183,213,.9)';c.beginPath();c.ellipse(0,0,p.r,p.r*.62,0,0,7);c.fill();c.fillStyle='rgba(255,140,190,.9)';c.beginPath();c.ellipse(p.r*.35,0,p.r*.3,p.r*.2,0,0,7);c.fill();c.restore()})}})},
175(s,x,card){const CH=TL('零壹貳參肆伍陸柒捌玖甲乙丙丁戊己庚辛壬癸0123456789ABCDEF','ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789ABCDEF');cfx(s,card,{init:(c,W,H)=>{c.fillStyle=`rgb(${BGD})`;c.fillRect(0,0,W,H);const fs=W/38;return{fs,D:[...Array(Math.ceil(W/fs))].map(()=>rnd(-H/fs,0)),acc:0,c:accRGB(s)}},
  frame:(c,W,H,t,dt,m,o)=>{o.acc+=dt;if(o.acc<.055)return;o.acc=0;c.fillStyle=`rgba(${BGD},.12)`;c.fillRect(0,0,W,H);c.font=`700 ${o.fs}px ui-monospace,monospace`;c.textAlign='center';
    o.D.forEach((y,i)=>{const ch=CH[Math.floor(Math.random()*CH.length)],px=i*o.fs+o.fs/2,py=y*o.fs;c.fillStyle=`rgba(${o.c},.85)`;c.fillText(ch,px,py-o.fs);c.fillStyle='#fff';c.fillText(CH[Math.floor(Math.random()*CH.length)],px,py);
      o.D[i]=py>H&&Math.random()>.96?0:y+1})}})},
176(s,x,card){cfx(s,card,{init:(c,W,H,m)=>{const g=4,gw=Math.ceil(W/g),gh=Math.ceil(H/g),off=document.createElement('canvas');off.width=gw;off.height=gh;const oc=off.getContext('2d');
    return{g,gw,gh,off,oc,img:oc.createImageData(gw,gh),c:accRGB(s),B:[...Array(5)].map(()=>({x:rnd(.2,.8)*gw,y:rnd(.2,.8)*gh,vx:rnd(-12,12),vy:rnd(-9,9),r:rnd(.09,.14)*gh}))}},
  frame:(c,W,H,t,dt,m,o)=>{const{gw,gh,img,B}=o,d=img.data,[mx,my]=demoPt(t,W,H,m);B.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.x<b.r||b.x>gw-b.r)b.vx*=-1;if(b.y<b.r||b.y>gh-b.r)b.vy*=-1});
    const all=[...B,{x:mx/o.g,y:my/o.g,r:gh*.13}];const[R,G,Bc]=o.c;
    for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){let f=0;for(const b of all){const dx=x-b.x,dy=y-b.y;f+=b.r*b.r/(dx*dx+dy*dy+1)}const i=(y*gw+x)*4,k=Math.max(0,Math.min(1,(f-.9)*6));
      d[i]=21+(R-21)*k;d[i+1]=22+(G-22)*k;d[i+2]=26+(Bc-26)*k;d[i+3]=255}
    o.oc.putImageData(img,0,0);c.imageSmoothingEnabled=true;c.drawImage(o.off,0,0,W,H)}})},
177(s,x,card){cfx(s,card,{init:(c,W,H)=>{const off=document.createElement('canvas');off.width=W;off.height=H;const oc=off.getContext('2d');const fs=Math.min(H*.42,W*1.5/Math.max(2,chars(x).length));
    oc.font=`900 ${fs}px "Noto Sans TC",sans-serif`;oc.textAlign='center';oc.textBaseline='middle';oc.fillText(x,W/2,H/2);const px=oc.getImageData(0,0,W,H).data,gap=Math.max(3,Math.round(W/150)),P=[];
    for(let y=0;y<H;y+=gap)for(let xx=0;xx<W;xx+=gap)if(px[(y*W+xx)*4+3]>128)P.push({tx:xx,ty:y,x:rnd(0,W),y:rnd(0,H),vx:0,vy:0});return{P,gap,c:accRGB(s)}},
  frame:(c,W,H,t,dt,m,o)=>{c.clearRect(0,0,W,H);const [mx,my]=demoPt(t,W,H,m),R=W*.12,sz=o.gap*.7;
    o.P.forEach((p,i)=>{const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy)||1;if(d<R){const f=(1-d/R)*6;p.vx+=dx/d*f;p.vy+=dy/d*f}p.vx+=(p.tx-p.x)*.06;p.vy+=(p.ty-p.y)*.06;p.vx*=.82;p.vy*=.82;p.x+=p.vx;p.y+=p.vy;
      const off=Math.min(1,Math.hypot(p.x-p.tx,p.y-p.ty)/(W*.05));c.fillStyle=off>.15?`rgb(${o.c})`:'#fff';c.fillRect(p.x-sz/2,p.y-sz/2,sz,sz)})}})},
178(s,x,card){cfx(s,card,{init:(c,W,H)=>{const g=W/34,D=[];for(let y=g/2;y<H;y+=g)for(let xx=g/2;xx<W;xx+=g)D.push({ox:xx,oy:y,x:xx,y,vx:0,vy:0});return{D,g,c:accRGB(s)}},
  frame:(c,W,H,t,dt,m,o)=>{c.clearRect(0,0,W,H);const [mx,my]=demoPt(t,W,H,m),R=W*.14;
    o.D.forEach(p=>{const dx=p.ox-mx,dy=p.oy-my,d=Math.hypot(dx,dy)||1,k=Math.max(0,1-d/R);const tx=p.ox+dx/d*k*R*.45,ty=p.oy+dy/d*k*R*.45;p.vx+=(tx-p.x)*.15;p.vy+=(ty-p.y)*.15;p.vx*=.75;p.vy*=.75;p.x+=p.vx;p.y+=p.vy;
      c.fillStyle=k>.02?`rgba(${o.c},${.4+k*.6})`:'rgba(255,255,255,.22)';c.beginPath();c.arc(p.x,p.y,o.g*(.12+k*.22),0,7);c.fill()})}})},
179(s,x,card){cfx(s,card,{init:(c,W,H,m)=>{const g=2,gw=Math.ceil(W/g),gh=Math.ceil(H/g),base=document.createElement('canvas');base.width=gw;base.height=gh;const b=base.getContext('2d');
    const gr=b.createLinearGradient(0,0,gw,gh);gr.addColorStop(0,'#0f3d4c');gr.addColorStop(1,'#1d8a8a');b.fillStyle=gr;b.fillRect(0,0,gw,gh);b.strokeStyle='rgba(255,255,255,.08)';for(let i=0;i<gw;i+=8){b.beginPath();b.moveTo(i,0);b.lineTo(i,gh);b.stroke()}
    b.fillStyle='#fff';b.font=`900 ${Math.min(gh*.4,gw*1.4/Math.max(2,chars(x).length))}px "Noto Sans TC",sans-serif`;b.textAlign='center';b.textBaseline='middle';b.fillText(x,gw/2,gh/2);
    const out=document.createElement('canvas');out.width=gw;out.height=gh;const ocx=out.getContext('2d');
    const o={g,gw,gh,src:b.getImageData(0,0,gw,gh).data,out,ocx,img:ocx.createImageData(gw,gh),a:new Float32Array(gw*gh),b:new Float32Array(gw*gh),drop:0};
    m.click=(px,py)=>drop(o,px/g,py/g,90);return o},
  frame:(c,W,H,t,dt,m,o)=>{const{gw,gh}=o;if(m.in&&Math.hypot(m.x-m.px,m.y-m.py)>1)drop(o,m.x/o.g,m.y/o.g,40);else if(!m.in){o.drop+=dt;if(o.drop>.7){o.drop=0;drop(o,rnd(.15,.85)*gw,rnd(.2,.8)*gh,110)}}
    const A=o.a,B=o.b;for(let y=1;y<gh-1;y++)for(let x=1;x<gw-1;x++){const i=y*gw+x;B[i]=((A[i-1]+A[i+1]+A[i-gw]+A[i+gw])/2-B[i])*.965}o.a=B;o.b=A;
    const d=o.img.data,S=o.src,C=o.a;for(let y=1;y<gh-1;y++)for(let x=1;x<gw-1;x++){const i=y*gw+x,dx=(C[i-1]-C[i+1])*.12,dy=(C[i-gw]-C[i+gw])*.12;const sx=Math.min(gw-1,Math.max(0,x+dx|0)),sy=Math.min(gh-1,Math.max(0,y+dy|0)),j=(sy*gw+sx)*4,k=i*4,sh=dx*2;
      d[k]=S[j]+sh;d[k+1]=S[j+1]+sh;d[k+2]=S[j+2]+sh;d[k+3]=255}o.ocx.putImageData(o.img,0,0);c.drawImage(o.out,0,0,W,H)}});
  function drop(o,x,y,v){x|=0;y|=0;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const xx=x+i,yy=y+j;if(xx>0&&yy>0&&xx<o.gw-1&&yy<o.gh-1)o.a[yy*o.gw+xx]+=v*(1-Math.hypot(i,j)/3)}}},
180(s,x,card){const pr=el('div','scp');pr.innerHTML=TL('<small>恭喜你</small><b></b>','<small>You won</small><b></b>');pr.querySelector('b').textContent=x;s.append(pr);let real=0;
  const cv=cfx(s,card,{init:(c,W,H)=>{cover(c,W,H);return{lx:null,ly:null,cnt:0}},
    frame:(c,W,H,t,dt,m,o)=>{let px,py,on=false;if(m.down){px=m.x;py=m.y;on=true;real=Date.now()}else if(Date.now()-real>4000){const p=(t%7)/7;if(p<.7){const q=p/.7;px=W*(.12+.76*((q*5)%1));py=H*(.2+.6*q);on=true;if((q*5)%1<.04)o.lx=null}
        else if(p<.72){cv.style.opacity=0}else if(p>.95&&cv.style.opacity==='0'){cover(c,W,H);cv.style.opacity=1;o.lx=null}}
      if(on){c.globalCompositeOperation='destination-out';c.lineCap='round';c.lineWidth=W*.08;c.beginPath();c.moveTo(o.lx??px,o.ly??py);c.lineTo(px,py);c.stroke();c.globalCompositeOperation='source-over';o.lx=px;o.ly=py}else{o.lx=null;o.ly=null}
      if(m.down&&++o.cnt%20===0){const d=c.getImageData(0,0,c.canvas.width,c.canvas.height).data;let a=0,n=0;for(let i=3;i<d.length;i+=400){n++;if(d[i]>0)a++}if(a/n<.45){cv.style.opacity=0;setTimeout(()=>{cover(c,W,H);cv.style.opacity=1},2200)}}}});
  cv.classList.add('scr2');
  function cover(c,W,H){c.globalCompositeOperation='source-over';const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#b9bcc6');g.addColorStop(.5,'#e6e8ee');g.addColorStop(1,'#9fa3ad');c.fillStyle=g;c.fillRect(0,0,W,H);
    c.fillStyle='rgba(0,0,0,.35)';c.font=`800 ${W*.045}px "Noto Sans TC",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(TL('刮開看看 ✦','Scratch here ✦'),W/2,H/2)}},
181(s,x,card){let auto=0;cfx(s,card,{init:(c,W,H,m)=>{c.fillStyle=`rgb(${BGD})`;c.fillRect(0,0,W,H);const o={R:[],P:[]};m.click=(px,py)=>{auto=Date.now();launch(o,W,H,px,py)};return o},
  frame:(c,W,H,t,dt,m,o)=>{c.fillStyle=`rgba(${BGD},.2)`;c.fillRect(0,0,W,H);if(Date.now()-auto>2500&&Math.random()<dt*1.3)launch(o,W,H,rnd(.2,.8)*W,rnd(.15,.5)*H);
    o.R=o.R.filter(r=>{r.t+=dt/.7;const k=Math.min(1,r.t),e=1-(1-k)**3,y=r.sy+(r.ty-r.sy)*e,xx=r.sx+(r.tx-r.sx)*e;c.fillStyle=`hsl(${r.h},100%,80%)`;c.beginPath();c.arc(xx,y,2,0,7);c.fill();
      if(k>=1){for(let i=0;i<70;i++){const a=rnd(0,6.3),v=rnd(.5,1)*W*.006;o.P.push({x:r.tx,y:r.ty,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,h:r.h+rnd(-20,20)})}return false}return true});
    o.P=o.P.filter(p=>{p.vx*=.97;p.vy=p.vy*.97+W*.00009;p.x+=p.vx;p.y+=p.vy;p.l-=dt*.7;c.fillStyle=`hsla(${p.h},100%,65%,${p.l})`;c.beginPath();c.arc(p.x,p.y,1.8,0,7);c.fill();return p.l>0})}});
  function launch(o,W,H,tx,ty){o.R.push({sx:tx+rnd(-W*.05,W*.05),sy:H,tx,ty,t:0,h:rnd(0,360)})}},
182(s,x){const w=el('div','brw');w.append(T(x,Math.min(12,52/chars(x).length)));s.append(w)},
183(s,x){s.append(T(x,Math.min(12,60/chars(x).length)))},
184(s,x){const w=el('div','pnw');w.innerHTML=scene('#9fd3ff','#ffe1b0','#4f7a6a','#264a3f','#fff6d8');const t=T(x,Math.min(7,40/chars(x).length));t.classList.add('pnt');w.append(t);s.append(w)},
185(s,x){s.append(split(x.replace(/ /g,' '),Math.min(14,64/chars(x).length)))},
186(s,x){const t=T(x,Math.min(15,60/chars(x).length));t.classList.add('neo');s.append(t)},
187(s,x){const w=el('div','scb');w.innerHTML=`<div class="pc ph1" style="--r:-7deg;--d:0s">${scene('#9fd3ff','#ffe1b0','#4f7a6a','#264a3f','#fff6d8')}</div><div class="pc ph2" style="--r:6deg;--d:.28s">${scene('#ffd9c2','#c9b6ff','#7b6ca8','#3f3566','#fff6e6')}</div><i class="pc tape" style="--r:-14deg;--d:.56s"></i><i class="pc stk" style="--r:8deg;--d:.76s">★</i><b class="pc ttl" style="--r:-3deg;--d:.96s"></b>`;w.querySelector('.ttl').textContent=x;s.append(w)},
188(s,x){const w=el('div','mg');const sz=Math.min(13,60/chars(x).length);const a=T(x,sz),b=T(x,sz);a.classList.add('a');b.classList.add('b');w.append(a,b);s.append(w)},
189(s,x){const t=T(x,Math.min(12,48/chars(x).length));t.classList.add('spr');s.append(t)},
190(s,x){const t=T(x,Math.min(12,60/chars(x).length));t.classList.add('skt');s.append(t)},
191(s,x){const w=el('div','kbw');w.innerHTML=scene('#ffb36b','#ff6b8b','#8a3f6e','#3b1f45','#fff3d6');const t=T(x,Math.min(6,36/chars(x).length));t.classList.add('kbt');w.append(t);s.append(w)},
192(s,x){const w=el('div','lgw');w.innerHTML='<svg viewBox="0 0 60 60" class="lgm"><circle class="o" cx="30" cy="30" r="26"/><rect class="q" x="19" y="19" width="22" height="22" rx="3" transform="rotate(45 30 30)"/><circle class="d" cx="30" cy="30" r="4"/></svg>';const t=T(x,Math.min(8,44/chars(x).length));t.classList.add('lgt');w.append(t);s.append(w);const q=c=>w.querySelector(c);
  gsap.timeline({repeat:-1,repeatDelay:.4}).set(w,{opacity:1},0).fromTo(q('.o'),{drawSVG:'0%'},{drawSVG:'100%',duration:.9,ease:'power2.inOut'},0).fromTo(q('.q'),{drawSVG:'0%',fillOpacity:0},{drawSVG:'100%',duration:.7,ease:'power2.inOut'},.35)
    .fromTo(q('.d'),{scale:0,transformOrigin:'50% 50%'},{scale:1,duration:.5,ease:'back.out(3)'},'-=.1').to(q('.q'),{fillOpacity:1,duration:.4},'<').fromTo(t,{x:-12,opacity:0},{x:0,opacity:1,duration:.6,ease:'power3.out'},'-=.2').to(w,{opacity:0,duration:.5},'+=1.6')},
193(s){const n=34,w=el('div','wvf');w.innerHTML='<i class="pl">▶</i><svg viewBox="0 0 '+(n*6)+' 40" preserveAspectRatio="none">'+[...Array(n)].map((_,i)=>`<rect x="${i*6+1}" y="2" width="3.4" height="36" rx="1.7"/>`).join('')+'</svg><small>0:42</small>';s.append(w);
  gsap.to(w.querySelectorAll('rect'),{scaleY:'random(.12,1)',transformOrigin:'50% 50%',duration:'random(.22,.5)',ease:'sine.inOut',repeat:-1,yoyo:true,repeatRefresh:true,stagger:{each:.02,from:'random'}})},
194(s){const id='gs'+Math.random().toString(36).slice(2),P='M20,45 C20,10 70,10 80,45 S140,80 140,45 S100,10 80,45 S20,80 20,45 Z';
  s.insertAdjacentHTML('beforeend',`<svg class="gfl" viewBox="0 0 160 90"><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="160" y2="0" spreadMethod="repeat"><stop offset="0" stop-color="#7c5cff"/><stop offset=".33" stop-color="#00c8ff"/><stop offset=".66" stop-color="#ff4fd8"/><stop offset="1" stop-color="#7c5cff"/><animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="160 0" dur="2.4s" repeatCount="indefinite"/></linearGradient></defs><path class="base" d="${P}" stroke="url(#${id})"/><path class="cmt" d="${P}"/></svg>`)},
195(s){const id='lq'+Math.random().toString(36).slice(2),H='M50,88 C20,68 6,50 6,32 C6,18 17,8 30,8 C40,8 47,14 50,22 C53,14 60,8 70,8 C83,8 94,18 94,32 C94,50 80,68 50,88 Z',W='M0,10 C12.5,0 37.5,0 50,10 C62.5,20 87.5,20 100,10 C112.5,0 137.5,0 150,10 C162.5,20 187.5,20 200,10 L200,120 L0,120 Z';
  const w=el('div','lqw');w.innerHTML=`<svg viewBox="0 0 100 100"><defs><clipPath id="${id}"><path d="${H}"/></clipPath></defs><g clip-path="url(#${id})"><g class="lv"><path class="w1" d="${W}"/><path class="w2" d="${W}"/></g></g><path class="ol" d="${H}"/></svg><b>0%</b>`;s.append(w);const b=w.querySelector('b'),o={v:0};
  gsap.timeline({repeat:-1,repeatDelay:.5}).fromTo(w.querySelector('.lv'),{y:92},{y:12,duration:3,ease:'power1.inOut'},0).fromTo(o,{v:0},{v:100,duration:3,ease:'power1.inOut',onUpdate:()=>b.textContent=Math.round(o.v)+'%'},0).to({},{duration:.8})},
196(s){const B=[[40,.55],[115,.75],[200,.4],[290,.8],[335,.3]];s.insertAdjacentHTML('beforeend',`<svg class="rdr" viewBox="-50 -50 100 100"><circle r="44"/><circle r="30"/><circle r="16"/><path d="M-44,0H44M0,-44V44"/><g class="sw"><path d="M0,0 L0,-44 A44,44 0 0,1 31.1,-31.1 Z"/><path class="ed" d="M0,0 L31.1,-31.1"/><animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="3s" repeatCount="indefinite"/></g>${B.map(([a,r])=>{const rad=(a-90)*Math.PI/180;return `<circle class="bp" cx="${(Math.cos(rad)*r*44).toFixed(1)}" cy="${(Math.sin(rad)*r*44).toFixed(1)}" r="2.2" style="animation-delay:${(((a-45+360)%360)/360*3).toFixed(2)}s"/>`}).join('')}</svg>`)},
197(s,x){const V=[22,34,28,46,40,58,52,72],N=V.length,pts=V.map((v,i)=>[10+i*(140/(N-1)),80-v]);const d='M'+pts.map(p=>p.join(',')).join(' L');const id='ag'+Math.random().toString(36).slice(2);
  s.insertAdjacentHTML('beforeend',`<div class="lcw"><b></b><svg viewBox="0 0 160 90"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="s1"/><stop offset="1" class="s2"/></linearGradient></defs>${[20,40,60,80].map(y=>`<path class="gd" d="M10,${y}H150"/>`).join('')}<path class="ar" d="${d} L150,80 L10,80 Z" fill="url(#${id})"/><path class="ln" d="${d}"/>${pts.map(([cx,cy])=>`<circle class="pt" cx="${cx}" cy="${cy}" r="2.4"/>`).join('')}<text class="vl" x="${pts[N-1][0]-2}" y="${pts[N-1][1]-6}">+72%</text></svg></div>`);
  const w=s.querySelector('.lcw');w.querySelector('b').textContent=x;const q=c=>w.querySelector(c);
  gsap.timeline({repeat:-1,repeatDelay:.4}).set(w,{opacity:1},0).fromTo(q('.ln'),{drawSVG:'0%'},{drawSVG:'100%',duration:1.6,ease:'power1.inOut'},0).fromTo(w.querySelectorAll('.pt'),{scale:0,transformOrigin:'50% 50%'},{scale:1,duration:.35,ease:'back.out(3)',stagger:1.6/N},.05)
    .fromTo(q('.ar'),{opacity:0},{opacity:1,duration:.6},1.2).fromTo(q('.vl'),{opacity:0,y:4},{opacity:1,y:0,duration:.4},1.5).to(w,{opacity:0,duration:.5},'+=1.8')},
198(s,x){const V=[42,65,38,80,58,92],L=[TL('1月','Jan'),TL('2月','Feb'),TL('3月','Mar'),TL('4月','Apr'),TL('5月','May'),TL('6月','Jun')];const w=el('div','bcw');w.innerHTML='<b></b><div class="bars">'+V.map((v,i)=>`<div class="bc"><span>0</span><i style="height:${v}%"></i><em>${L[i]}</em></div>`).join('')+'</div>';w.querySelector('b').textContent=x;s.append(w);
  const tl=gsap.timeline({repeat:-1,repeatDelay:.4}).set(w,{opacity:1},0);w.querySelectorAll('.bc').forEach((c,i)=>{const o={v:0},sp=c.querySelector('span');tl.fromTo(c.querySelector('i'),{scaleY:0},{scaleY:1,duration:.8,ease:'back.out(1.6)'},i*.1).fromTo(o,{v:0},{v:V[i],duration:.8,ease:'power2.out',onUpdate:()=>sp.textContent=Math.round(o.v)},i*.1)});tl.to(w,{opacity:0,duration:.5},'+=1.8')},
199(s,x){const V=[42,28,18,12],Lb=[TL('搜尋','Search'),TL('社群','Social'),TL('直接','Direct'),TL('其他','Other')],C=['#ff7a2f','#7c5cff','#00c8ff','#ffd23f'];let acc=0;const seg=V.map((v,i)=>{const a=acc;acc+=v;return [a,acc,C[i]]});
  const w=el('div','dnw');w.innerHTML=`<div class="dn"><svg viewBox="0 0 100 100">${seg.map(([a,b,c])=>`<circle cx="50" cy="50" r="38" stroke="${c}"/>`).join('')}</svg><div class="dnc"><b>100%</b><span></span></div></div><ul>${V.map((v,i)=>`<li><i style="background:${C[i]}"></i>${Lb[i]}<em>${v}%</em></li>`).join('')}</ul>`;w.querySelector('.dnc span').textContent=x;s.append(w);
  const cs=w.querySelectorAll('circle'),tl=gsap.timeline({repeat:-1,repeatDelay:.4}).set(w,{opacity:1},0);seg.forEach(([a,b],i)=>tl.fromTo(cs[i],{drawSVG:`${a}% ${a}%`},{drawSVG:`${a+.6}% ${b-.6}%`,duration:.5+(b-a)/100,ease:'power2.inOut'},i?'-=.15':0));
  tl.fromTo(w.querySelectorAll('li'),{x:10,opacity:0},{x:0,opacity:1,stagger:.1,duration:.4},.4).to(w,{opacity:0,duration:.5},'+=1.8')},
200(s){s.insertAdjacentHTML('beforeend','<div class="geo"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/></svg><svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="2"/></svg><svg viewBox="0 0 24 24"><path d="M12 3 L21.5 20 H2.5 Z"/></svg></div>')},
201(s,x){const id='tb'+Math.random().toString(36).slice(2);s.insertAdjacentHTML('beforeend',`<svg width="0" height="0" style="position:absolute"><filter id="${id}" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.04" numOctaves="2" seed="3"><animate attributeName="baseFrequency" dur="6s" values="0.012 0.045;0.025 0.08;0.012 0.045" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" scale="20"><animate attributeName="scale" dur="3s" values="8;22;8" repeatCount="indefinite"/></feDisplacementMap></filter></svg>`);
  const t=T(x,Math.min(15,64/chars(x).length));t.classList.add('tbt');t.style.filter=`url(#${id})`;s.append(t)},
202(s,x){const ws=words(x);const f=lyPage(s);const pg=el('div','ly-pg');f.append(pg);const cur=el('div','ly-cur');for(let i=0;i<3;i++)cur.append(el('i'));f.append(cur);const bars=cur.children;let k=0;
  const paint=()=>{pg.innerHTML='<b></b><i class="ly-bl"></i><i class="ly-bl s"></i><div class="ly-gr"><i></i><i></i><i></i></div>';pg.querySelector('b').textContent=ws[k%ws.length];pg.querySelectorAll('.ly-gr i').forEach((e,i)=>e.style.background=GC[(k+i)%5])};paint();
  gsap.timeline({repeat:-1,repeatDelay:1.2,onRepeat:()=>{}}).fromTo(bars,{yPercent:-101},{yPercent:0,duration:.55,ease:'power3.inOut',stagger:.08},1.2).add(()=>{k++;paint()}).fromTo(bars,{yPercent:0},{yPercent:101,duration:.55,ease:'power3.inOut',stagger:.08},'+=.1').fromTo(pg.children,{y:12,opacity:0},{y:0,opacity:1,duration:.5,stagger:.06,ease:'power2.out'},'-=.3')},
203(s,x,card){const f=lyPage(s,true);const bt=el('button','ly-hb');bt.setAttribute('aria-label',TL('選單','Menu'));bt.innerHTML='<i></i><i></i><i></i>';const ov=el('nav','ly-ov');words(x).slice(0,4).forEach((v,i)=>{const a=el('span');a.textContent=v;a.style.setProperty('--i',i);ov.append(a)});f.append(ov,bt);
  let real=0;const tog=()=>f.classList.toggle('ly-open');bt.onclick=()=>{real=Date.now();tog()};card._timers.push(setInterval(()=>{if(Date.now()-real>4000)tog()},2200))},
204(s,x,card){const w=el('div','ly-dw');w.innerHTML='<nav class="ly-dr"><b>MENU</b></nav><div class="ly-ct"><div class="ly-cb"><i class="ly-hm"></i></div><b></b><i class="ly-bl"></i><i class="ly-bl s"></i><div class="ly-gr"><i></i><i></i></div></div>';const dr=w.querySelector('.ly-dr');words(x).slice(0,4).forEach(v=>{const a=el('span');a.textContent=v;dr.append(a)});
  w.querySelector('.ly-ct b').textContent=TL('首頁','Home');w.querySelectorAll('.ly-gr i').forEach((e,i)=>e.style.background=GC[i+1]);s.append(w);let real=0;w.querySelector('.ly-hm').onclick=()=>{real=Date.now();w.classList.toggle('ly-open')};
  card._timers.push(setInterval(()=>{if(Date.now()-real>4000)w.classList.toggle('ly-open')},2000))},
205(s,x,card){const f=lyPage(s);f.insertAdjacentHTML('beforeend',TL('<div class="ly-pg"><b>商品頁</b><i class="ly-bl"></i><i class="ly-bl s"></i><button class="ly-ob">開啟視窗</button></div><div class="ly-bd"></div><div class="ly-md"><b></b><i class="ly-bl"></i><i class="ly-bl s"></i><div class="ly-mb"><span>取消</span><span class="p">確定</span></div></div>','<div class="ly-pg"><b>Product</b><i class="ly-bl"></i><i class="ly-bl s"></i><button class="ly-ob">Open dialog</button></div><div class="ly-bd"></div><div class="ly-md"><b></b><i class="ly-bl"></i><i class="ly-bl s"></i><div class="ly-mb"><span>Cancel</span><span class="p">Confirm</span></div></div>'));f.querySelector('.ly-md b').textContent=x;
  let real=0;const ob=f.querySelector('.ly-ob');const tog=()=>f.classList.toggle('ly-open');ob.onclick=()=>{real=Date.now();tog()};f.querySelector('.ly-bd').onclick=()=>{real=Date.now();f.classList.remove('ly-open')};f.querySelectorAll('.ly-mb span').forEach(e=>e.onclick=()=>{real=Date.now();f.classList.remove('ly-open')});
  card._timers.push(setInterval(()=>{if(Date.now()-real>4000){if(!f.classList.contains('ly-open')){ob.classList.add('pr');setTimeout(()=>ob.classList.remove('pr'),160)}tog()}},1800))},
206(s,x,card){const ws=words(x);const w=el('div','ly-acc');const its=ws.slice(0,3).map(v=>{const it=el('div','ly-ai');it.innerHTML='<button><span></span><i></i></button><div class="ly-ab"><div><em></em><em class="s"></em></div></div>';it.querySelector('span').textContent=v;w.append(it);return it});s.append(w);let real=0,k=0;
  const open=i=>its.forEach((it,j)=>it.classList.toggle('on',j===i&&!it.classList.contains('on')));its.forEach((it,i)=>it.querySelector('button').onclick=()=>{real=Date.now();open(i)});
  card._timers.push(setInterval(()=>{if(Date.now()-real>4000)open(k++%3)},1600))},
207(s,x,card){const ws=words(x).slice(0,3);const w=el('div','ly-tabs');w.innerHTML='<div class="ly-th"><i class="ly-ti"></i></div><div class="ly-tp"></div>';const th=w.firstChild,tp=w.lastChild;const hs=ws.map(v=>{const b=el('button');b.textContent=v;th.append(b);return b});s.append(w);let cur=0,real=0;
  const panel=i=>{const p=el('div','ly-pn');p.innerHTML='<b></b><i class="ly-bl"></i><i class="ly-bl s"></i><div class="ly-gr"><i></i><i></i><i></i></div>';p.querySelector('b').textContent=ws[i]+TL(' 的內容',' content');p.querySelectorAll('.ly-gr i').forEach((e,j)=>e.style.background=GC[(i+j)%5]);return p};
  tp.append(panel(0));const ind=th.querySelector('.ly-ti');const mv=i=>{ind.style.width=hs[i].offsetWidth+'px';ind.style.transform=`translateX(${hs[i].offsetLeft}px)`;hs.forEach((h,j)=>h.classList.toggle('on',j===i))};requestAnimationFrame(()=>mv(0));
  const go=i=>{if(i===cur)return;const d=i>cur?1:-1;const old=tp.firstChild,nw=panel(i);tp.append(nw);gsap.to(old,{xPercent:-30*d,opacity:0,duration:.35,ease:'power2.in',onComplete:()=>old.remove()});gsap.fromTo(nw,{xPercent:30*d,opacity:0},{xPercent:0,opacity:1,duration:.45,ease:'power3.out',delay:.15});mv(i);cur=i};
  hs.forEach((h,i)=>h.onclick=()=>{real=Date.now();go(i)});card._timers.push(setInterval(()=>{if(Date.now()-real>4000)go((cur+1)%hs.length)},1700))},
208(s,x,card){const cats=words(x).slice(0,3);const w=el('div','ly-fw');w.innerHTML='<div class="ly-fc"></div><div class="ly-fg"></div>';const fc=w.firstChild,fg=w.lastChild;const all=[TL('全部','All'),...cats];const chs=all.map(v=>{const b=el('button');b.textContent=v;fc.append(b);return b});
  const tiles=[...Array(9)].map((_,i)=>{const t=el('div','ly-ft');t.dataset.c=cats[i%cats.length];t.style.background=`linear-gradient(140deg,${GC[i%3]},${GC[(i%3)+2]})`;t.innerHTML='<span></span>';t.querySelector('span').textContent=cats[i%cats.length];fg.append(t);return t});s.append(w);let k=0,real=0;
  const go=i=>{chs.forEach((b,j)=>b.classList.toggle('on',j===i));const st=Flip.getState(tiles);tiles.forEach(t=>t.style.display=(i===0||t.dataset.c===all[i])?'':'none');Flip.from(st,{duration:.6,ease:'power2.inOut',scale:true,absolute:true,onEnter:e=>gsap.fromTo(e,{opacity:0,scale:.6},{opacity:1,scale:1,duration:.5}),onLeave:e=>gsap.to(e,{opacity:0,scale:.6,duration:.4})})};
  chs.forEach((b,i)=>b.onclick=()=>{real=Date.now();go(i)});go(0);card._timers.push(setInterval(()=>{if(Date.now()-real>4000)go(++k%all.length)},1900))},
209(s,x,card){const w=el('div','ly-bn');const ws=words(x);const L=[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]];const tiles=L.map(([c,r],i)=>{const t=el('div','ly-bt');t.style.gridArea=`${r+1}/${c+1}`;t.style.background=i%2?'#22242b':`linear-gradient(140deg,${GC[i%5]},${GC[(i+1)%5]})`;t.innerHTML='<b></b>';t.querySelector('b').textContent=ws[i%ws.length];w.append(t);return t});s.append(w);let real=false,k=0;
  const big=i=>{const c=['1fr','1fr','1fr'],r=['1fr','1fr'];if(i!=null){c[L[i][0]]='2.4fr';r[L[i][1]]='1.8fr'}w.style.gridTemplateColumns=c.join(' ');w.style.gridTemplateRows=r.join(' ');tiles.forEach((t,j)=>t.classList.toggle('on',j===i))};
  tiles.forEach((t,i)=>t.addEventListener('pointerenter',()=>{real=true;big(i)}));w.addEventListener('pointerleave',()=>{real=false;big(null)});card._timers.push(setInterval(()=>{if(!real)big(k++%7<6?(k-1)%7:null)},1400))},
210(s,x){const ws=words(x).slice(0,3);const sc=el('div','scr nopad ly-sp');const P=[['#9fd3ff','#ffe1b0','#4f7a6a','#264a3f','#fff6d8'],['#ffd9c2','#c9b6ff','#7b6ca8','#3f3566','#fff6e6'],['#1b1f4a','#4a2a6b','#2c2a55','#14122e','#f4f1d0']];
  sc.innerHTML='<div class="ly-sl"><div class="ly-si"></div></div><div class="ly-sr"></div>';const si=sc.querySelector('.ly-si'),sr=sc.querySelector('.ly-sr');const ims=P.map((p,i)=>{const d=el('div','ly-im'+(i?'':' on'));d.innerHTML=scene(...p);si.append(d);return d});
  ws.forEach((v,i)=>{const sec=el('section');sec.innerHTML=`<small>0${i+1}</small><b></b><i class="ly-bl"></i><i class="ly-bl s"></i>`;sec.querySelector('b').textContent=v;sr.append(sec);ScrollTrigger.create({trigger:sec,scroller:sc,start:'top 55%',end:'bottom 55%',onToggle:t=>{if(t.isActive)ims.forEach((m,j)=>m.classList.toggle('on',j===i))}})});s.append(sc);autoScroll(sc)},
211(s,x){const sc=el('div','scr nopad');const c=el('div','ly-art');c.innerHTML='<b></b>'+[...Array(14)].map((_,i)=>`<i class="ly-bl${i%3===2?' s':''}"></i>`).join('');c.querySelector('b').textContent=x;sc.append(c);s.append(sc);
  const btn=el('button','ly-top');btn.setAttribute('aria-label',TL('回到頂部','Back to top'));btn.innerHTML='<svg viewBox="0 0 40 40"><circle class="tr" cx="20" cy="20" r="17"/><circle class="pr" cx="20" cy="20" r="17"/></svg><span>↑</span>';s.append(btn);
  gsap.fromTo(btn.querySelector('.pr'),{drawSVG:'0%'},{drawSVG:'100%',ease:'none',scrollTrigger:{scroller:sc,start:0,end:'max',scrub:true,onUpdate:t=>btn.classList.toggle('on',t.progress>.12)}});
  btn.onclick=()=>gsap.to(sc,{scrollTop:0,duration:.8,ease:'power3.inOut'});autoScroll(sc,btn)},
212(s,x,card){const ws=words(x);const w=el('div','kd-car');const cs=[...Array(5)].map((_,i)=>{const c=el('div','kd-cc');c.style.background=`linear-gradient(150deg,${GC[i%5]},${GC[(i+2)%5]})`;c.innerHTML='<small>0'+(i+1)+'</small><b></b>';c.querySelector('b').textContent=ws[i%ws.length];w.append(c);return c});
  const nav=el('div','kd-nav');nav.innerHTML=TL('<button aria-label="上一張">‹</button><span></span><button aria-label="下一張">›</button>','<button aria-label="Previous">‹</button><span></span><button aria-label="Next">›</button>');const dots=nav.querySelector('span');cs.forEach(()=>dots.append(el('i')));s.append(w,nav);let cur=0,real=0;
  const lay=()=>cs.forEach((c,i)=>{let o=i-cur;if(o>2)o-=5;if(o<-2)o+=5;c.style.transform=`translateX(${o*58}%) scale(${1-Math.abs(o)*.18})`;c.style.zIndex=10-Math.abs(o);c.style.opacity=Math.abs(o)>1?.25:Math.abs(o)?.6:1;dots.children[i].classList.toggle('on',i===cur)});
  const go=d=>{cur=(cur+d+5)%5;lay()};const [pv,nx]=nav.querySelectorAll('button');pv.onclick=()=>{real=Date.now();go(-1)};nx.onclick=()=>{real=Date.now();go(1)};cs.forEach((c,i)=>c.onclick=()=>{real=Date.now();cur=i;lay()});lay();
  card._timers.push(setInterval(()=>{if(Date.now()-real>4000)go(1)},1700))},
213(s,x,card){const ws=words(x);const w=el('div','kd-sw');let order=[...Array(4)].map((_,i)=>{const c=el('div','kd-sc');c.style.background=`linear-gradient(160deg,${GC[i%5]},${GC[(i+3)%5]})`;c.innerHTML=TL('<em class="y">喜歡</em><em class="n">略過</em><b></b>','<em class="y">LIKE</em><em class="n">SKIP</em><b></b>');c.querySelector('b').textContent=ws[i%ws.length];w.append(c);return c});s.append(w);let idle=0,dr;
  const stack=()=>{order.forEach((c,i)=>{const k=order.length-1-i;gsap.to(c,{x:0,y:k*-2.4+'%',scale:1-k*.05,rotation:0,duration:.4,ease:'power3.out',overwrite:true});c.style.zIndex=i;gsap.set(c.querySelectorAll('em'),{opacity:0})});bind()};
  const fly=(c,dir)=>{gsap.to(c,{x:dir*w.offsetWidth*1.4,rotation:dir*25,duration:.45,ease:'power2.in',onComplete:()=>{order=[c,...order.filter(o=>o!==c)];w.prepend(c);gsap.set(c,{x:0,rotation:0});stack()}})};
  const bind=()=>{dr&&dr.kill();const top=order[order.length-1];dr=Draggable.create(top,{type:'x,y',onPress(){idle=Date.now()+4000},onDrag(){gsap.set(top,{rotation:this.x*.06});gsap.set(top.querySelector('.y'),{opacity:Math.max(0,this.x/80)});gsap.set(top.querySelector('.n'),{opacity:Math.max(0,-this.x/80)})},onRelease(){if(Math.abs(this.x)>w.offsetWidth*.25)fly(top,Math.sign(this.x));else stack()}})[0]};
  card._kill.push(()=>dr&&dr.kill());stack();let dir=1;card._timers.push(setInterval(()=>{if(Date.now()<idle)return;const top=order[order.length-1];gsap.timeline().to(top,{x:dir*w.offsetWidth*.18,rotation:dir*8,duration:.35,ease:'power2.out'}).to(top.querySelector(dir>0?'.y':'.n'),{opacity:1,duration:.2},'<').add(()=>fly(top,dir),'+=.25');dir*=-1},2300))},
214(s,x,card){const ws=words(x);const w=el('div','kd-st');const cs=[...Array(5)].map((_,i)=>{const c=el('div','kd-sk');c.style.setProperty('--i',i-2);c.style.background=`linear-gradient(160deg,${GC[i%5]},${GC[(i+2)%5]})`;c.innerHTML='<b></b>';c.querySelector('b').textContent=ws[i%ws.length];w.append(c);return c});s.append(w);autoHover(w,[w],card,1500)},
215(s,x,card){const P=[[290,2900],[590,5900],[990,9900]],N=words(x);const w=el('div','kd-pr');w.innerHTML=TL('<div class="kd-tg"><i></i><span class="on">月付</span><span>年付 <em>省 17%</em></span></div><div class="kd-pl"></div>','<div class="kd-tg"><i></i><span class="on">Monthly</span><span>Yearly <em>−17%</em></span></div><div class="kd-pl"></div>');const pl=w.querySelector('.kd-pl'),tg=w.querySelector('.kd-tg');
  const cs=P.map((p,i)=>{const c=el('div','kd-pc'+(i===1?' hot':''));c.innerHTML=(i===1?TL('<small>推薦</small>','<small>Popular</small>'):'')+'<b></b><div class="kd-pv">NT$<strong>'+p[0]+TL('</strong><span>/月</span></div><i></i><i class="s"></i>','</strong><span>/mo</span></div><i></i><i class="s"></i>');c.querySelector('b').textContent=N[i%N.length];pl.append(c);return c});s.append(w);let yr=false,real=0;
  const set=y=>{yr=y;tg.classList.toggle('yr',y);tg.querySelectorAll('span').forEach((e,i)=>e.classList.toggle('on',i===(y?1:0)));cs.forEach((c,i)=>{const st=c.querySelector('strong'),o={v:+st.textContent};gsap.to(o,{v:P[i][y?1:0],duration:.6,ease:'power2.out',onUpdate:()=>st.textContent=Math.round(o.v)});c.querySelector('.kd-pv span').textContent=y?TL('/年','/yr'):TL('/月','/mo');gsap.fromTo(c,{y:0},{y:-4,duration:.2,yoyo:true,repeat:1,delay:i*.06})})};
  tg.onclick=()=>{real=Date.now();set(!yr)};card._timers.push(setInterval(()=>{if(Date.now()-real>4000)set(!yr)},2200))},
216(s,x,card){const ws=words(x);const g=el('div','kd-xg');const cs=[...Array(4)].map((_,i)=>{const c=el('div','kd-xc');c.innerHTML='<i class="kd-xi"></i><b></b><div class="kd-xd"><em></em><em></em><em class="s"></em></div>';c.querySelector('.kd-xi').style.background=`linear-gradient(140deg,${GC[i%5]},${GC[(i+2)%5]})`;c.querySelector('b').textContent=ws[i%ws.length];g.append(c);return c});s.append(g);let open=null,real=0,k=0;
  const tog=c=>{const st=Flip.getState(cs);if(open){open.classList.remove('big');g.classList.remove('has');open=open===c?null:c}else open=c;if(open){open.classList.add('big');g.classList.add('has')}Flip.from(st,{duration:.6,ease:'power3.inOut',absolute:true,nested:true});if(open)gsap.fromTo(open.querySelectorAll('.kd-xd em'),{opacity:0,y:8},{opacity:1,y:0,stagger:.06,delay:.35,duration:.35})};
  cs.forEach(c=>c.onclick=()=>{real=Date.now();tog(c)});card._timers.push(setInterval(()=>{if(Date.now()-real<4000)return;tog(open?open:cs[k++%4])},1600))},
217(s,x){const ws=words(x);const w=el('div','kd-wall');for(let r=0;r<2;r++){const row=el('div','kd-row'+(r?' kd-rv':''));const tr=el('div','kd-tr');const mk=()=>ws.map((v,i)=>{const c=el('div','kd-wc');c.innerHTML='<i></i><span><b></b><em></em><em class="s"></em></span>';c.querySelector('i').style.background=GC[(i+r*2)%5];c.querySelector('b').textContent=v;return c});[...mk(),...mk()].forEach(c=>tr.append(c));row.append(tr);w.append(row)}s.append(w)},
218(s,x,card){const Q=[TL('用了之後，整個團隊的溝通效率都提升了。','Our whole team communicates better since we started using it.'),TL('介面直覺又好看，客戶一看就懂。','Intuitive and beautiful. Clients get it at a glance.'),TL('終於找到一個不用教就會用的工具！','Finally, a tool nobody needs training for!')];const ws=words(x);const w=el('div','kd-ts');w.innerHTML='<div class="kd-q"></div><div class="kd-av"></div><div class="kd-pb"><i></i></div>';const q=w.querySelector('.kd-q'),av=w.querySelector('.kd-av'),pb=w.querySelector('.kd-pb i');
  const as=Q.map((_,i)=>{const a=el('button','kd-a');a.style.background=GC[i+1];a.setAttribute('aria-label',ws[i%ws.length]);av.append(a);return a});s.append(w);let cur=-1,real=0;
  const go=i=>{cur=i;const old=q.firstChild;const n=el('div','kd-qi');n.innerHTML='<p></p><b></b>';n.querySelector('p').textContent='「'+Q[i]+'」';n.querySelector('b').textContent='— '+ws[i%ws.length];q.append(n);if(old)gsap.to(old,{y:-14,opacity:0,duration:.35,onComplete:()=>old.remove()});gsap.fromTo(n,{y:14,opacity:0},{y:0,opacity:1,duration:.5,delay:.15,ease:'power3.out'});as.forEach((a,j)=>a.classList.toggle('on',j===i));gsap.fromTo(pb,{scaleX:0},{scaleX:1,duration:2.6,ease:'none',overwrite:true})};
  as.forEach((a,i)=>a.onclick=()=>{real=Date.now();go(i)});go(0);card._timers.push(setInterval(()=>{if(Date.now()-real>4000)go((cur+1)%Q.length)},2600))},
219(s){const H=[[14,9,12],[10,13,8],[12,8,11]];const w=el('div','kd-ms');const items=[];H.forEach((col,ci)=>{const c=el('div','kd-mc');col.forEach((h,ri)=>{const it=el('i');it.style.height=h+'cqw';it.style.background=`linear-gradient(150deg,${GC[(ci+ri)%5]},${GC[(ci+ri+2)%5]})`;c.append(it);items.push([it,ri,ci])});w.append(c)});s.append(w);
  const ord=items.sort((a,b)=>a[1]-b[1]||a[2]-b[2]).map(a=>a[0]);gsap.timeline({repeat:-1,repeatDelay:.4}).fromTo(ord,{y:-30,opacity:0,rotation:()=>gsap.utils.random(-6,6)},{y:0,opacity:1,rotation:0,duration:.6,ease:'back.out(1.4)',stagger:.09}).to(ord,{opacity:0,y:10,duration:.4,stagger:.03},'+=1.6')},
220(s,x,card){const ws=words(x);const w=el('div','kd-fd');const cs=[...Array(4)].map((_,i)=>{const c=el('div','kd-fc');c.innerHTML='<i></i><b></b><em></em>';c.querySelector('i').style.background=`linear-gradient(140deg,${GC[i%5]},${GC[(i+2)%5]})`;c.querySelector('b').textContent=ws[i%ws.length];w.append(c);return c});s.append(w);autoHover(w,cs,card,1300)},
221(s,x,card){const w=el('div','kd-shop');w.innerHTML=TL('<div class="kd-cart"><svg viewBox="0 0 24 24"><path d="M3 4h2l2.4 11h10.8L21 7H7"/><circle cx="9.5" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/></svg><em>0</em></div><div class="kd-prd"><i class="kd-img"></i><b></b><span>NT$ 1,280</span><button>加入購物車</button></div>','<div class="kd-cart"><svg viewBox="0 0 24 24"><path d="M3 4h2l2.4 11h10.8L21 7H7"/><circle cx="9.5" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/></svg><em>0</em></div><div class="kd-prd"><i class="kd-img"></i><b></b><span>$42</span><button>Add to cart</button></div>');w.querySelector('.kd-prd b').textContent=x;s.append(w);
  const cart=w.querySelector('.kd-cart'),badge=cart.querySelector('em'),img=w.querySelector('.kd-img'),bt=w.querySelector('button');let n=0,real=0;
  const add=()=>{const wr=w.getBoundingClientRect(),ir=img.getBoundingClientRect(),cr=cart.getBoundingClientRect();const d=el('i','kd-fly');d.style.background=getComputedStyle(img).background;w.append(d);const sx=ir.left-wr.left+ir.width/2,sy=ir.top-wr.top+ir.height/2,ex=cr.left-wr.left+cr.width/2,ey=cr.top-wr.top+cr.height/2;
    gsap.set(d,{x:sx,y:sy,xPercent:-50,yPercent:-50,scale:1});gsap.to(d,{x:ex,duration:.75,ease:'power1.in'});gsap.to(d,{y:ey,duration:.75,ease:'back.in(2.2)'});gsap.to(d,{scale:.15,duration:.75,ease:'power2.in',onComplete:()=>{d.remove();badge.textContent=++n;gsap.fromTo(cart,{scale:1},{scale:1.25,duration:.15,yoyo:true,repeat:1});gsap.fromTo(badge,{scale:.4},{scale:1,duration:.4,ease:'back.out(3)'})}});
    gsap.fromTo(bt,{scale:1},{scale:.92,duration:.1,yoyo:true,repeat:1})};
  bt.onclick=()=>{real=Date.now();add()};card._timers.push(setInterval(()=>{if(Date.now()-real>4000)add()},2400))},
222(s,x){s.append(el('div','abs bga-grd'),el('div','abs bga-grain'),T(x,Math.min(12,56/chars(x).length)))},
223(s,x){const w=el('div','abs bga-hz');w.innerHTML='<i class="bga-sun"></i><div class="bga-floor"></div>';s.append(w);const t=T(x,Math.min(11,52/chars(x).length));t.classList.add('bga-ht');s.append(t)},
224(s,x){const w=el('div','abs bga-bk');for(let i=0;i<16;i++){const b=el('i');const z=rnd(5,16);b.style.cssText=`--z:${z}cqw;left:${rnd(-5,95)}%;--d:${rnd(7,14).toFixed(1)}s;--dl:${-rnd(0,14).toFixed(1)}s;--o:${rnd(.25,.7).toFixed(2)};--dx:${rnd(-8,8).toFixed(1)}cqw;background:${i%3?'var(--a)':GC[i%5]}`;w.append(b)}s.append(w,T(x,Math.min(12,56/chars(x).length)))},
225(s,x){const w=el('div','abs bga-pr');for(let i=0;i<4;i++){const r=el('i');r.style.animationDelay=(-i).toFixed(1)+'s';w.append(r)}w.append(el('b'));s.append(w);const t=T(x,Math.min(9,44/chars(x).length));t.classList.add('bga-pt');s.append(t)},
226(s,x){s.append(el('div','abs bga-ray'),el('div','abs bga-rg'),T(x,Math.min(12,56/chars(x).length)))},
227(s,x,card){cfx(s,card,{init:(c,W,H)=>({S:[...Array(220)].map(()=>({x:rnd(0,W),y:rnd(0,H),r:rnd(.3,1.5),z:rnd(.2,1),p:rnd(0,6.3),f:rnd(.6,2.4)})),sh:null,next:1,c:accRGB(s),ox:0,oy:0}),
  frame:(c,W,H,t,dt,m,o)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,`rgb(${BGD})`);g.addColorStop(1,`rgba(${o.c},.18)`);c.fillStyle=`rgb(${BGD})`;c.fillRect(0,0,W,H);c.fillStyle=g;c.fillRect(0,0,W,H);
    const tx=m.in?(m.x/W-.5)*-W*.04:0,ty=m.in?(m.y/H-.5)*-H*.04:0;o.ox+=(tx-o.ox)*.06;o.oy+=(ty-o.oy)*.06;
    o.S.forEach(p=>{const a=.35+.65*(.5+.5*Math.sin(t*p.f+p.p));const X=(p.x+o.ox*p.z+W)%W,Y=(p.y+o.oy*p.z+H)%H;c.fillStyle=`rgba(255,255,255,${a*p.z})`;c.beginPath();c.arc(X,Y,p.r*(.7+p.z*.6),0,7);c.fill();
      if(p.r>1.35&&a>.9){c.strokeStyle=`rgba(255,255,255,${(a-.9)*4*p.z})`;c.lineWidth=.6;c.beginPath();c.moveTo(X-p.r*4,Y);c.lineTo(X+p.r*4,Y);c.moveTo(X,Y-p.r*4);c.lineTo(X,Y+p.r*4);c.stroke()}});
    o.next-=dt;if(!o.sh&&o.next<0)o.sh={x:rnd(W*.2,W),y:rnd(0,H*.4),l:0};
    if(o.sh){const q=o.sh;q.l+=dt*1.6;const L=W*.22,px=q.x-q.l*W*.5,py=q.y+q.l*W*.25;const gr=c.createLinearGradient(px,py,px+L,py-L/2);gr.addColorStop(0,`rgba(${o.c},${Math.max(0,1-q.l)})`);gr.addColorStop(1,'rgba(255,255,255,0)');c.strokeStyle=gr;c.lineWidth=1.6;c.beginPath();c.moveTo(px,py);c.lineTo(px+L,py-L/2);c.stroke();if(q.l>1){o.sh=null;o.next=rnd(1.5,3.5)}}}});
  const tx=T(x,Math.min(11,52/chars(x).length));tx.classList.add('cvt');s.append(tx)},
228(s,x,card){const w=el('div','abs bga-dp');const L=[[.15,7,'o'],[.45,5,'s'],[1,4,'r']].map(([k,n,cl],li)=>{const l=el('div','abs bga-dl');l._k=k;for(let i=0;i<n;i++){const e=el('i','bga-'+cl);e.style.cssText=`left:${(i+.5)/n*100+rnd(-8,8)}%;top:${rnd(10,85)}%;--z:${(li+1)*3+rnd(0,3)}cqw;background:${cl==='r'?'transparent':li===1?'var(--a)':GC[(i+li)%5]}`;l.append(e)}w.append(l);return l});
  const t=T(x,Math.min(12,56/chars(x).length));t.classList.add('bga-dt');w.insertBefore(t,L[2]);s.append(w);
  vpointer(w,card,(px,py)=>{const W=w.offsetWidth,H=w.offsetHeight,dx=px/W-.5,dy=py/H-.5;L.forEach(l=>l.style.transform=`translate(${-dx*l._k*14}cqw,${-dy*l._k*9}cqw)`);t.style.transform=`translate(${-dx*3}cqw,${-dy*2}cqw)`})},
229(s,x,card){cfx(s,card,{init:()=>({c:accRGB(s)}),
  frame:(c,W,H,t,dt,m,o)=>{c.fillStyle=`rgb(${BGD})`;c.fillRect(0,0,W,H);const N=26,[mx,my]=demoPt(t,W,H,m),R=W*.16;
    for(let j=0;j<N;j++){const by=H*(.08+j/N*.9),k=j/N;c.strokeStyle=j%6===3?`rgba(${o.c},.9)`:`rgba(255,255,255,${.12+k*.3})`;c.lineWidth=j%6===3?1.6:1;c.beginPath();
      for(let i=0;i<=80;i++){const X=i/80*W;let y=by+Math.sin(X*.011+t*.7+j*.35)*H*.025+Math.sin(X*.004-t*.4+j*.2)*H*.04;const d=X-mx,dy=by-my,g=Math.exp(-(d*d+dy*dy)/(2*R*R));y-=g*H*.09;i?c.lineTo(X,y):c.moveTo(X,y)}c.stroke()}}});
  const tx=T(x,Math.min(11,52/chars(x).length));tx.classList.add('cvt');s.append(tx)},
230(s,x){const w=el('div','abs bga-fs');const K=['c','q','t','ring','c','q','t','ring','c','plus','q','plus'];const es=K.map((k,i)=>{const e=el('i','bga-'+k);e.style.cssText=`left:${rnd(4,90)}%;top:${rnd(6,82)}%;--z:${rnd(3,7)}cqw;color:${i%3?'var(--a)':GC[i%5]}`;w.append(e);return e});s.append(w,T(x,Math.min(12,56/chars(x).length)));
  es.forEach(e=>{gsap.to(e,{x:'random(-40,40)',y:'random(-30,30)',rotation:'random(-120,120)',duration:'random(3,6)',ease:'sine.inOut',repeat:-1,yoyo:true,repeatRefresh:true});gsap.from(e,{scale:0,opacity:0,duration:.8,ease:'back.out(2)',delay:rnd(0,.8)})})},
231(s,x,card){const b=bxBtn('bx-3d',x);s.append(b);bxDemo(b,card,()=>{b.classList.add('dn');setTimeout(()=>b.classList.remove('dn'),180)},1600)},
232(s,x,card){const b=bxBtn('bx-jl',x);s.append(b);const go=()=>{b.classList.remove('go');void b.offsetWidth;b.classList.add('go')};b.addEventListener('click',go);b.addEventListener('animationend',()=>b.classList.remove('go'));bxDemo(b,card,go,1800)},
233(s,x,card){const b=bxBtn('bx-rp',x);s.append(b);const rip=(px,py)=>{const r=el('i');const W=b.offsetWidth,H=b.offsetHeight,d=Math.hypot(Math.max(px,W-px),Math.max(py,H-py))*2;r.style.cssText=`left:${px}px;top:${py}px;width:${d}px;height:${d}px`;b.append(r);r.addEventListener('animationend',()=>r.remove())};
  b.addEventListener('pointerdown',e=>{const r=b.getBoundingClientRect();rip(e.clientX-r.left,e.clientY-r.top)});bxDemo(b,card,()=>rip(rnd(.15,.85)*b.offsetWidth,rnd(.2,.8)*b.offsetHeight),1100)},
234(s,x,card){const w=el('div','bx-sl');w.innerHTML='<span class="bx-st"></span><i class="bx-sf"></i><b class="bx-kn">'+'<svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg></b>';w.querySelector('.bx-st').textContent=x;w.style.fontSize=Math.min(4.2,36/chars(x).length)+'cqw';s.append(w);
  const kn=w.querySelector('.bx-kn'),fill=w.querySelector('.bx-sf'),st=w.querySelector('.bx-st');let idle=0,done=false;const max=()=>w.offsetWidth-kn.offsetWidth-w.offsetHeight*.16;
  const upd=v=>{fill.style.width=v+kn.offsetWidth+'px';st.style.opacity=1-v/max()*1.4};
  const finish=()=>{done=true;w.classList.add('ok');st.textContent=TL('完成 ✓','Done ✓');st.style.opacity=1;setTimeout(()=>{w.classList.remove('ok');st.textContent=x;gsap.to(kn,{x:0,duration:.5,ease:'power3.out',onUpdate:()=>upd(gsap.getProperty(kn,'x')),onComplete:()=>done=false})},1400)};
  const dr=Draggable.create(kn,{type:'x',bounds:{minX:0,maxX:max()},onPress(){idle=Date.now()+5000;if(!done)gsap.killTweensOf(kn);this.applyBounds({minX:0,maxX:max()})},onDrag(){upd(this.x)},onRelease(){if(this.x>max()*.85){gsap.to(kn,{x:max(),duration:.15,onUpdate:()=>upd(gsap.getProperty(kn,'x')),onComplete:finish})}else gsap.to(kn,{x:0,duration:.45,ease:'back.out(2)',onUpdate:()=>upd(gsap.getProperty(kn,'x'))})}})[0];card._kill.push(()=>dr.kill());
  card._timers.push(setInterval(()=>{if(done||Date.now()<idle)return;gsap.to(kn,{x:max(),duration:.9,ease:'power2.inOut',onUpdate:()=>upd(gsap.getProperty(kn,'x')),onComplete:finish})},3600))},
235(s,x,card){const b=bxBtn('bx-hd',x);b.insertAdjacentHTML('afterbegin','<i class="bx-hf"></i>');const lb=b.querySelector('span');s.append(b);const hint=el('div','bx-hint',TL('按住不放','Hold down'));s.append(hint);let tm=0,real=0;
  const down=()=>{if(b.classList.contains('ok'))return;b.classList.add('hold');tm=setTimeout(()=>{b.classList.remove('hold');b.classList.add('ok');lb.textContent=TL('已刪除 ✓','Deleted ✓');setTimeout(()=>{b.classList.remove('ok');lb.textContent=x},1500)},1200)};
  const up=()=>{clearTimeout(tm);b.classList.remove('hold')};
  b.addEventListener('pointerdown',()=>{real=Date.now();down()});['pointerup','pointerleave'].forEach(ev=>b.addEventListener(ev,up));card._kill.push(()=>clearTimeout(tm));
  let k=0;card._timers.push(setInterval(()=>{if(Date.now()-real<5000)return;k++;down();setTimeout(()=>{if(Date.now()-real>5000&&k%2)up()},500)},3200))},
236(s,x,card){const b=bxBtn('bx-ic',x);b.insertAdjacentHTML('afterbegin','<svg class="bx-a1" viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg>');b.insertAdjacentHTML('beforeend','<svg class="bx-a2" viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg>');s.append(b);autoHover(b,[b],card,1400)},
237(s,x,card){const b=bxBtn('bx-gl',x);s.append(b);autoHover(b,[b],card,1600)},
238(s,x,card){const w=el('div','bx-cpw');w.innerHTML=TL('<code></code><button class="bx-cp" aria-label="複製"><svg class="i1" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg><svg class="i2" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg><em>已複製</em></button>','<code></code><button class="bx-cp" aria-label="Copy"><svg class="i1" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg><svg class="i2" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg><em>Copied</em></button>');w.querySelector('code').textContent=x;w.style.fontSize=Math.min(4,34/chars(x).length)+'cqw';s.append(w);const b=w.querySelector('button');let tm;
  const go=()=>{b.classList.add('ok');clearTimeout(tm);tm=setTimeout(()=>b.classList.remove('ok'),1500)};b.addEventListener('click',go);card._kill.push(()=>clearTimeout(tm));bxDemo(b,card,go,2800)},
239(s,x,card){const b=el('button','bx-ex');b.innerHTML='<b>+</b><span></span>';b.querySelector('span').textContent=x;b.style.fontSize=Math.min(5,40/chars(x).length)+'cqw';b.setAttribute('aria-label',x);s.append(b);autoHover(b,[b],card,1500)},
240(s,x,card){const b=bxBtn('bx-sd',x);b.insertAdjacentHTML('afterbegin','<svg class="bx-pl" viewBox="0 0 24 24"><path d="M3 11l18-8-7 18-3-7z M11 14l10-11"/></svg>');s.append(b);const lb=b.querySelector('span'),pl=b.querySelector('.bx-pl');let busy=false;
  const go=()=>{if(busy)return;busy=true;const tl=gsap.timeline({onComplete:()=>busy=false});
    tl.to(b,{scale:.94,duration:.1}).to(b,{scale:1,duration:.3,ease:'back.out(3)'}).to(lb,{x:'1.2em',opacity:0,duration:.25},'<')
      .to(pl,{x:'-.3em',rotation:-15,duration:.2},'<').to(pl,{keyframes:[{x:'4em',y:'-1.4em',rotation:20,duration:.35,ease:'power2.in'},{opacity:0,duration:.05}]})
      .add(()=>lb.textContent=TL('已送出','Sent')).fromTo(lb,{x:'-1em',opacity:0},{x:0,opacity:1,duration:.3,ease:'back.out(2)'}).set(pl,{x:'-3em',y:'1em',rotation:0,opacity:0})
      .add(()=>{},'+=1.1').to(lb,{opacity:0,duration:.2}).add(()=>lb.textContent=x).to(lb,{opacity:1,duration:.2}).to(pl,{x:0,y:0,opacity:1,duration:.4,ease:'power3.out'},'<')};
  b.addEventListener('click',go);bxDemo(b,card,go,3600)},
241(s,x,card){const ws=words(x);const w=el('div','fm-ck');ws.slice(0,3).forEach((t,i)=>{const l=el('label');l.innerHTML='<input type="checkbox"><i><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg></i><span></span>';l.querySelector('span').textContent=t;if(i===0)l.querySelector('input').checked=true;w.append(l)});s.append(w);
  const ins=[...w.querySelectorAll('input')];let real=0,k=0;w.addEventListener('pointerdown',()=>real=Date.now());card._timers.push(setInterval(()=>{if(Date.now()-real<5000)return;const i=ins[k++%ins.length];i.checked=!i.checked},1100))},
242(s,x,card){const ws=words(x).slice(0,4);const w=el('div','fm-seg');w.innerHTML='<i class="fm-ind"></i>';const bs=ws.map((t,i)=>{const b=el('button');b.textContent=t;b.onclick=()=>{real=Date.now();go(i)};w.append(b);return b});s.append(w);let cur=0,real=0;
  const go=i=>{cur=i;const b=bs[i];w.style.setProperty('--x',b.offsetLeft+'px');w.style.setProperty('--w',b.offsetWidth+'px');bs.forEach((o,j)=>o.classList.toggle('on',j===i))};requestAnimationFrame(()=>go(0));
  card._timers.push(setInterval(()=>{if(Date.now()-real>5000)go((cur+1)%bs.length)},1500))},
243(s,x,card){const w=el('div','fm-pw');w.innerHTML=TL('<label>密碼</label><div class="fm-pf"><input type="text" spellcheck="false" autocomplete="off"><button type="button" aria-label="顯示密碼">👁</button></div><div class="fm-bar"><i></i><i></i><i></i><i></i></div><small></small>','<label>Password</label><div class="fm-pf"><input type="text" spellcheck="false" autocomplete="off"><button type="button" aria-label="Show password">👁</button></div><div class="fm-bar"><i></i><i></i><i></i><i></i></div><small></small>');s.append(w);
  const inp=w.querySelector('input'),bars=[...w.querySelectorAll('.fm-bar i')],tip=w.querySelector('small'),eye=w.querySelector('button');let show=false;const L=['',TL('太弱','Too weak'),TL('普通','Okay'),TL('不錯','Good'),TL('很強','Strong')];
  const score=v=>!v?0:Math.min(4,(v.length>=8)+/[A-Z]/.test(v)+/\d/.test(v)+/[^\w]/.test(v)+(v.length>=4?0:-1)+1);
  const upd=()=>{const n=Math.max(0,score(inp.value));w.dataset.lv=n;bars.forEach((b,i)=>b.classList.toggle('on',i<n));tip.textContent=L[n]};
  const mask=()=>{inp.type=show?'text':'password'};eye.onclick=()=>{show=!show;mask()};show=false;mask();inp.addEventListener('input',()=>{real=Date.now();upd()});inp.addEventListener('focus',()=>real=Date.now());
  let real=0,i=0;const D=['m','mo','mot','moti','motio','motion','Motion','Motion2','Motion26','Motion26!'];upd();
  card._timers.push(setInterval(()=>{if(Date.now()-real<6000||document.activeElement===inp)return;inp.value=i<D.length?D[i]:'';i=(i+1)%(D.length+4);upd()},320))},
244(s,x,card){const w=el('div','fm-rg');w.innerHTML='<label></label><div class="fm-rt"><input type="range" min="0" max="100" value="40"><output></output></div>';w.querySelector('label').textContent=x;s.append(w);const r=w.querySelector('input'),o=w.querySelector('output');
  const upd=()=>{const v=+r.value;w.style.setProperty('--p',v);o.textContent=v};r.addEventListener('input',upd);upd();let real=0;['pointerdown','focus'].forEach(e=>r.addEventListener(e,()=>{real=Date.now();w.classList.add('drag')}));['pointerup','blur'].forEach(e=>r.addEventListener(e,()=>w.classList.remove('drag')));
  let t=0;card._kill.push(()=>{});ticks.set(card,tm=>{if(Date.now()-real<5000)return;r.value=Math.round(50+42*Math.sin(tm*.9));upd();w.classList.toggle('drag',Math.cos(tm*.9)>-.3)})},
245(s,x,card){const w=el('div','fm-otp');w.innerHTML=TL('<p>輸入驗證碼</p><div class="fm-ob"></div>','<p>Enter code</p><div class="fm-ob"></div>');const ob=w.querySelector('.fm-ob');const ins=[...Array(4)].map(()=>{const i=el('input');i.inputMode='numeric';i.maxLength=1;i.autocomplete='one-time-code';ob.append(i);return i});s.append(w);let real=0;
  const check=()=>{const v=ins.map(i=>i.value).join('');w.classList.remove('ok','bad');if(v.length===4){void w.offsetWidth;w.classList.add(v==='2026'?'ok':'bad')}};
  ins.forEach((i,k)=>{i.addEventListener('input',()=>{real=Date.now();i.value=i.value.replace(/\D/g,'').slice(-1);i.classList.toggle('f',!!i.value);if(i.value&&ins[k+1])ins[k+1].focus();check()});
    i.addEventListener('keydown',e=>{if(e.key==='Backspace'&&!i.value&&ins[k-1]){ins[k-1].focus();ins[k-1].value='';ins[k-1].classList.remove('f');check()}});i.addEventListener('focus',()=>{if(Date.now()-real>6000){ins.forEach(x=>{x.value='';x.classList.remove('f')});n=0;check();real=Date.now();if(i!==ins[0])return ins[0].focus()}real=Date.now();i.select()})});
  let n=0;card._timers.push(setInterval(()=>{if(Date.now()-real<6000||ins.includes(document.activeElement))return;if(n<4){ins[n].value='2026'[n];ins[n].classList.add('f')}else if(n===7){ins.forEach(i=>{i.value='';i.classList.remove('f')})}n=(n+1)%9;check()},380))},
246(s,x,card){const w=el('div','fm-sr');w.innerHTML=TL('<input type="search" aria-label="搜尋"><button type="button" aria-label="搜尋"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg></button>','<input type="search" aria-label="Search"><button type="button" aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg></button>');const inp=w.querySelector('input');inp.placeholder=x;s.append(w);
  w.querySelector('button').onclick=()=>{real=Date.now();if(w.classList.contains('open')&&!inp.value){w.classList.remove('open');inp.blur()}else{w.classList.add('open');inp.focus()}};inp.addEventListener('blur',()=>{if(!inp.value)w.classList.remove('open')});let real=0;
  card._timers.push(setInterval(()=>{if(Date.now()-real<6000||document.activeElement===inp)return;w.classList.toggle('open')},1800))},
247(s,x,card){const ws=words(x);const w=el('div','fm-dd');w.innerHTML='<button type="button" class="fm-dh"><span></span><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></button><ul></ul>';const sp=w.querySelector('.fm-dh span'),ul=w.querySelector('ul');sp.textContent=ws[0];
  ws.slice(0,4).forEach((t,i)=>{const li=el('li');li.style.setProperty('--i',i);li.textContent=t;li.onclick=()=>{real=Date.now();sp.textContent=t;w.classList.remove('open')};ul.append(li)});s.append(w);let real=0;
  w.querySelector('.fm-dh').onclick=()=>{real=Date.now();w.classList.toggle('open')};card._timers.push(setInterval(()=>{if(Date.now()-real<5000)return;w.classList.toggle('open')},1600))},
248(s,x,card){const w=el('div','fm-tg');w.innerHTML=TL('<div class="fm-tb"><input aria-label="新增標籤" placeholder="輸入後按 Enter"></div>','<div class="fm-tb"><input aria-label="Add tag" placeholder="Type, then Enter"></div>');const tb=w.querySelector('.fm-tb'),inp=tb.querySelector('input');s.append(w);let real=0;
  const add=t=>{t=t.trim();if(!t)return;const c=el('span','fm-chip');c.innerHTML=TL('<b></b><button type="button" aria-label="移除">×</button>','<b></b><button type="button" aria-label="Remove">×</button>');c.querySelector('b').textContent=t;c.querySelector('button').onclick=()=>{real=Date.now();del(c)};tb.insertBefore(c,inp)};
  const del=c=>{c.classList.add('out');c.addEventListener('animationend',()=>c.remove(),{once:true})};
  inp.addEventListener('keydown',e=>{real=Date.now();if((e.key==='Enter'||e.key===',')&&inp.value.trim()){e.preventDefault();add(inp.value);inp.value=''}else if(e.key==='Backspace'&&!inp.value){const cs=tb.querySelectorAll('.fm-chip:not(.out)');if(cs.length)del(cs[cs.length-1])}});
  const ws=words(x);ws.slice(0,2).forEach(add);let k=2;card._timers.push(setInterval(()=>{if(Date.now()-real<6000||document.activeElement===inp)return;const cs=tb.querySelectorAll('.fm-chip:not(.out)');if(cs.length>=3)del(cs[0]);else add(ws[k++%ws.length])},1300))},
249(s,x,card){const ws=words(x).slice(0,3);const w=el('div','fm-rd');w.innerHTML='<i class="fm-dot"></i>';const ls=ws.map((t,i)=>{const l=el('label');l.innerHTML='<input type="radio" name="r'+Math.random().toString(36).slice(2)+'"><i></i><span></span>';l.querySelector('span').textContent=t;w.append(l);return l});
  const nm='fm'+Math.random().toString(36).slice(2);ls.forEach(l=>l.querySelector('input').name=nm);s.append(w);const dot=w.querySelector('.fm-dot');let cur=-1,real=0;
  const go=(i,instant)=>{if(i===cur)return;const r=ls[i].querySelector('i'),wr=w.getBoundingClientRect(),rr=r.getBoundingClientRect(),y=rr.top-wr.top+rr.height/2;ls[i].querySelector('input').checked=true;
    if(instant||cur<0)gsap.set(dot,{y,x:rr.left-wr.left+rr.width/2});else gsap.timeline().to(dot,{scaleY:2.2,scaleX:.7,duration:.15,ease:'power1.in'}).to(dot,{y,duration:.35,ease:'power3.inOut'},0).to(dot,{scaleY:1,scaleX:1,duration:.4,ease:'elastic.out(1.2,.5)'},.3);cur=i};
  ls.forEach((l,i)=>l.querySelector('input').addEventListener('change',()=>{real=Date.now();go(i)}));requestAnimationFrame(()=>go(0,true));
  card._timers.push(setInterval(()=>{if(Date.now()-real>5000)go((cur+1)%ls.length)},1400))},
250(s,x,card){const w=el('div','fm-up');w.innerHTML=TL('<input type="file" aria-label="選擇檔案"><svg class="fm-ui" viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg><b>拖曳檔案到這裡</b><div class="fm-file"><span></span><div class="fm-pg"><i></i></div><svg class="fm-ok" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg></div>','<input type="file" aria-label="Choose file"><svg class="fm-ui" viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg><b>Drag files here</b><div class="fm-file"><span></span><div class="fm-pg"><i></i></div><svg class="fm-ok" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg></div>');s.append(w);
  const file=w.querySelector('.fm-file'),nm=file.querySelector('span'),bar=file.querySelector('.fm-pg i'),ok=file.querySelector('.fm-ok');let busy=false,real=0,tl;
  const run=(name,force)=>{if(busy&&!force)return;if(tl)tl.kill();gsap.set(ok,{scale:0});busy=true;nm.textContent=name;tl=gsap.timeline({onComplete:()=>busy=false});
    tl.to(w,{scale:1.03,duration:.2}).to(w,{scale:1,duration:.3,ease:'back.out(3)'}).fromTo(file,{y:'60%',opacity:0},{y:0,opacity:1,duration:.4,ease:'back.out(1.6)'},'<').fromTo(bar,{scaleX:0},{scaleX:1,duration:1.3,ease:'power1.inOut'}).fromTo(ok,{scale:0},{scale:1,duration:.4,ease:'back.out(3)'}).to(file,{opacity:0,y:'-40%',duration:.3,delay:1}).set(ok,{scale:0})};
  const inp=w.querySelector('input');inp.onchange=()=>{real=Date.now();if(inp.files[0])run(inp.files[0].name,1);inp.value=''};
  ['dragenter','dragover'].forEach(e=>w.addEventListener(e,ev=>{ev.preventDefault();w.classList.add('over')}));['dragleave','drop'].forEach(e=>w.addEventListener(e,()=>w.classList.remove('over')));w.addEventListener('drop',ev=>{ev.preventDefault();real=Date.now();const f=ev.dataTransfer.files[0];if(f)run(f.name,1)});
  let k=0;card._timers.push(setInterval(()=>{if(Date.now()-real<6000||busy)return;w.classList.add('over');setTimeout(()=>{w.classList.remove('over');run(['design.fig','motion.mp4','cover.png'][k++%3])},500)},3800))},
251(s,x,card){const l=el('div','abs gl cr-bl');l.append(T(x,Math.min(15,64/chars(x).length)));const c=el('i','cr-bc');l.append(c);s.append(l);let cx=0,cy=0,tx=0,ty=0,big=false,sc=.35;
  vpointer(l,card,(px,py)=>{tx=px;ty=py;const t=l.querySelector('.t').getBoundingClientRect(),r=l.getBoundingClientRect();big=px>t.left-r.left&&px<t.right-r.left&&py>t.top-r.top&&py<t.bottom-r.top});
  const loop=()=>{cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;sc+=((big?1:.3)-sc)*.12;c.style.transform=`translate(${cx}px,${cy}px) translate(-50%,-50%) scale(${sc})`};const prev=ticks.get(card);ticks.set(card,t=>{prev&&prev(t);loop()})},
252(s,x,card){const l=el('div','abs gl cr-st');const row=el('div','cr-sr');const ws=words(x).slice(0,3);const bs=ws.map(t=>{const b=el('button','cr-sb');b.textContent=t;row.append(b);return b});const c=el('i','cr-sc');l.append(row,c);s.append(l);
  const st={x:0,y:0,w:16,h:16,r:8};let tg=st;
  vpointer(l,card,(px,py)=>{const r=l.getBoundingClientRect();let hit=null;bs.forEach(b=>{const q=b.getBoundingClientRect();const on=px>q.left-r.left-6&&px<q.right-r.left+6&&py>q.top-r.top-6&&py<q.bottom-r.top+6;b.classList.toggle('on',on);if(on)hit=q});
    if(hit){const bx=hit.left-r.left+hit.width/2,by=hit.top-r.top+hit.height/2;gsap.to(c,{x:bx+(px-bx)*.12,y:by+(py-by)*.12,width:hit.width+10,height:hit.height+10,borderRadius:99,duration:.35,ease:'power3.out',overwrite:'auto'});
      bs.forEach(b=>{if(b.classList.contains('on'))gsap.to(b,{x:(px-bx)*.15,y:(py-by)*.2,duration:.35,overwrite:'auto'});else gsap.to(b,{x:0,y:0,duration:.5,overwrite:'auto'})})}
    else{gsap.to(c,{x:px,y:py,width:16,height:16,borderRadius:99,duration:.25,ease:'power3.out',overwrite:'auto'});bs.forEach(b=>gsap.to(b,{x:0,y:0,duration:.5,overwrite:'auto'}))}});gsap.set(c,{xPercent:-50,yPercent:-50})},
253(s,x,card){const l=el('div','abs gl cr-vs');l.append(T(x,Math.min(13,56/chars(x).length)));const c=el('i','cr-vc');l.append(c);s.append(l);let px0=0,py0=0,tx=0,ty=0,cx=0,cy=0,sc=0,ang=0;
  vpointer(l,card,(px,py)=>{tx=px;ty=py});const prev=ticks.get(card);
  ticks.set(card,t=>{prev&&prev(t);const nx=cx+(tx-cx)*.22,ny=cy+(ty-cy)*.22,vx=nx-cx,vy=ny-cy,v=Math.hypot(vx,vy);cx=nx;cy=ny;sc+=(Math.min(v/14,1)-sc)*.25;if(v>.4)ang=Math.atan2(vy,vx)*180/Math.PI;
    c.style.transform=`translate(${cx}px,${cy}px) translate(-50%,-50%) rotate(${ang}deg) scale(${1+sc*1.3},${1-sc*.45})`})},
254(s,x,card){const l=el('div','abs gl cr-ct');const g=el('div','cr-cg');const K=[[TL('播放','Play'),'▶'],[TL('查看','View'),'↗'],[TL('拖曳','Drag'),'⇆']];const it=K.map(([lb,ic],i)=>{const d=el('div','cr-ci');d.dataset.lb=lb;d.dataset.ic=ic;d.style.background=`linear-gradient(135deg,${GC[i]},${GC[(i+2)%5]})`;g.append(d);return d});
  const c=el('div','cr-cc');c.innerHTML='<b></b><span></span>';l.append(g,c);s.append(l);const [ib,sp]=[c.querySelector('b'),c.querySelector('span')];
  vpointer(l,card,(px,py)=>{const r=l.getBoundingClientRect();c.style.transform=`translate(${px}px,${py}px)`;let hit=null;it.forEach(d=>{const q=d.getBoundingClientRect();if(px>q.left-r.left&&px<q.right-r.left&&py>q.top-r.top&&py<q.bottom-r.top)hit=d});
    c.classList.toggle('on',!!hit);if(hit&&sp.textContent!==hit.dataset.lb){sp.textContent=hit.dataset.lb;ib.textContent=hit.dataset.ic}})},
255(s,x,card){const l=el('div','abs cr-xh');l.innerHTML='<i class="h"></i><i class="v"></i><b></b><em></em>';const t=T(x,Math.min(12,52/chars(x).length));l.append(t);s.append(l);const [h,v]=l.querySelectorAll('i'),rd=l.querySelector('b'),dot=l.querySelector('em');
  vpointer(l,card,(px,py)=>{const W=l.offsetWidth,H=l.offsetHeight;h.style.transform=`translateY(${py}px)`;v.style.transform=`translateX(${px}px)`;dot.style.transform=`translate(${px}px,${py}px)`;rd.textContent=`X ${String(Math.round(px/W*1920)).padStart(4,'0')}  Y ${String(Math.round(py/H*1080)).padStart(4,'0')}`;rd.style.transform=`translate(${Math.min(px+10,W-rd.offsetWidth-6)}px,${Math.min(py+10,H-rd.offsetHeight-6)}px)`})},
256(s,x,card){const l=el('div','abs gl cr-ey');const f=el('div','cr-ef');f.innerHTML='<div class="cr-e"><i></i></div><div class="cr-e"><i></i></div><span class="cr-m"></span>';l.append(f);s.append(l);const es=[...f.querySelectorAll('.cr-e')];let blink=0;
  vpointer(l,card,(px,py)=>{const r=l.getBoundingClientRect();es.forEach(e=>{const q=e.getBoundingClientRect(),cx=q.left-r.left+q.width/2,cy=q.top-r.top+q.height/2,a=Math.atan2(py-cy,px-cx),d=Math.min(1,Math.hypot(px-cx,py-cy)/(q.width*1.5))*q.width*.26;e.firstChild.style.transform=`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px)`})});
  card._timers.push(setInterval(()=>{f.classList.add('bk');setTimeout(()=>f.classList.remove('bk'),160)},2600))},
257(s,x,card){const l=el('div','abs cr-mg');const base=el('div','abs gl cr-mb');base.append(T(x,Math.min(9,40/chars(x).length)));const sm=el('small','cr-fine');sm.textContent=TL('細節放大看得更清楚 · Details matter','Details matter · Zoom in to see more');base.append(sm);
  const lens=el('div','cr-ln');const inner=base.cloneNode(true);inner.classList.add('cr-li');lens.append(inner);l.append(base,lens);s.append(l);const Z=2.2;
  vpointer(l,card,(px,py)=>{const R=lens.offsetWidth/2;lens.style.transform=`translate(${px-R}px,${py-R}px)`;inner.style.width=l.offsetWidth+'px';inner.style.height=l.offsetHeight+'px';inner.style.transform=`translate(${R-px*Z}px,${R-py*Z}px) scale(${Z})`})},
258(s,x,card){const id='cg'+Math.random().toString(36).slice(2);const l=el('div','abs cr-go');l.innerHTML=`<svg width="0" height="0" style="position:absolute"><filter id="${id}"><feGaussianBlur in="SourceGraphic" stdDeviation="6"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 22 -9"/></filter></svg><div class="cr-gb" style="filter:url(#${id})"></div>`;const gb=l.querySelector('.cr-gb');
  const N=8,B=[...Array(N)].map((_,i)=>{const b=el('i');b.style.setProperty('--s',1-i/N*.7);gb.append(b);return{e:b,x:0,y:0}});const t=T(x,Math.min(12,52/chars(x).length));t.classList.add('cr-gt');l.append(t);s.append(l);let tx=0,ty=0;
  vpointer(l,card,(px,py)=>{tx=px;ty=py});const prev=ticks.get(card);ticks.set(card,tm=>{prev&&prev(tm);let ax=tx,ay=ty;B.forEach((b,i)=>{b.x+=(ax-b.x)*(i?.45:.3);b.y+=(ay-b.y)*(i?.45:.3);b.e.style.transform=`translate(${b.x}px,${b.y}px) translate(-50%,-50%) scale(var(--s))`;ax=b.x;ay=b.y})})},
259(s,x,card){const l=el('div','abs gl cr-ck');const t=T(x,Math.min(12,52/chars(x).length));l.append(t,el('div','cr-hint',TL('點一下試試','Tap to try')));s.append(l);const E=['❤','✦','★','✿','♥'];let real=0;
  const pop=(px,py)=>{for(let i=0;i<7;i++){const p=el('span','cr-pp');p.textContent=E[i%E.length];p.style.color=i%2?'var(--a)':GC[i%5];l.append(p);const a=rnd(-Math.PI*.95,-Math.PI*.05),d=rnd(30,70);
    gsap.fromTo(p,{x:px,y:py,xPercent:-50,yPercent:-50,scale:0,rotation:rnd(-40,40)},{keyframes:[{x:px+Math.cos(a)*d,y:py+Math.sin(a)*d,scale:rnd(.8,1.3),duration:.45,ease:'power3.out'},{y:`+=${rnd(20,40)}`,opacity:0,duration:.6,ease:'power1.in'}],onComplete:()=>p.remove()})}
    const r=el('i','cr-cr');r.style.transform=`translate(${px}px,${py}px)`;l.append(r);r.addEventListener('animationend',()=>r.remove())};
  l.addEventListener('pointerdown',e=>{real=Date.now();const q=l.getBoundingClientRect();pop(e.clientX-q.left,e.clientY-q.top)});
  card._timers.push(setInterval(()=>{if(Date.now()-real<5000)return;pop(rnd(.2,.8)*l.offsetWidth,rnd(.3,.75)*l.offsetHeight)},1300))},
260(s,x,card){const ws=words(x);const w=el('div','md-zg');const fs=[0,1,2].map(i=>{const f=el('figure','md-z');f.innerHTML=mdImg(i)+'<figcaption></figcaption>';f.querySelector('figcaption').textContent=ws[i%ws.length];w.append(f);return f});s.append(w);autoHover(w,fs,card,1200)},
261(s,x,card){const f=el('div','md-zp');f.innerHTML=mdImg(1)+TL('<span class="md-zh">滑過看細節</span>','<span class="md-zh">Hover for details</span>');s.append(f);const im=f.querySelector('.md-im');let on=false;
  f.addEventListener('pointerenter',()=>on=true);f.addEventListener('pointerleave',()=>{on=false;f.classList.remove('on')});
  vpointer(f,card,(px,py)=>{const W=f.offsetWidth,H=f.offsetHeight;f.classList.add('on');im.style.transformOrigin=`${px/W*100}% ${py/H*100}%`},(t,W,H)=>{const k=Math.sin(t*.5);if(k<-.6)f.classList.remove('on');return[W*(.5+.4*Math.sin(t*1.1)),H*(.5+.35*Math.cos(t*.8))]})},
262(s,x,card){const ws=words(x);const w=el('div','md-sg');const fs=[0,1,3].map((p,i)=>{const f=el('figure','md-st');f.innerHTML=mdImg(p)+'<figcaption></figcaption>';f.querySelector('figcaption').textContent=ws[i%ws.length];w.append(f);return f});s.append(w);autoHover(w,fs,card,1300)},
263(s,x,card){const f=el('div','md-sw');f.innerHTML=mdImg(0,'a')+mdImg(2,'b')+'<div class="md-sp"><b></b><span>NT$ 1,280</span></div><i class="md-dt"><em></em><em></em></i>';f.querySelector('b').textContent=x;s.append(f);autoHover(f,[f],card,1600)},
264(s,x,card){const f=el('div','md-vd');f.innerHTML=mdImg(3,'kb')+'<div class="md-pl"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div><div class="md-vb"><i></i></div><span class="md-du">0:42</span><b class="md-vt"></b>';f.querySelector('.md-vt').textContent=x;s.append(f);autoHover(f,[f],card,2400)},
265(s,x,card){const w=el('div','md-lb');const ths=[0,1,2,3].map(i=>{const t=el('button','md-th');t.setAttribute('aria-label',TL('放大圖片 ','Enlarge image ')+(i+1));t.innerHTML=mdImg(i);w.append(t);return t});const bd=el('div','md-bd');w.append(bd);s.append(w);let open=null,real=0;
  const close=()=>{if(!open)return;const t=open;open=null;const st=Flip.getState(t);t.classList.remove('big');Flip.from(st,{duration:.5,ease:'power3.inOut',zIndex:5});bd.classList.remove('on')};
  const show=t=>{if(open)return close();open=t;const st=Flip.getState(t);t.classList.add('big');Flip.from(st,{duration:.55,ease:'power3.inOut',zIndex:5});bd.classList.add('on')};
  ths.forEach(t=>t.onclick=()=>{real=Date.now();open===t?close():show(t)});bd.onclick=()=>{real=Date.now();close()};let k=0;
  card._timers.push(setInterval(()=>{if(Date.now()-real<5000)return;open?close():show(ths[k++%4])},1700))},
266(s,x,card){const w=el('div','md-gl');w.innerHTML='<div class="md-gm"></div><div class="md-gs"><i class="md-gi"></i></div>';const gm=w.querySelector('.md-gm'),gs=w.querySelector('.md-gs'),gi=w.querySelector('.md-gi');
  const big=[0,1,2,3].map(i=>{const d=el('div','md-gb');d.innerHTML=mdImg(i);gm.append(d);return d});const th=[0,1,2,3].map(i=>{const b=el('button','md-gt');b.setAttribute('aria-label',TL('第 ','Image ')+(i+1)+TL(' 張',''));b.innerHTML=mdImg(i);b.onclick=()=>{real=Date.now();go(i)};gs.append(b);return b});s.append(w);let cur=-1,real=0;
  const go=i=>{if(i===cur)return;const dir=i>cur?1:-1;big.forEach((d,j)=>{d.style.zIndex=j===i?2:j===cur?1:0});if(cur>=0)gsap.to(big[cur],{xPercent:-30*dir,duration:.6,ease:'power3.inOut'});gsap.fromTo(big[i],{xPercent:100*dir,scale:1},{xPercent:0,duration:.6,ease:'power3.inOut'});gsap.fromTo(big[i].firstChild,{scale:1.25},{scale:1,duration:.9,ease:'power2.out'});
    cur=i;th.forEach((b,j)=>b.classList.toggle('on',j===i));gi.style.transform=`translateX(${th[i].offsetLeft}px)`;gi.style.width=th[i].offsetWidth+'px'};requestAnimationFrame(()=>{go(0)});
  card._timers.push(setInterval(()=>{if(Date.now()-real>5000)go((cur+1)%4)},2000))},
267(s,x,card){const N=6;const w=el('div','md-sl');const mk=p=>{const l=el('div','md-sll');for(let i=0;i<N;i++){const sl=el('div','md-slc');sl.innerHTML=mdImg(p);sl.style.setProperty('--i',i);sl.style.setProperty('--n',N);l.append(sl)}return l};let p=0;let top=mk(0);w.append(top);s.append(w);let busy=false;
  const next=()=>{if(busy)return;busy=true;p=(p+1)%4;const nw=mk(p);w.prepend(nw);gsap.to(top.children,{yPercent:i=>i%2?110:-110,duration:.7,ease:'power3.in',stagger:.06,onComplete:()=>{top.remove();top=nw;busy=false}});gsap.from(nw.children,{scale:1.15,duration:1.2,ease:'power2.out'})};
  w.onclick=next;card._timers.push(setInterval(next,2600))},
268(s,x,card){const w=el('div','md-pd');const ps=[0,1,2,3].map(i=>{const d=el('div','md-pp');d.innerHTML=mdImg(i)+'<small></small>';d.querySelector('small').textContent=[TL('夏日','Summer'),TL('旅行','Travel'),TL('夜晚','Night'),TL('午後','Afternoon')][i];d.style.setProperty('--r',(i-1.5)*5+'deg');w.append(d);return d});s.append(w);let order=[...ps],busy=false,real=0;
  const lay=()=>order.forEach((d,k)=>{d.style.zIndex=k;gsap.to(d,{rotation:(k-1.5)*5+(k===3?0:0),x:(k-1.5)*3,y:-k*2,duration:.4,ease:'power2.out'})});lay();
  const shuffle=()=>{if(busy)return;busy=true;const t=order[3];gsap.timeline({onComplete:()=>{busy=false}}).to(t,{x:'+=120%',rotation:18,duration:.35,ease:'power2.in'}).add(()=>{order=[t,...order.slice(0,3)];lay()}).to(t,{x:-4.5,duration:.4,ease:'power3.out'})};
  w.onclick=()=>{real=Date.now();shuffle()};card._timers.push(setInterval(()=>{if(Date.now()-real>5000)shuffle()},2200))},
269(s,x,card){const f=el('div','md-gc');f.innerHTML=mdImg(2,'o')+mdImg(2,'c1')+mdImg(2,'c2')+'<b class="md-gx"></b>';f.querySelector('.md-gx').textContent=x;s.append(f);autoHover(f,[f],card,1700)},
270(s,x){const{sc,wrap,view}=scrollBox(s);view.classList.add('cen','sx-pv');const c=el('div','sx-fc');c.innerHTML='<div class="f">'+mdImg(0)+TL('</div><div class="b"><b></b><small>捲動翻到背面</small></div>','</div><div class="b"><b></b><small>Scroll to flip it over</small></div>');c.querySelector('b').textContent=x;view.append(c);
  gsap.timeline({scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:.6}}).fromTo(c,{rotationY:0,scale:.85},{rotationY:180,scale:1,ease:'none'});autoScroll(sc)},
271(s,x){const{sc,wrap,view}=scrollBox(s);view.classList.add('cen','sx-pv');const ws=words(x);const c=el('div','sx-cb');['f','r','b','l','t','d'].forEach((k,i)=>{const f=el('div','sx-cf '+k);f.textContent=ws[i%ws.length];f.style.background=i%2?'var(--a)':GC[i%5];c.append(f)});view.append(c);
  gsap.fromTo(c,{rotationX:-20,rotationY:0},{rotationX:-20,rotationY:-270,ease:'none',scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:.6}});autoScroll(sc)},
272(s,x){const{sc,wrap,view}=scrollBox(s);view.classList.add('cen');const nx=el('div','abs gl sx-nx');nx.append(T('WELCOME',9));const big=el('div','sx-zt');big.textContent='ZOOM';view.append(big,nx);
  // 放大中心對準第一個 O 的中空處，穿過去後下一段淡入
  gsap.timeline({scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:.5}}).fromTo(big,{scale:1},{scale:40,ease:'power2.in',duration:.8},0).fromTo(nx,{opacity:0,scale:.85},{opacity:1,scale:1,ease:'power1.out',duration:.25},.65).to({},{duration:.2});autoScroll(sc)},
273(s,x){const sc=el('div','scr nopad');const ls=el('div','sx-sk');words(x).concat(words(x)).slice(0,8).forEach((t,i)=>{const r=el('div','sx-sr');r.innerHTML=mdImg(i)+'<b></b>';r.querySelector('b').textContent=t;ls.append(r)});sc.append(ls);s.append(sc);
  const rows=[...ls.children],set=gsap.quickTo(rows,'skewY',{duration:.5,ease:'power3.out'});let last=0,lt=0;
  ScrollTrigger.create({scroller:sc,trigger:ls,start:'top top',end:'bottom bottom',onUpdate:self=>{const v=self.getVelocity();set(gsap.utils.clamp(-12,12,v/-90))}});autoScroll(sc)},
274(s,x){const{sc,wrap,view}=scrollBox(s);view.classList.add('cen');const t=el('div','sx-as');const ch=chars(x).map(c=>{const sp=el('span');sp.textContent=c===' '?' ':c;t.append(sp);return sp});t.style.fontSize=Math.min(14,64/ch.length)+'cqw';view.append(t);
  gsap.timeline({scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:.6}}).from(ch,{x:()=>gsap.utils.random(-160,160),y:()=>gsap.utils.random(-90,90),rotation:()=>gsap.utils.random(-180,180),scale:()=>gsap.utils.random(.3,2),opacity:0,ease:'power2.out',stagger:{each:.02,from:'random'}});autoScroll(sc)},
275(s,x){const{sc,wrap,view}=scrollBox(s);view.classList.add('cen');view.innerHTML='<svg class="sx-mo" viewBox="0 0 100 100"><path d="M50 10 A40 40 0 1 1 49.9 10Z"/></svg>';const p=view.querySelector('path');
  const SH=['M50 6 L61 38 L95 38 L67 58 L78 92 L50 71 L22 92 L33 58 L5 38 L39 38Z','M50 88 C20 66 6 50 6 32 C6 18 17 8 30 8 C40 8 46 14 50 22 C54 14 60 8 70 8 C83 8 94 18 94 32 C94 50 80 66 50 88Z','M14 14 H86 V86 H14Z'];
  const tl=gsap.timeline({scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:.6}});SH.forEach(d=>tl.to(p,{morphSVG:d,rotation:'+=90',transformOrigin:'50% 50%',ease:'power1.inOut'}));autoScroll(sc)},
276(s,x){const{sc,wrap,view}=scrollBox(s);view.classList.add('cen');const ws=words(x);const fan=el('div','sx-fn');const cs=[0,1,2,3,4].map(i=>{const c=el('div','sx-fk');c.innerHTML=mdImg(i)+'<b></b>';c.querySelector('b').textContent=ws[i%ws.length];fan.append(c);return c});view.append(fan);
  gsap.timeline({scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:.6}}).fromTo(cs,{rotation:0,x:0,y:0},{rotation:i=>(i-2)*14,x:i=>(i-2)*58+'%',y:i=>Math.abs(i-2)*9+'%',ease:'power2.out'});autoScroll(sc)},
277(s,x){const sc=el('div','scr');const box=el('div','sx-bf');box.innerHTML='<div class="sx-sp"></div>';words(x).slice(0,3).forEach(t=>{const h=T(t,Math.min(12,52/chars(t).length));h.classList.add('sx-bl');box.append(h)});box.insertAdjacentHTML('beforeend','<div class="sx-sp"></div>');sc.append(box);s.append(sc);
  box.querySelectorAll('.sx-bl').forEach(h=>gsap.timeline({scrollTrigger:{trigger:h,scroller:sc,start:'top bottom',end:'bottom top',scrub:true}}).fromTo(h,{filter:'blur(12px)',opacity:0,scale:.92},{filter:'blur(0px)',opacity:1,scale:1,ease:'power1.out'}).to(h,{filter:'blur(12px)',opacity:0,scale:1.06,ease:'power1.in'}));autoScroll(sc)},
278(s,x){const{sc,wrap,view}=scrollBox(s);const id='tp'+Math.random().toString(36).slice(2);view.innerHTML=`<svg class="sx-tp" viewBox="0 0 400 225"><path id="${id}" d="M-20,170 C80,40 160,40 200,112 S320,190 420,60"/><text><textPath href="#${id}" startOffset="100%"></textPath></text></svg>`;
  const tp=view.querySelector('textPath');tp.textContent=rep(x+' · ',3);gsap.fromTo(tp,{attr:{startOffset:'100%'}},{attr:{startOffset:'-100%'},ease:'none',scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:.5}});autoScroll(sc)},
279(s,x){const{sc,wrap,view}=scrollBox(s);const nx=el('div','abs gl sx-cn');nx.append(T(x,Math.min(11,50/chars(x).length)));const L=el('div','sx-ct l'),R=el('div','sx-ct r');L.innerHTML=R.innerHTML='<b>SCROLL</b>';view.append(nx,L,R);
  gsap.timeline({scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:.6}}).to(L,{xPercent:-100,ease:'power2.inOut'},.15).to(R,{xPercent:100,ease:'power2.inOut'},.15).fromTo(nx,{scale:.8,opacity:.2},{scale:1,opacity:1,ease:'power2.out'},.15);autoScroll(sc)},
280(s,x,card){const w=el('div','ho-sp');w.style.fontSize=Math.min(15,64/chars(x).length)+'cqw';['up','dn','m'].forEach(k=>{const d=el('span','ho-'+k);d.textContent=k==='m'?'':x;w.append(d)});w.querySelector('.ho-m').textContent='OPEN';s.append(w);autoHover(w,[w],card,1500)},
281(s,x,card){const ws=words(x).slice(0,3);const w=el('div','ho-ls');const its=ws.map(t=>{const d=el('div','ho-li');d.textContent=t;w.append(d);return d});s.append(w);autoHover(w,its,card,1100)},
282(s,x,card){const ws=words(x).slice(0,4);const w=el('ul','ho-rw');const its=ws.map((t,i)=>{const li=el('li');li.innerHTML='<i></i><em>0'+(i+1)+'</em><b></b><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg>';li.querySelector('b').textContent=t;w.append(li);return li});s.append(w);autoHover(w,its,card,1000)},
283(s,x,card){const w=el('div','ho-ic');const I=[['bell','<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',TL('通知','Alerts')],['heart','<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',TL('收藏','Favorite')],['gear','<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',TL('設定','Settings')],['trash','<g class="lid"><path d="M4 7h16"/><path d="M9 7V4h6v3"/></g><path d="M6 7l1 13h10l1-13"/>',TL('刪除','Delete')]];
  const its=I.map(([k,p,l])=>{const b=el('button','ho-ib '+k);b.innerHTML='<svg viewBox="0 0 24 24">'+p+'</svg><span>'+l+'</span>';b.setAttribute('aria-label',l);w.append(b);return b});s.append(w);autoHover(w,its,card,900)},
284(s,x,card){const ws=words(x);const w=el('div','ho-cg');const its=[0,1,2].map(i=>{const c=el('div','ho-cd');c.innerHTML=mdImg(i)+TL('<div class="ho-in"><b></b><p>滑過時資訊面板從底部滑上來</p><span>查看 →</span></div>','<div class="ho-in"><b></b><p>The info panel slides up on hover</p><span>View →</span></div>');c.querySelector('b').textContent=ws[i%ws.length];w.append(c);return c});s.append(w);autoHover(w,its,card,1300)},
285(s,x,card){const w=el('div','ho-so');const I=[['IG','<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="17" cy="7" r=".6"/>'],['Threads','<path d="M16.5 11.2c-.4-2.6-2-3.9-4.4-3.9-2.6 0-4.3 1.9-4.3 4.7s1.7 4.8 4.3 4.8c2 0 3.4-1 3.4-2.6s-1.3-2.4-3.1-2.4c-1.5 0-2.5.7-2.5 1.8"/><path d="M19 12c0 4.4-2.8 8-7 8s-7-3.6-7-8 2.8-8 7-8c3 0 5.2 1.6 6.3 4.3"/>'],['Mail','<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 7l9 6 9-6"/>'],['Link','<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>']];
  const its=I.map(([l,p])=>{const a=el('button','ho-sc');a.setAttribute('aria-label',l);a.innerHTML='<i></i><svg viewBox="0 0 24 24">'+p+'</svg><svg viewBox="0 0 24 24">'+p+'</svg>';w.append(a);return a});s.append(w);autoHover(w,its,card,900)},
286(s,x,card){const p=el('p','ho-hl');const ws=words(x);p.innerHTML=ws.map((t,i)=>i%2?`<mark></mark>`:'<span></span>').join(' ');[...p.children].forEach((c,i)=>c.textContent=ws[i]);s.append(p);autoHover(p,[...p.querySelectorAll('mark')],card,1100)},
287(s,x,card){const l=el('div','abs gl ho-hw');const c=el('div','ho-ho');c.innerHTML='<div class="ho-hi">'+mdImg(2)+'</div><b></b><small>No. 287 · HOLO</small><i class="ho-foil"></i><i class="ho-gl"></i>';c.querySelector('b').textContent=x;l.append(c);s.append(l);
  vpointer(l,card,(px,py)=>{const r=c.getBoundingClientRect(),q=l.getBoundingClientRect(),cx=(px-(r.left-q.left))/r.width,cy=(py-(r.top-q.top))/r.height,X=Math.max(0,Math.min(1,cx)),Y=Math.max(0,Math.min(1,cy));
    c.style.transform=`rotateY(${(X-.5)*26}deg) rotateX(${(.5-Y)*26}deg)`;c.style.setProperty('--px',X*100+'%');c.style.setProperty('--py',Y*100+'%');c.style.setProperty('--d',Math.hypot(X-.5,Y-.5)*1.6)})},
288(s,x,card){const p=el('p','ho-lp');p.innerHTML=TL('推薦你看看 <a class="ho-a" href="https://portfolio.kittenjam.com/" target="_blank" rel="noopener"></a> 的作品，<br>每一件都很細緻。<span class="ho-pv">','Check out <a class="ho-a" href="https://portfolio.kittenjam.com/" target="_blank" rel="noopener"></a>’s work,<br>every piece is carefully crafted.<span class="ho-pv">')+mdImg(3)+'<b></b><small>portfolio.kittenjam.com</small></span>';p.querySelector('.ho-a').textContent=x;p.querySelector('.ho-pv b').textContent=x+TL(' 作品集',' portfolio');s.append(p);autoHover(p,[p.querySelector('.ho-a')],card,1700)},
289(s,x,card){const t=el('table','ho-tb');const H=['',TL('一月','Jan'),TL('二月','Feb'),TL('三月','Mar'),TL('四月','Apr')],R=[[TL('網站','Web'),42,58,61,77],['App',31,36,52,49],[TL('商店','Store'),18,24,29,41]];t.innerHTML='<thead><tr>'+H.map(h=>`<th>${h}</th>`).join('')+'</tr></thead><tbody>'+R.map(r=>'<tr>'+r.map((v,i)=>i?`<td>${v}</td>`:`<th>${v}</th>`).join('')+'</tr>').join('')+'</tbody>';s.append(t);
  const cells=[...t.querySelectorAll('td')];const set=td=>{t.querySelectorAll('.r,.c,.x').forEach(e=>e.classList.remove('r','c','x'));if(!td)return;const ci=td.cellIndex;td.parentElement.classList.add('r');t.querySelectorAll('tr').forEach(tr=>tr.children[ci]&&tr.children[ci].classList.add('c'));td.classList.add('x')};
  let real=false,k=0;t.addEventListener('pointerover',e=>{real=true;set(e.target.closest('td'))});t.addEventListener('pointerleave',()=>{real=false;set(null)});card._timers.push(setInterval(()=>{if(!real)set(cells[(k=(k+5)%cells.length)])},900))},
290(s,x){const w=el('div','tx-hw');const fs=Math.min(30,130/chars(x).length);w.innerHTML=`<svg viewBox="0 0 200 70"><text x="100" y="50" text-anchor="middle" style="font-size:${fs*1.9}px"></text></svg>`;w.querySelector('text').textContent=x;s.append(w);
  const tx=w.querySelector('text');const L=600;gsap.timeline({repeat:-1,repeatDelay:.6}).set(tx,{strokeDasharray:L,strokeDashoffset:L,fillOpacity:0}).to(tx,{strokeDashoffset:0,duration:2.4,ease:'power1.inOut'}).to(tx,{fillOpacity:1,duration:.6},'-=.4').to(tx,{opacity:0,duration:.4},'+=1.4').set(tx,{opacity:1})},
291(s,x){const t=T(x,Math.min(15,64/chars(x).length));t.classList.add('tx-ww');s.append(t);const sp=SplitText.create(t,{type:'chars'});sp.chars.forEach((c,i)=>c.style.animationDelay=(i*.09-3)+'s')},
292(s,x,card){const l=el('div','abs gl tx-ls');const t=T(x,Math.min(15,64/chars(x).length));const sun=el('i','tx-sun');l.append(t,sun);s.append(l);
  vpointer(l,card,(px,py)=>{const W=l.offsetWidth,H=l.offsetHeight,dx=(W/2-px)/W,dy=(H/2-py)/H,n=18,sh=[];for(let i=1;i<=n;i++)sh.push(`${(dx*i*1.4).toFixed(1)}px ${(dy*i*1.4).toFixed(1)}px 0 color-mix(in srgb,var(--a) ${Math.round(100-i/n*85)}%,#15161a)`);t.style.textShadow=sh.join(',');sun.style.transform=`translate(${px}px,${py}px)`})},
293(s,x){const t=el('div','tx-if');t.style.fontSize=Math.min(19,80/chars(x).length)+'cqw';t.textContent=x;s.append(t);t.style.backgroundImage=`url("data:image/svg+xml,${encodeURIComponent(scene(...MD_P[3]).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '))}")`},
294(s,x){const t=T(x);s.append(t);const sp=SplitText.create(t,{type:'chars'});gsap.timeline({repeat:-1,repeatDelay:.4}).fromTo(sp.chars,{opacity:0,filter:'blur(10px)',y:'.25em',scale:1.15},{opacity:1,filter:'blur(0px)',y:0,scale:1,duration:.9,ease:'power2.out',stagger:.07}).to(sp.chars,{opacity:0,filter:'blur(10px)',duration:.6,stagger:.03,ease:'power1.in'},'+=1.6')},
295(s,x){const ws=words(x);const a=ws[0]||TL('便宜','cheap'),bw=ws[1]||TL('實惠','affordable');const w=el('div','tx-rw');w.innerHTML='<span class="tx-o"><b></b><i class="tx-st"></i></span><span class="tx-n"></span>';w.querySelector('.tx-o b').textContent=a;const nw=w.querySelector('.tx-n');nw.textContent=bw;w.style.fontSize=Math.min(12,50/Math.max(chars(a).length,chars(bw).length))+'cqw';s.append(w);
  const sp=SplitText.create(nw,{type:'chars'});const st=w.querySelector('.tx-st'),ob=w.querySelector('.tx-o b');
  gsap.timeline({repeat:-1,repeatDelay:.6}).set([st,sp.chars,ob],{clearProps:'all'}).set(st,{scaleX:0}).set(sp.chars,{opacity:0,y:'.3em'}).to(st,{scaleX:1,duration:.45,ease:'power2.inOut'},.6).to(ob,{opacity:.4,duration:.3},'<.2').to(sp.chars,{opacity:1,y:0,duration:.25,stagger:.12,ease:'back.out(3)'}).to(w,{opacity:0,duration:.4},'+=1.6').set(w,{opacity:1})},
296(s,x){const w=el('div','tx-ch');w.innerHTML='<div class="tx-b them"></div><div class="tx-b me"></div>';const me=w.querySelector('.me'),ty=w.querySelector('.them');me.textContent=x;s.append(w);
  const reset=()=>{ty.classList.remove('msg');ty.innerHTML='<i></i><i></i><i></i>';gsap.set([ty,me],{y:0,opacity:1});gsap.set(me,{scale:0,opacity:0})};reset();
  gsap.timeline({repeat:-1,repeatDelay:.6}).call(reset).fromTo(ty,{scale:0},{scale:1,transformOrigin:'0% 100%',duration:.35,ease:'back.out(2)'})
    .call(()=>{ty.classList.add('msg');ty.textContent=TL('在嗎？想問一下～','Hi, quick question~')},null,'+=1.4').fromTo(ty,{scale:.85},{scale:1,duration:.3,ease:'back.out(3)'})
    .fromTo(me,{scale:0,opacity:0},{scale:1,opacity:1,transformOrigin:'100% 100%',duration:.4,ease:'back.out(2)',immediateRender:false},'+=.7')
    .to([ty,me],{opacity:0,y:-10,duration:.4,stagger:.08},'+=1.8')},
297(s,x){const w=el('div','tx-ec');w.style.fontSize=Math.min(14,60/chars(x).length)+'cqw';for(let i=0;i<6;i++){const d=el('span');d.textContent=x;d.style.setProperty('--i',i);w.append(d)}s.append(w)},
298(s,x){const G=['Hello','你好','こんにちは','Bonjour','Hola','안녕하세요','Ciao'];const w=el('div','tx-ml');w.innerHTML='<span class="tx-mw"><b></b></span><i class="tx-dot"></i>';const box=w.querySelector('.tx-mw'),b=box.querySelector('b');s.append(w);let k=0;
  const ms=el('span','tx-me');w.append(ms);const meas=t=>{ms.textContent=t;return ms.offsetWidth};
  const go=()=>{const t=G[k++%G.length];const wd=meas(t);gsap.timeline().to(b,{opacity:0,filter:'blur(8px)',y:'-.3em',duration:.3,ease:'power2.in'}).add(()=>{b.textContent=t}).to(box,{width:wd,duration:.45,ease:'power3.inOut'},'<').fromTo(b,{opacity:0,filter:'blur(8px)',y:'.3em'},{opacity:1,filter:'blur(0px)',y:0,duration:.4,ease:'power2.out'})};
  b.textContent=G[0];requestAnimationFrame(()=>{box.style.width=meas(G[0])+'px';k=1});gsap.timeline({repeat:-1}).add(go,1.4).add(()=>{},1.6)},
299(s,x,card){const ws=words(x).slice(0,4);const l=el('ul','cg-dl');const items=ws.map((t,i)=>{const li=el('li');li.innerHTML='<span class="cg-hd" aria-hidden="true">⋮⋮</span><b></b><em>0'+(i+1)+'</em>';li.querySelector('b').textContent=t;l.append(li);return li});s.append(l);
  let order=[...items],H=0,real=0;const pos=(skip)=>order.forEach((li,i)=>{if(li!==skip)gsap.to(li,{y:i*H,duration:.3,ease:'power3.out'})});
  requestAnimationFrame(()=>{H=items[0].offsetHeight+6;l.style.height=H*items.length+'px';order.forEach((li,i)=>gsap.set(li,{y:i*H}));
    items.forEach(li=>Draggable.create(li,{type:'y',trigger:li,onPress(){real=Date.now()+1e9;li.classList.add('drag');gsap.to(li,{scale:1.04,duration:.2})},onDrag(){const ni=Math.max(0,Math.min(order.length-1,Math.round(this.y/H)));const oi=order.indexOf(li);if(ni!==oi){order.splice(oi,1);order.splice(ni,0,li);pos(li)}},
      onRelease(){real=Date.now();li.classList.remove('drag');gsap.to(li,{y:order.indexOf(li)*H,scale:1,duration:.35,ease:'back.out(2)'});order.forEach((o,i)=>o.querySelector('em').textContent='0'+(i+1))}}))});
  card._kill.push(()=>items.forEach(li=>{const d=Draggable.get(li);d&&d.kill()}));
  card._timers.push(setInterval(()=>{if(Date.now()-real<5000||!H)return;const a=order.pop();order.splice(Math.floor(Math.random()*order.length),0,a);order.forEach((li,i)=>{gsap.to(li,{y:i*H,duration:.5,ease:'power3.inOut'});li.querySelector('em').textContent='0'+(i+1)})},2200))},
300(s,x,card){const ws=words(x);const w=el('div','cg-sw');w.innerHTML=TL('<div class="cg-sg"></div><div class="cg-bar"><b>已選 <span>0</span> 項</b><button>下一步 →</button></div>','<div class="cg-sg"></div><div class="cg-bar"><b><span>0</span> selected</b><button>Next →</button></div>');const sg=w.querySelector('.cg-sg'),bar=w.querySelector('.cg-bar'),cnt=bar.querySelector('span');
  const cs=[0,1,2,3].map(i=>{const c=el('button','cg-sc');c.setAttribute('aria-pressed','false');c.innerHTML=mdImg(i)+'<i class="cg-ck"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg></i><b></b>';c.querySelector('b').textContent=ws[i%ws.length];c.onclick=()=>{real=Date.now();tog(c)};sg.append(c);return c});s.append(w);let real=0;
  const tog=c=>{const on=c.getAttribute('aria-pressed')!=='true';c.setAttribute('aria-pressed',on);const n=cs.filter(x=>x.getAttribute('aria-pressed')==='true').length;cnt.textContent=n;bar.classList.toggle('on',n>0);gsap.fromTo(cnt,{y:on?'-60%':'60%',opacity:0},{y:0,opacity:1,duration:.3,ease:'back.out(3)'})};
  card._timers.push(setInterval(()=>{if(Date.now()-real<5000)return;tog(cs[Math.floor(Math.random()*4)])},1100))},
301(s,x,card){const ws=words(x);const g=el('div','abs gl cg-bs');const gr=el('div','cg-bg');const cs=[0,1,2,3,4,5].map(i=>{const c=el('div','cg-bc');c.innerHTML=TL('<div class="cg-bi"><i></i><b></b><small>滑過看看邊框光</small></div>','<div class="cg-bi"><i></i><b></b><small>Hover to see the border glow</small></div>');c.querySelector('b').textContent=ws[i%ws.length];gr.append(c);return c});g.append(gr);s.append(g);
  vpointer(g,card,(px,py)=>{const q=g.getBoundingClientRect();cs.forEach(c=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',(px-(r.left-q.left))+'px');c.style.setProperty('--y',(py-(r.top-q.top))+'px')})})},
302(s,x,card){const ws=words(x);const sc=el('div','abs gl cg-rs');const ring=el('div','cg-rg');const N=8;const cs=[...Array(N)].map((_,i)=>{const c=el('div','cg-rc');c.innerHTML=mdImg(i)+'<b></b>';c.querySelector('b').textContent=ws[i%ws.length];c.style.transform=`rotateY(${i*360/N}deg) translateZ(var(--r))`;ring.append(c);return c});sc.append(ring);s.append(sc);
  const tw=gsap.to(ring,{rotationY:-360,duration:24,ease:'none',repeat:-1});const dr=Draggable.create(el('div'),{trigger:sc,type:'x',onPress(){tw.pause();this.r0=gsap.getProperty(ring,'rotationY')},onDrag(){gsap.set(ring,{rotationY:this.r0+(this.x-this.startX)*.4})},onRelease(){const r=gsap.getProperty(ring,'rotationY');tw.progress(((-r%360)+360)%360/360).resume()}})[0];card._kill.push(()=>dr.kill())},
303(s,x,card){const E=['🌙','⭐','🍀','🌸'];const deck=[...E,...E].sort(()=>Math.random()-.5);const g=el('div','cg-mm');const cs=deck.map(e=>{const c=el('button','cg-mc');c.innerHTML='<i class="f">?</i><i class="b">'+e+'</i>';c.dataset.e=e;g.append(c);return c});const st=el('div','cg-ms');st.textContent=TL('翻兩張找出一樣的','Flip two to find a match');s.append(g,st);let open=[],lock=false,real=0,done=0;
  const flip=c=>{if(lock||c.classList.contains('on'))return;c.classList.add('on');open.push(c);if(open.length<2)return;lock=true;const [a,b]=open;open=[];
    if(a.dataset.e===b.dataset.e){done++;setTimeout(()=>{[a,b].forEach(z=>{z.classList.add('ok')});lock=false;st.textContent=done===4?TL('全部配對成功！🎉','All matched! 🎉'):TL('配對成功 ','Matched ')+done+' / 4';if(done===4)setTimeout(reset,1600)},400)}
    else setTimeout(()=>{a.classList.remove('on');b.classList.remove('on');lock=false},800)};
  const reset=()=>{done=0;st.textContent=TL('翻兩張找出一樣的','Flip two to find a match');cs.forEach(c=>c.classList.remove('on','ok'));setTimeout(()=>{const d=[...E,...E].sort(()=>Math.random()-.5);cs.forEach((c,i)=>{c.dataset.e=d[i];c.querySelector('.b').textContent=d[i]})},500)};
  cs.forEach(c=>c.onclick=()=>{real=Date.now();flip(c)});
  card._timers.push(setInterval(()=>{if(Date.now()-real<6000||lock)return;const cl=cs.filter(c=>!c.classList.contains('on'));if(!cl.length)return;if(open.length===1){const m=cl.find(c=>c.dataset.e===open[0].dataset.e);flip(Math.random()<.6&&m?m:cl[Math.floor(Math.random()*cl.length)])}else flip(cl[Math.floor(Math.random()*cl.length)])},700))},
304(s,x){const D=[[TL('營收','Revenue'),'128,400',[3,5,4,7,6,9,8,11]],[TL('訂單','Orders'),'1,286',[6,5,7,6,8,7,9,10]],[TL('轉換率','Conversion'),'4.8%',[4,6,5,5,7,6,8,7]]];const w=el('div','cg-db');const cs=D.map(([l,v,p],i)=>{const c=el('div','cg-dc');const mx=Math.max(...p),pts=p.map((y,j)=>`${j*100/(p.length-1)},${36-y/mx*30}`).join(' ');
  c.innerHTML=`<small>${l}</small><b>${v}</b><em>▲ ${[12,8,3][i]}%</em><svg viewBox="0 0 100 40" preserveAspectRatio="none"><polyline points="${pts}"/></svg>`;w.append(c);return c});s.append(w);
  const tl=gsap.timeline({repeat:-1,repeatDelay:2});tl.from(cs,{y:30,opacity:0,duration:.6,ease:'power3.out',stagger:.12});cs.forEach((c,i)=>{const b=c.querySelector('b'),v=b.textContent,num=parseFloat(v.replace(/,/g,'')),dec=v.includes('.')?1:0,suf=v.replace(/[\d,.]/g,'');const o={n:0};
    tl.to(o,{n:num,duration:1.2,ease:'power2.out',onUpdate:()=>b.textContent=(dec?o.n.toFixed(1):Math.round(o.n).toLocaleString())+suf},.2+i*.12).fromTo(c.querySelector('polyline'),{drawSVG:'0%'},{drawSVG:'100%',duration:1,ease:'power2.inOut'},.35+i*.12).from(c.querySelector('em'),{opacity:0,x:-6,duration:.4},.9+i*.12)})},
305(s,x,card){const ws=words(x);const bk=el('div','cg-bk');const P=4;bk.innerHTML='<div class="cg-pg base"></div>';const pgs=[];for(let i=P-1;i>=0;i--){const p=el('div','cg-pg');p.innerHTML='<div class="fr">'+mdImg(i)+'<b></b></div><div class="bk">'+mdImg(i+1)+'</div>';p.querySelector('b').textContent=ws[i%ws.length]+'　'+(i+1)+' / '+P;p.style.zIndex=P-i;bk.append(p);pgs.unshift(p)}s.append(bk);let k=0,real=0,busy=false;
  bk.querySelector('.base').innerHTML=mdImg(P)+'<b>THE END</b>';
  const next=()=>{if(busy)return;busy=true;if(k<P){const p=pgs[k++];gsap.to(p,{rotationY:-180,duration:.9,ease:'power2.inOut',onStart:()=>{p.style.zIndex=10+k},onComplete:()=>busy=false})}else{gsap.to(pgs.slice().reverse(),{rotationY:0,duration:.6,stagger:.1,ease:'power2.inOut',onComplete:()=>{pgs.forEach((p,i)=>p.style.zIndex=P-i);k=0;busy=false}})}};
  bk.onclick=()=>{real=Date.now();next()};card._timers.push(setInterval(()=>{if(Date.now()-real>5000)next()},1700))},
306(s,x,card){const w=el('div','cg-sg2');const cs=[0,1,2,3,4,5].map(i=>{const c=el('div','cg-ph');c.innerHTML=mdImg(i);c.style.setProperty('--r',((i*37)%25-12)+'deg');w.append(c);return c});const lb=el('div','cg-lb',TL('點一下展開','Tap to spread'));s.append(w,lb);let open=false,real=0;
  const tog=()=>{const st=Flip.getState(cs);open=!open;w.classList.toggle('open',open);lb.textContent=open?TL('點一下收起','Tap to stack'):TL('點一下展開','Tap to spread');Flip.from(st,{duration:.7,ease:'power3.inOut',stagger:.04,absolute:true})};
  w.onclick=()=>{real=Date.now();tog()};card._timers.push(setInterval(()=>{if(Date.now()-real>5000)tog()},2400))},
307(s,x,card){const w=el('div','cg-fo');w.innerHTML=TL('<div class="cg-ins"><p>邀請你參加<br>我們的週年派對 🎉</p><small>11 / 08 · 19:00</small></div><div class="cg-cv"><div class="fr"><b></b><small>點一下打開</small></div><div class="bk">','<div class="cg-ins"><p>Join us for<br>our anniversary party 🎉</p><small>Nov 8 · 7 PM</small></div><div class="cg-cv"><div class="fr"><b></b><small>Tap to open</small></div><div class="bk">')+mdImg(1)+'</div></div>';w.querySelector('.fr b').textContent=x;s.append(w);
  const cv=w.querySelector('.cg-cv');let open=false,real=0;const tl=gsap.timeline({paused:true}).to(cv,{rotationY:-180,duration:.9,ease:'power2.inOut'}).to(w,{xPercent:50,duration:.9,ease:'power2.inOut'},0);
  const tog=()=>{open=!open;open?tl.play():tl.reverse()};w.onclick=()=>{real=Date.now();tog()};card._timers.push(setInterval(()=>{if(Date.now()-real>5000)tog()},2600))},
308(s,x,card){const f=lyPage(s);f.insertAdjacentHTML('beforeend','<i class="pg-lb"></i><div class="pg-ct"><b></b><i class="ly-bl"></i><i class="ly-bl s"></i><div class="pg-row"><i></i><i></i><i></i></div></div>');f.querySelector('.pg-ct b').textContent=x;const bar=f.querySelector('.pg-lb'),ct=f.querySelector('.pg-ct');
  gsap.timeline({repeat:-1,repeatDelay:.8}).set(ct.children,{opacity:0,y:10}).set(bar,{scaleX:0,opacity:1}).to(bar,{scaleX:.3,duration:.4,ease:'power2.out'}).to(bar,{scaleX:.7,duration:1.2,ease:'power1.inOut'}).to(bar,{scaleX:1,duration:.25,ease:'power1.in'}).to(bar,{opacity:0,duration:.3}).to(ct.children,{opacity:1,y:0,duration:.5,stagger:.08,ease:'power2.out'},'-=.2').to({},{duration:1.6})},
309(s,x,card){const ws=words(x).slice(0,4);const w=el('div','pg-st');w.innerHTML='<div class="pg-sl"><i></i></div>'+ws.map((t,i)=>`<div class="pg-sp"><b>${i+1}</b><span></span></div>`).join('')+TL('<div class="pg-sb"><button class="pv">上一步</button><button class="nx">下一步</button></div>','<div class="pg-sb"><button class="pv">Back</button><button class="nx">Next</button></div>');w.querySelectorAll('.pg-sp span').forEach((sp,i)=>sp.textContent=ws[i]);s.append(w);
  const ps=[...w.querySelectorAll('.pg-sp')],fill=w.querySelector('.pg-sl i');let cur=0,real=0;const go=i=>{cur=Math.max(0,Math.min(ps.length-1,i));ps.forEach((p,j)=>{p.classList.toggle('done',j<cur);p.classList.toggle('on',j===cur)});fill.style.transform=`scaleX(${cur/(ps.length-1)})`};go(0);
  w.querySelector('.nx').onclick=()=>{real=Date.now();go(cur+1)};w.querySelector('.pv').onclick=()=>{real=Date.now();go(cur-1)};card._timers.push(setInterval(()=>{if(Date.now()-real>5000)go(cur===ps.length-1?0:cur+1)},1300))},
310(s,x,card){const f=lyPage(s,true);const ws=words(x);const nav=el('div','pg-mn');nav.innerHTML=TL('<span class="pg-mi">產品 ▾</span><span>方案</span><span>關於</span>','<span class="pg-mi">Products ▾</span><span>Pricing</span><span>About</span>');const pn=el('div','pg-mp');pn.innerHTML=[0,1,2].map(c=>'<div class="pg-mc"><small>'+[TL('服務','Services'),TL('資源','Resources'),TL('精選','Featured')][c]+'</small>'+(c<2?[0,1,2].map(r=>'<p><i></i><b></b></p>').join(''):'<div class="pg-mf">'+mdImg(1)+'</div>')+'</div>').join('');pn.querySelectorAll('p b').forEach((b,i)=>b.textContent=ws[i%ws.length]);f.querySelector('.ly-bar').append(nav);f.append(pn);
  const mi=nav.querySelector('.pg-mi');let real=0;const open=o=>f.classList.toggle('pg-open',o);mi.addEventListener('pointerenter',()=>{real=Date.now();open(true)});f.addEventListener('pointerleave',()=>open(false));pn.addEventListener('pointerenter',()=>real=Date.now());
  card._timers.push(setInterval(()=>{if(Date.now()-real>5000)open(!f.classList.contains('pg-open'))},1800))},
311(s,x,card){const f=lyPage(s);const ws=words(x);const vw=el('div','pg-vw');vw.innerHTML=TL('<div class="pg-p a"><ul></ul></div><div class="pg-p b"><button class="pg-back">‹ 返回</button><div class="pg-hero">','<div class="pg-p a"><ul></ul></div><div class="pg-p b"><button class="pg-back">‹ Back</button><div class="pg-hero">')+mdImg(2)+'</div><b></b><i class="ly-bl"></i><i class="ly-bl s"></i></div>';const ul=vw.querySelector('ul');ws.slice(0,4).forEach((t,i)=>{const li=el('li');li.innerHTML='<i></i><b></b><span>›</span>';li.querySelector('b').textContent=t;ul.append(li)});f.append(vw);
  const A=vw.querySelector('.a'),B=vw.querySelector('.b'),bt=B.querySelector('b');let inB=false,busy=false,real=0;gsap.set(B,{xPercent:100});
  const push=t=>{if(busy||inB)return;busy=true;inB=true;bt.textContent=t;gsap.timeline({onComplete:()=>busy=false}).to(A,{xPercent:-30,filter:'brightness(.6)',duration:.5,ease:'power3.inOut'},0).to(B,{xPercent:0,duration:.5,ease:'power3.inOut'},0)};
  const pop=()=>{if(busy||!inB)return;busy=true;inB=false;gsap.timeline({onComplete:()=>busy=false}).to(A,{xPercent:0,filter:'brightness(1)',duration:.45,ease:'power3.inOut'},0).to(B,{xPercent:100,duration:.45,ease:'power3.inOut'},0)};
  ul.querySelectorAll('li').forEach(li=>li.onclick=()=>{real=Date.now();push(li.querySelector('b').textContent)});B.querySelector('.pg-back').onclick=()=>{real=Date.now();pop()};let k=0;
  card._timers.push(setInterval(()=>{if(Date.now()-real<5000)return;inB?pop():push(ws[k++%ws.length])},1700))},
312(s,x,card){const w=el('div','pg-em');w.innerHTML=TL('<div class="pg-il"><i class="pg-box"></i><i class="pg-lid"></i><i class="pg-q">?</i><i class="pg-sh"></i></div><b></b><p>試試換個關鍵字，或看看熱門效果</p><button>瀏覽全部</button>','<div class="pg-il"><i class="pg-box"></i><i class="pg-lid"></i><i class="pg-q">?</i><i class="pg-sh"></i></div><b></b><p>Try another keyword, or see popular effects</p><button>Browse all</button>');w.querySelector('b').textContent=x;s.append(w);
  gsap.timeline({repeat:-1,repeatDelay:1.2}).from(w.querySelector('.pg-il'),{y:-20,opacity:0,duration:.6,ease:'bounce.out'}).to(w.querySelector('.pg-lid'),{rotation:-28,y:-6,duration:.35,ease:'back.out(3)'}).from(w.querySelector('.pg-q'),{y:14,scale:0,opacity:0,duration:.45,ease:'back.out(3)'},'-=.1').from(w.querySelectorAll('b,p,button'),{y:12,opacity:0,duration:.4,stagger:.08},'-=.2').to(w.querySelector('.pg-q'),{y:-4,duration:.6,yoyo:true,repeat:3,ease:'sine.inOut'}).to(w.querySelector('.pg-lid'),{rotation:0,y:0,duration:.3},'+=.2').to(w.querySelector('.pg-q'),{opacity:0,duration:.2},'<')},
313(s,x,card){const f=lyPage(s);f.insertAdjacentHTML('beforeend',TL('<div class="pg-pc"><b>首頁</b><i class="ly-bl"></i><i class="ly-bl s"></i><i class="ly-bl"></i></div><div class="pg-ck"><span class="pg-cki">🍪</span><p><b></b><br><small>我們使用 Cookie 改善瀏覽體驗。</small></p><div><button class="no">只用必要</button><button class="ok">全部接受</button></div></div>','<div class="pg-pc"><b>Home</b><i class="ly-bl"></i><i class="ly-bl s"></i><i class="ly-bl"></i></div><div class="pg-ck"><span class="pg-cki">🍪</span><p><b></b><br><small>We use cookies to improve your experience.</small></p><div><button class="no">Essential only</button><button class="ok">Accept all</button></div></div>'));f.querySelector('.pg-ck b').textContent=x;const ck=f.querySelector('.pg-ck');let real=0;
  const show=()=>{gsap.fromTo(ck,{yPercent:140,opacity:0},{yPercent:0,opacity:1,duration:.6,ease:'back.out(1.4)'});gsap.fromTo(ck.querySelector('.pg-cki'),{rotation:-40,scale:.4},{rotation:0,scale:1,duration:.7,ease:'elastic.out(1,.5)',delay:.25})};
  const hide=b=>{gsap.timeline().to(b,{scale:.92,duration:.08}).to(b,{scale:1,duration:.15}).to(ck,{yPercent:140,opacity:0,duration:.4,ease:'power3.in'})};
  ck.querySelectorAll('button').forEach(b=>b.onclick=()=>{real=Date.now();hide(b);setTimeout(show,1800)});show();card._timers.push(setInterval(()=>{if(Date.now()-real<5000)return;hide(ck.querySelector('.ok'));setTimeout(show,1400)},3600))},
314(s,x,card){const f=lyPage(s);f.insertAdjacentHTML('beforeend',TL('<div class="pg-pc"><b>文件</b><i class="ly-bl"></i><i class="ly-bl s"></i><i class="ly-bl"></i></div><div class="pg-bd"></div>','<div class="pg-pc"><b>Docs</b><i class="ly-bl"></i><i class="ly-bl s"></i><i class="ly-bl"></i></div><div class="pg-bd"></div>'));const dial=el('div','pg-dl');const A=[['✎',TL('新增筆記','New note')],['📷',TL('拍照','Take photo')],['🔗',TL('分享連結','Share link')]];dial.innerHTML=A.map(([i,l],k)=>`<div class="pg-da" style="--i:${k}"><span></span><button aria-label="${l}">${i}</button></div>`).join('')+TL('<button class="pg-fab" aria-label="更多">+</button>','<button class="pg-fab" aria-label="More">+</button>');dial.querySelectorAll('.pg-da span').forEach((sp,k)=>sp.textContent=A[k][1]);f.append(dial);
  let real=0;const tog=o=>f.classList.toggle('pg-dopen',o);dial.querySelector('.pg-fab').onclick=()=>{real=Date.now();tog(!f.classList.contains('pg-dopen'))};f.querySelector('.pg-bd').onclick=()=>{real=Date.now();tog(false)};
  card._timers.push(setInterval(()=>{if(Date.now()-real>5000)tog(!f.classList.contains('pg-dopen'))},1700))},
315(s,x){const sc=el('div','scr pg-is');const list=el('div','pg-il2');const sp=el('div','pg-ld',TL('<i></i><span>載入更多…</span>','<i></i><span>Loading more…</span>'));sc.append(list,sp);s.append(sc);let n=0;
  const add=k=>{const items=[];for(let i=0;i<k;i++){const c=el('div','pg-it');c.innerHTML=mdImg(n++)+TL('<b>貼文 #','<b>Post #')+n+'</b>';list.append(c);items.push(c)}return items};add(4);let loading=false;
  const step=()=>{const max=sc.scrollHeight-sc.clientHeight;gsap.to(sc,{scrollTop:max,duration:1.4,ease:'power1.inOut',onComplete:()=>{sp.classList.add('on');gsap.delayedCall(.9,()=>{sp.classList.remove('on');const it=add(2);gsap.from(it,{y:24,opacity:0,duration:.5,stagger:.12,ease:'power3.out'});if(n>=12){gsap.delayedCall(1.2,()=>{gsap.to(sc,{scrollTop:0,duration:.6,onComplete:()=>{list.innerHTML='';n=0;add(4);gsap.delayedCall(.6,step)}})})}else gsap.delayedCall(.9,step)})}})};
  gsap.delayedCall(.6,step)},
316(s,x,card){const ws=words(x);const w=el('div','pg-sbw');w.innerHTML=TL('<aside class="pg-side"><button class="pg-tg" aria-label="收合側欄">«</button>','<aside class="pg-side"><button class="pg-tg" aria-label="Collapse sidebar">«</button>')+['⌂','▦','✉','⚙'].map((ic,i)=>`<a class="${i?'':'on'}"><i>${ic}</i><span></span></a>`).join('')+TL('</aside><main class="pg-main"><b>儀表板</b><div class="pg-cards"><i></i><i></i><i></i></div><i class="ly-bl"></i><i class="ly-bl s"></i></main>','</aside><main class="pg-main"><b>Dashboard</b><div class="pg-cards"><i></i><i></i><i></i></div><i class="ly-bl"></i><i class="ly-bl s"></i></main>');w.querySelectorAll('.pg-side span').forEach((sp,i)=>sp.textContent=ws[i%ws.length]);s.append(w);
  let real=0;const tg=w.querySelector('.pg-tg');const tog=()=>{const c=w.classList.toggle('mini');tg.textContent=c?'»':'«';tg.setAttribute('aria-label',c?TL('展開側欄','Expand sidebar'):TL('收合側欄','Collapse sidebar'))};tg.onclick=()=>{real=Date.now();tog()};card._timers.push(setInterval(()=>{if(Date.now()-real>5000)tog()},2000))},
317(s,x,card){const f=lyPage(s);f.insertAdjacentHTML('beforeend',TL('<div class="pg-pc"><b>專案</b><i class="ly-bl"></i><i class="ly-bl s"></i></div><div class="pg-kb">⌘ K</div><div class="pg-cbd"></div><div class="pg-cp"><div class="pg-ci"><span>⌕</span><em></em><i class="pg-cur"></i></div><ul></ul></div>','<div class="pg-pc"><b>Projects</b><i class="ly-bl"></i><i class="ly-bl s"></i></div><div class="pg-kb">⌘ K</div><div class="pg-cbd"></div><div class="pg-cp"><div class="pg-ci"><span>⌕</span><em></em><i class="pg-cur"></i></div><ul></ul></div>'));
  const R=[TL('新增專案','New project'),TL('邀請成員','Invite member'),TL('切換主題','Switch theme'),TL('開啟設定','Open settings'),TL('搜尋文件','Search docs'),TL('登出','Log out')];const ul=f.querySelector('.pg-cp ul');R.forEach(r=>{const li=el('li');li.innerHTML='<b></b><kbd>↵</kbd>';li.querySelector('b').textContent=r;ul.append(li)});const lis=[...ul.children],em=f.querySelector('.pg-ci em'),cp=f.querySelector('.pg-cp'),kb=f.querySelector('.pg-kb');
  const q=TL('設定','Settings');const filt=t=>{lis.forEach(li=>li.style.display=!t||li.textContent.includes(t)?'':'none');const v=lis.filter(li=>li.style.display!=='none');lis.forEach(li=>li.classList.remove('on'));v[0]&&v[0].classList.add('on')};
  const tl=gsap.timeline({repeat:-1,repeatDelay:.8});tl.call(()=>{em.textContent='';filt('');f.classList.remove('pg-copen')}).to(kb,{scale:.85,duration:.1,yoyo:true,repeat:1},.6).call(()=>f.classList.add('pg-copen'),null,'+=.05');
  [...q].forEach((c,i)=>tl.call(()=>{em.textContent=q.slice(0,i+1);filt(q.slice(0,i+1))},null,'+='+(i?.25:.6)));tl.call(()=>lis.find(li=>li.classList.contains('on')).classList.add('hit'),null,'+=.7').call(()=>{lis.forEach(li=>li.classList.remove('hit'));f.classList.remove('pg-copen')},null,'+=.4').to({},{duration:1})},
318(s,x){const ws=words(x);const id='rt'+Math.random().toString(36).slice(2);s.insertAdjacentHTML('beforeend',`<svg class="sv-map" viewBox="0 0 320 180"><g class="sv-land"><path d="M20,40 C60,10 120,30 150,20 C190,8 230,30 270,22 C300,18 310,60 300,90 C292,120 310,150 270,160 C220,172 170,150 120,162 C80,172 30,160 22,128 C14,100 30,80 20,40Z"/></g><g class="sv-grid">${[...Array(7)].map((_,i)=>`<path d="M${i*50},0 V180"/>`).join('')}${[...Array(4)].map((_,i)=>`<path d="M0,${i*50+15} H320"/>`).join('')}</g><path id="${id}" class="sv-rt0" d="M60,130 C90,70 130,140 165,95 C200,50 230,110 262,58"/><path class="sv-rt" d="M60,130 C90,70 130,140 165,95 C200,50 230,110 262,58"/>${[[60,130],[165,95],[262,58]].map(([cx,cy],i)=>`<g class="sv-pin" transform="translate(${cx},${cy})"><path d="M0,0 C-7,-9 -9,-13 -9,-17 A9,9 0 1 1 9,-17 C9,-13 7,-9 0,0Z"/><circle cy="-17" r="3.4"/><text y="14" text-anchor="middle"></text></g>`).join('')}<g class="sv-car"><circle r="6"/><circle r="11" class="h"/></g></svg>`);
  const sv=s.querySelector('.sv-map');sv.querySelectorAll('.sv-pin text').forEach((t,i)=>t.textContent=ws[i%ws.length]);const pins=sv.querySelectorAll('.sv-pin'),car=sv.querySelector('.sv-car'),rt=sv.querySelector('.sv-rt');
  gsap.timeline({repeat:-1,repeatDelay:1}).set(car,{opacity:0}).from(pins,{y:'-=30',opacity:0,duration:.5,ease:'bounce.out',stagger:.15}).fromTo(rt,{drawSVG:'0%'},{drawSVG:'100%',duration:2.2,ease:'power1.inOut'},'+=.1').to(car,{opacity:1,duration:.2},'<').to(car,{motionPath:{path:'#'+id,align:'#'+id,alignOrigin:[.5,.5]},duration:2.2,ease:'power1.inOut'},'<').to(pins[2],{scale:1.3,transformOrigin:'50% 100%',duration:.2,yoyo:true,repeat:1}).to([rt,car],{opacity:0,duration:.5},'+=1')},
319(s,x,card){const w=el('div','sv-clk');w.innerHTML=`<svg viewBox="-50 -50 100 100"><circle r="46" class="f"/>${[...Array(60)].map((_,i)=>`<line y1="-43" y2="${i%5?-40.5:-38}" class="${i%5?'m':'h'}" transform="rotate(${i*6})"/>`).join('')}<line class="hh" y1="5" y2="-22"/><line class="mh" y1="7" y2="-32"/><g class="sh"><line y1="10" y2="-37"/><circle r="2.4"/></g><circle r="1.6" class="c"/></svg><b></b>`;w.querySelector('b').textContent=x;s.append(w);const [hh,mh,sh]=['.hh','.mh','.sh'].map(q=>w.querySelector(q));
  ticks.set(card,()=>{const d=new Date(),ms=d.getMilliseconds(),sec=d.getSeconds()+ms/1000,mn=d.getMinutes()+sec/60,hr=d.getHours()%12+mn/60;
    // 秒針：每秒跳一格並帶一點回彈（前 150ms 內完成）
    const st=Math.floor(sec),k=Math.min(1,ms/150),e=1+2.2*Math.pow(k-1,3)+1.2*Math.pow(k-1,2);sh.setAttribute('transform',`rotate(${(st-1+e)*6})`);mh.setAttribute('transform',`rotate(${mn*6})`);hh.setAttribute('transform',`rotate(${hr*30})`)})},
320(s,x){const w=el('div','sv-wx');const L=[[TL('晴','Sunny'),'<g class="sun"><circle r="9"/>'+[...Array(8)].map((_,i)=>`<line x1="0" y1="-14" x2="0" y2="-19" transform="rotate(${i*45})"/>`).join('')+'</g>'],[TL('多雲','Cloudy'),'<g class="sun s2"><circle cx="-6" cy="-6" r="7"/></g><path class="cl" d="M-14,8 A7,7 0 0 1 -9,-4 A9,9 0 0 1 8,-6 A7,7 0 0 1 14,8 Z"/>'],[TL('雨','Rain'),'<path class="cl" d="M-14,2 A7,7 0 0 1 -9,-10 A9,9 0 0 1 8,-12 A7,7 0 0 1 14,2 Z"/>'+[-8,0,8].map((xx,i)=>`<line class="rd" style="--i:${i}" x1="${xx}" y1="7" x2="${xx-2}" y2="13"/>`).join('')],[TL('雷','Storm'),'<path class="cl" d="M-14,0 A7,7 0 0 1 -9,-12 A9,9 0 0 1 8,-14 A7,7 0 0 1 14,0 Z"/><path class="bolt" d="M2,2 L-4,11 L1,11 L-3,19 L6,8 L1,8 L4,2Z"/>']];
  w.innerHTML=L.map(([l,g])=>`<div class="sv-wi"><svg viewBox="-22 -22 44 44">${g}</svg><span>${l}</span></div>`).join('');s.append(w)},
321(s,x,card){const w=el('div','sv-mq');w.innerHTML='<div class="sv-sel"><svg><rect x="1" y="1" width="100%" height="100%" rx="2"/></svg>'+['tl','tr','bl','br'].map(k=>`<i class="${k}"></i>`).join('')+'<span class="sv-dim"></span></div><b class="sv-mt"></b>';w.querySelector('.sv-mt').textContent=x;s.append(w);
  const sel=w.querySelector('.sv-sel'),dim=w.querySelector('.sv-dim');const upd=()=>{dim.textContent=Math.round(sel.offsetWidth*3)+' × '+Math.round(sel.offsetHeight*3)};card._timers.push(setInterval(upd,90));upd()},
322(s,x,card){const w=el('div','sv-blw');w.innerHTML='<svg viewBox="-60 -60 120 120"><path class="b2"/><path class="b1"/></svg>';const t=T(x,Math.min(11,50/chars(x).length));t.classList.add('sv-blt');w.append(t);s.append(w);const [p2,p1]=w.querySelectorAll('path');
  const shape=(t,R,seed)=>{const N=8,pts=[];for(let i=0;i<N;i++){const a=i/N*Math.PI*2,r=R+R*.16*Math.sin(t*1.1+i*1.7+seed)+R*.1*Math.sin(t*.7+i*2.9+seed*2);pts.push([Math.cos(a)*r,Math.sin(a)*r])}
    let d='';for(let i=0;i<N;i++){const p0=pts[(i-1+N)%N],a=pts[i],b=pts[(i+1)%N],c=pts[(i+2)%N];if(!i)d+=`M${a[0].toFixed(1)},${a[1].toFixed(1)}`;d+=`C${(a[0]+(b[0]-p0[0])/6).toFixed(1)},${(a[1]+(b[1]-p0[1])/6).toFixed(1)} ${(b[0]-(c[0]-a[0])/6).toFixed(1)},${(b[1]-(c[1]-a[1])/6).toFixed(1)} ${b[0].toFixed(1)},${b[1].toFixed(1)}`}return d+'Z'};
  ticks.set(card,t=>{p1.setAttribute('d',shape(t,40,0));p2.setAttribute('d',shape(t*.8,46,3))})},
323(s,x){const w=el('div','sv-bdg');w.innerHTML='<svg viewBox="-60 -60 120 120"><g class="sv-rays">'+[...Array(12)].map((_,i)=>`<line y1="-40" y2="-52" transform="rotate(${i*30})"/>`).join('')+TL('</g><path class="sv-hex" d="M0,-36 L31,-18 L31,18 L0,36 L-31,18 L-31,-18Z"/><path class="sv-star" d="M0,-16 L4.7,-6.5 L15.2,-4.9 L7.6,2.5 L9.4,12.9 L0,8 L-9.4,12.9 L-7.6,2.5 L-15.2,-4.9 L-4.7,-6.5Z"/></svg><b></b><small>成就解鎖</small>','</g><path class="sv-hex" d="M0,-36 L31,-18 L31,18 L0,36 L-31,18 L-31,-18Z"/><path class="sv-star" d="M0,-16 L4.7,-6.5 L15.2,-4.9 L7.6,2.5 L9.4,12.9 L0,8 L-9.4,12.9 L-7.6,2.5 L-15.2,-4.9 L-4.7,-6.5Z"/></svg><b></b><small>Achievement unlocked</small>');w.querySelector('b').textContent=x;s.append(w);
  const hex=w.querySelector('.sv-hex'),st=w.querySelector('.sv-star'),rays=w.querySelectorAll('.sv-rays line');
  gsap.timeline({repeat:-1,repeatDelay:1.4}).set(hex,{fillOpacity:0}).fromTo(hex,{drawSVG:'0%'},{drawSVG:'100%',duration:.8,ease:'power2.inOut'}).to(hex,{fillOpacity:1,duration:.3}).fromTo(st,{scale:3,opacity:0,rotation:-60,transformOrigin:'50% 50%'},{scale:1,opacity:1,rotation:0,duration:.45,ease:'back.out(2.2)'},'-=.1').fromTo(rays,{drawSVG:'0% 0%'},{keyframes:[{drawSVG:'0% 100%',duration:.25},{drawSVG:'100% 100%',duration:.3}],stagger:.015,ease:'power2.out'},'-=.15').from(w.querySelectorAll('b,small'),{y:10,opacity:0,duration:.4,stagger:.08},'<').to(w.querySelector('svg'),{scale:1.06,duration:.15,yoyo:true,repeat:1,transformOrigin:'50% 50%'},'<').to(w,{opacity:0,duration:.4},'+=2.2').set(w,{opacity:1})},
324(s,x){const id='ecg'+Math.random().toString(36).slice(2);const seg=o=>`L${o+20},50 L${o+26},46 L${o+30},50 L${o+36},50 L${o+39},56 L${o+43},18 L${o+47},68 L${o+51},50 L${o+60},50 L${o+66},43 L${o+74},50 L${o+80},50`;let d='M0,50 ';for(let o=0;o<320;o+=80)d+=seg(o)+' ';
  s.insertAdjacentHTML('beforeend',`<div class="sv-ecg"><svg viewBox="0 0 320 100" preserveAspectRatio="none"><defs><pattern id="${id}g" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16,0 H0 V16" fill="none"/></pattern></defs><rect width="320" height="100" fill="url(#${id}g)" class="gr"/><path id="${id}" class="tr" d="${d}"/><circle class="hd" r="2.6"/></svg><div class="sv-bpm"><b>72</b><small>BPM</small><span class="hrt">♥</span></div></div>`);
  const w=s.querySelector('.sv-ecg'),tr=w.querySelector('.tr'),hd=w.querySelector('.hd'),bpm=w.querySelector('.sv-bpm b'),hrt=w.querySelector('.hrt');
  gsap.timeline({repeat:-1}).fromTo(tr,{drawSVG:'0% 0%'},{drawSVG:'0% 100%',duration:3,ease:'none'}).to(hd,{motionPath:{path:'#'+id,align:'#'+id,alignOrigin:[.5,.5]},duration:3,ease:'none'},0).to(tr,{drawSVG:'100% 100%',duration:.6,ease:'none'});
  gsap.to(hrt,{scale:1.35,duration:.12,yoyo:true,repeat:-1,repeatDelay:.6,ease:'power2.out'});gsap.to({},{duration:1.5,repeat:-1,onRepeat:()=>bpm.textContent=70+Math.round(Math.random()*6)})},
325(s,x){const w=el('div','sv-tree');const B=[['M80,118 C80,95 78,80 80,60','t'],['M80,92 C70,86 60,80 54,70',''],['M80,82 C92,76 102,68 108,56',''],['M80,66 C74,58 70,50 70,40',''],['M80,62 C86,54 92,48 96,38',''],['M54,70 C48,66 44,60 42,54','s'],['M108,56 C114,52 118,46 120,40','s']];const LV=[[54,70],[42,54],[108,56],[120,40],[70,40],[96,38],[80,60],[62,78],[100,66]];
  w.innerHTML=`<svg viewBox="0 0 160 125"><path class="gd" d="M30,118 H130"/>${B.map(([d,c])=>`<path class="br ${c}" d="${d}"/>`).join('')}${LV.map(([cx,cy],i)=>`<g class="lf" transform="translate(${cx},${cy}) rotate(${(i*47)%360})"><path d="M0,0 C4,-5 10,-5 13,0 C10,5 4,5 0,0Z"/></g>`).join('')}</svg><b></b>`;w.querySelector('b').textContent=x;s.append(w);
  const br=w.querySelectorAll('.br'),lf=w.querySelectorAll('.lf path');
  gsap.timeline({repeat:-1,repeatDelay:1}).set(lf,{scale:0,transformOrigin:'0% 50%'}).fromTo(br[0],{drawSVG:'0%'},{drawSVG:'100%',duration:.8,ease:'power2.out'}).fromTo([...br].slice(1,5),{drawSVG:'0%'},{drawSVG:'100%',duration:.6,stagger:.12,ease:'power2.out'},'-=.3').fromTo([...br].slice(5),{drawSVG:'0%'},{drawSVG:'100%',duration:.4,stagger:.1},'-=.2').to(lf,{scale:1,duration:.5,ease:'back.out(2.5)',stagger:{each:.07,from:'random'}},'-=.2').from(w.querySelector('b'),{y:8,opacity:0,duration:.4},'-=.2').to(w,{opacity:0,duration:.5},'+=1.6').set(w,{opacity:1})},
326(s,x){const gear=(r,n,d)=>{let p='';const st=Math.PI*2/n;for(let i=0;i<n;i++){const a=i*st;const pts=[[a,r-d],[a+st*.15,r],[a+st*.45,r],[a+st*.6,r-d]];pts.forEach(([aa,rr],k)=>p+=(i||k?'L':'M')+(Math.cos(aa)*rr).toFixed(2)+','+(Math.sin(aa)*rr).toFixed(2))}return p+'Z'};
  const G=[[0,0,34,16,'a'],[49,-8,20,10,'b'],[-40,22.6,16,8,'c']];
  s.insertAdjacentHTML('beforeend',`<div class="sv-gr"><svg viewBox="-90 -60 180 120">${G.map(([cx,cy,r,n,c])=>`<g transform="translate(${cx},${cy})"><g class="sv-g ${c}"><path d="${gear(r,n,r*.16)}"/><circle r="${r*.32}"/>${r>25?[0,1,2,3,4,5].map(i=>`<circle class="hl" r="${r*.1}" cx="${(Math.cos(i*Math.PI/3)*r*.58).toFixed(1)}" cy="${(Math.sin(i*Math.PI/3)*r*.58).toFixed(1)}"/>`).join(''):''}</g></g>`).join('')}</svg><b></b></div>`);
  const gr=s.querySelector('.sv-gr');gr.querySelector('b').textContent=x;const [a,b2,c]=gr.querySelectorAll('.sv-g');const T0=8;
  gsap.to(a,{rotation:360,duration:T0,ease:'none',repeat:-1,svgOrigin:'0 0'});gsap.fromTo(b2,{rotation:11},{rotation:11-360*16/10,duration:T0,ease:'none',repeat:-1,svgOrigin:'0 0'});gsap.fromTo(c,{rotation:6},{rotation:6-360*16/8,duration:T0,ease:'none',repeat:-1,svgOrigin:'0 0'})},
327(s,x){const arcs=[];for(let i=0;i<7;i++){const rx=6+i*4.2,ry=8+i*5,gap=i%2?.7:.35;arcs.push(`M${(-rx*Math.sin(gap)).toFixed(1)},${(ry*Math.cos(gap)).toFixed(1)} A${rx},${ry} 0 1 1 ${(rx*Math.sin(gap*.6)).toFixed(1)},${(ry*Math.cos(gap*.6)).toFixed(1)}`)}
  s.insertAdjacentHTML('beforeend',`<div class="sv-fp"><div class="sv-fb"><svg viewBox="-40 -42 80 80">${arcs.map(d=>`<path class="ar" d="${d}"/>`).join('')}<path class="ok" d="M-14,0 L-4,10 L16,-12"/></svg><i class="sv-scan"></i></div><b>${TL('請輕觸感應區','Touch the sensor')}</b></div>`);
  const w=s.querySelector('.sv-fp'),ar=w.querySelectorAll('.ar'),ok=w.querySelector('.ok'),sc=w.querySelector('.sv-scan'),lb=w.querySelector('b');
  gsap.timeline({repeat:-1,repeatDelay:1}).call(()=>{lb.textContent=TL('請輕觸感應區','Touch the sensor');w.classList.remove('done')}).set(ok,{drawSVG:'0%'}).set(ar,{opacity:1}).fromTo(ar,{drawSVG:'0%'},{drawSVG:'100%',duration:.7,stagger:.07,ease:'power1.inOut'}).call(()=>lb.textContent=TL('掃描中…','Scanning…')).fromTo(sc,{top:'0%',opacity:1},{top:'100%',duration:.8,ease:'power1.inOut',yoyo:true,repeat:1}).to(sc,{opacity:0,duration:.1}).call(()=>{w.classList.add('done');lb.textContent=x}).to(ar,{opacity:.15,duration:.3}).to(ok,{drawSVG:'100%',duration:.4,ease:'power2.out'},'<.1').to({},{duration:1.6})},
// ---------- 328–331 物理・撕貼紙・揉紙（參考 Framer Marketplace 靈感） ----------
// 328 重力標籤堆：Verlet 物理，每個標籤 = 一串圓形粒子 + 距離約束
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
      c.fillText(b.w,0,1);c.restore()})}})},

// 329 掛繩識別證：繩子是一串 Verlet 粒子，證件用上下兩點決定擺動角度，水平速度帶出翻面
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
    c.restore()}})},

// 330 撕貼紙：游標靠近時最近的角跟著游標翻起（摺線 = 角與游標連線的垂直平分線），點一下整張撕掉再貼新的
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
      st.x+=(st.tx-st.x)*.2;st.y+=(st.ty-st.y)*.2}render()})},

// 331 揉紙攤開：圖片切成三角網格，每格用仿射變換貼圖，依深度排序並依法線打光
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
      const df=dot-L[2]/ll;path();c.fillStyle=df<0?`rgba(0,0,0,${Math.min(.6,-df*(e<1?1.3:.7))})`:`rgba(255,255,255,${Math.min(.35,df*(e<1?1.3:.7))})`;c.fill()})}})},
// 332 液態玻璃翻牌：從游標進入的那一邊翻面；玻璃 = 卡片裡放一份模糊放大的背景（不用 backdrop-filter，3D 裡也穩）
332(s,x,card){s.classList.add('fx332');
  const scene=()=>el('div','lg-sc','<i class="sun"></i><i class="m m1"></i><i class="m m2"></i><i class="m m3"></i>');
  const face=(cls,html)=>{const f=el('div','lg-face '+cls);const g=el('div','lg-gl');g.append(scene());f.append(g,el('div','lg-sw'),el('div','lg-rim'),el('div','lg-in',html));return f};
  s.append(scene());const sh=el('div','lg-shadow'),wrap=el('div','lg-w'),cd=el('div','lg-card');
  const fr=face('front','<span class="lg-chip">01 — Vision</span><b class="lg-ic">↻</b><h3></h3>');fr.querySelector('h3').textContent=x;
  const bk=face('back',TL('<span class="lg-chip">02 — Detail</span><h4>把細節藏在背面</h4><p>游標從哪一邊進來，卡片就從那一邊翻過去。</p><span class="lg-btn">查看作品 →</span>','<span class="lg-chip">02 — Detail</span><h4>Details on the back</h4><p>The card flips toward whichever side the cursor enters from.</p><span class="lg-btn">View work →</span>'));
  cd.append(fr,bk);wrap.append(sh,cd);s.append(wrap);
  const st={rx:0,ry:0,tx:0,ty:0,flipped:false};let auto=performance.now()/1000+2.5,hover=false;
  const render=()=>{const r=Math.abs(st.ry)+Math.abs(st.rx),k=Math.abs(Math.cos(r*Math.PI/180));
    cd.style.transform=`rotateX(${st.rx+st.tx}deg) rotateY(${st.ry+st.ty}deg)`;
    cd.style.setProperty('--sw',((r%360)/180).toFixed(3));cd.style.setProperty('--pa',(r*1.5+st.ty*4)+'deg');
    sh.style.transform=`scale(${.62+.38*k},${.8+.2*k})`;sh.style.opacity=.35+.4*k};
  const flip=(edge)=>{if(st.flipped)return;st.flipped=true;const axY=edge==='l'||edge==='r';
    bk.style.transform=axY?'rotateY(180deg)':'rotateX(180deg)';st.rx=0;st.ry=0;
    gsap.to(st,{[axY?'ry':'rx']:{l:180,r:-180,t:-180,b:180}[edge],duration:1.1,ease:'elastic.out(1,.7)',onUpdate:render,overwrite:'auto'})};
  const unflip=()=>{if(!st.flipped)return;st.flipped=false;gsap.to(st,{rx:0,ry:0,duration:1.1,ease:'elastic.out(1,.7)',onUpdate:render,overwrite:'auto'})};
  const edgeOf=e=>{const r=cd.getBoundingClientRect(),dx=(e.clientX-(r.left+r.width/2))/(r.width/2),dy=(e.clientY-(r.top+r.height/2))/(r.height/2);
    return Math.abs(dx)>Math.abs(dy)?(dx<0?'l':'r'):(dy<0?'t':'b')};
  const tilt=e=>{const r=wrap.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
    gsap.to(st,{ty:px*14,tx:-py*14,duration:.5,ease:'power2.out',onUpdate:render});cd.style.setProperty('--mx',(px+.5)*100+'%');cd.style.setProperty('--my',(py+.5)*100+'%')};
  const en=e=>{if(e.pointerType==='touch')return;hover=true;flip(edgeOf(e))},mv=e=>{if(e.pointerType!=='touch')tilt(e)},
    lv=e=>{if(e.pointerType==='touch')return;hover=false;unflip();gsap.to(st,{tx:0,ty:0,duration:.6,onUpdate:render})},
    dn=e=>{if(e.pointerType!=='touch')return;st.flipped?unflip():flip(edgeOf(e))};
  wrap.addEventListener('pointerenter',en);wrap.addEventListener('pointermove',mv);wrap.addEventListener('pointerleave',lv);wrap.addEventListener('pointerdown',dn);
  card._kill.push(()=>{wrap.removeEventListener('pointerenter',en);wrap.removeEventListener('pointermove',mv);wrap.removeEventListener('pointerleave',lv);wrap.removeEventListener('pointerdown',dn)});
  ticks.set(card,t=>{if(hover){auto=t+3;return}if(t>auto){if(st.flipped){unflip();auto=t+2.6}else{flip('lrtb'[Math.floor(Math.random()*4)]);auto=t+2.4}}});
  render()},
// 333 檔案抽屜推薦卡：推薦語索引卡收在木抽屜裡，選中的那張抽出來；hover 標籤會探頭、點卡片換卡、把抽出的卡往下拖就歸檔換下一張
333(s,x,card){const N=5,F=46,P=1.6,RY=14,slot=i=>F-3.2-(N-1-i)*P,a=accRGB(s),pp=[251,246,236],MIX=[.72,.42,.24,.58,.34];
  const D=[[TL('林語晴','Grace Lin'),TL('營運總監','Head of Operations'),TL('物流公司','Logistics'),TL('每週例會原本要拖一個小時，現在','Our weekly meeting used to drag on for an hour. Now '),null,TL('，大家離開時都清楚自己的下一步。',', and everyone leaves knowing their next step.'),5],
    [TL('周子豪','Leo Chou'),TL('創意總監','Creative Director'),TL('品牌顧問','Brand Consultancy'),TL('我們帶著一團模糊的想法來，他們把它整理成','We came with a fuzzy idea and they shaped it into a direction we can '),TL('終於說得清楚','finally explain'),TL('的方向，每一輪修改都讓作品更俐落。','. Every round of revisions made it sharper.'),5],
    [TL('陳思妤','Sophie Chen'),TL('產品經理','Product Manager'),TL('軟體公司','Software'),TL('時程清楚、回覆迅速，每個階段都','Clear timelines, fast replies; at every stage '),TL('不用猜','there’s no guessing'),TL('。臨時改需求，當天下午就收到新的計畫。','. When requirements changed last minute, we had a new plan that afternoon.'),5],
    [TL('黃柏翰','Ben Huang'),TL('共同創辦人','Co-founder'),TL('旅遊新創','Travel startup'),TL('改版後再也沒人來信問怎麼訂房，','Since the redesign, nobody emails asking how to book: '),TL('整個流程一看就懂','the whole flow is obvious'),TL('，客服終於有時間好好聊天。',', and support finally has time for real conversations.'),5],
    [TL('吳佳穎','Joy Wu'),TL('行銷主管','Marketing Lead'),TL('保養品牌','Skincare brand'),TL('每份初稿都比我們給的需求還精準，','Every first draft was sharper than our brief, '),TL('幾乎不用再改','barely needing changes'),TL('，連語氣和小細節都照顧到了。',', with the tone and small details all taken care of.'),4]];
  const dk=el('div','dk'),well=el('div','dk-well'),wl=el('div','dk-wall l'),wr=el('div','dk-wall r'),fl=el('div','dk-floor'),
    fr=el('div','dk-front','<div class="in"><div class="dk-pl"><div class="dk-pp"><b>ARCHIVE</b><small>Client feedback</small></div></div><div class="dk-hd"></div></div>');
  dk.append(well);
  const C=D.map((d,i)=>{const rgb=a.map((v,k)=>Math.round(v*MIX[i]+pp[k]*(1-MIX[i]))),dark=(.2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2])/255<.5,no=String(i+1).padStart(2,'0');
    const c=el('div','dk-c c'+(i%3));c.style.setProperty('--bg',`rgb(${rgb})`);c.style.setProperty('--fg',dark?'#faf8f2':'#1d1f1a');c.style.setProperty('--mk',dark?'rgba(255,255,255,.18)':'rgba(255,255,255,.62)');
    c.innerHTML=`<div class="dk-b"><div class="dk-tab"><span>${d[0]}</span><small>${no}</small></div><div class="dk-top"><span>No. ${no} · ${d[2]}</span><span class="dk-st">${'★'.repeat(d[6])}<i>${'★'.repeat(5-d[6])}</i></span></div><p class="dk-q">“${d[3]}<mark></mark>${d[5]}”</p><div class="dk-hr"></div><div class="dk-ft"><span class="dk-av">${d[0][0]}</span><div><b>${d[0]}</b><i>${d[1]}</i></div></div></div>`;
    c.querySelector('mark').textContent=d[4]??x;dk.append(c);return {c,o:{y:62}}});
  dk.append(fl,wl,wr,fr);s.append(dk);
  let cur=0,peek=-1,hover=false,drag=null,justDragged=false,next=performance.now()/1000+4.4;
  const put=i=>{C[i].c.style.transform=`translateY(${C[i].o.y}cqw)`};
  // 抽出的那張在最上層；其餘依序插在抽屜裡，越後面的越低、越靠前
  const lay=intro=>C.forEach((k,i)=>{const up=i===cur;k.c.classList.toggle('up',up);k.c.style.zIndex=up?60:i+1;
    gsap.to(k.o,{y:up?RY:slot(i)-(peek===i?.9:0),duration:.8,ease:'power3.out',delay:intro?(up?N*.07+.18:i*.07):0,overwrite:true,onUpdate:()=>put(i)})});
  const go=i=>{cur=(i+N)%N;peek=-1;lay()};
  C.forEach((_,i)=>put(i));gsap.to(C.map(k=>k.c),{opacity:1,duration:.3,stagger:.07,startAt:{opacity:0}});
  gsap.from([well,wl,wr,fr],{opacity:0,y:s.clientWidth*.04,duration:.6,ease:'power3.out'});lay(true);
  C.forEach((k,i)=>{const c=k.c;
    c.addEventListener('pointerenter',e=>{if(e.pointerType==='touch'||i===cur||drag)return;peek=i;lay()});
    c.addEventListener('pointerleave',()=>{if(peek===i){peek=-1;lay()}});
    c.addEventListener('click',()=>{if(justDragged)return;if(i!==cur){go(i);next=performance.now()/1000+4.4}});
    c.addEventListener('pointerdown',e=>{if(i!==cur)return;drag={i,y0:e.clientY,ly:e.clientY,t:performance.now(),v:0,u:s.clientWidth/100||1,moved:false};
      c.setPointerCapture(e.pointerId);gsap.killTweensOf(k.o);c.classList.add('grab')});
    c.addEventListener('pointermove',e=>{if(!drag||drag.i!==i)return;const now=performance.now();drag.v=(e.clientY-drag.ly)/drag.u/Math.max(1,now-drag.t)*1000;drag.t=now;drag.ly=e.clientY;
      const dy=(e.clientY-drag.y0)/drag.u;if(Math.abs(dy)>.6)drag.moved=true;k.o.y=RY+dy*.45;put(i)});
    const rel=()=>{if(!drag||drag.i!==i)return;const dy=(drag.ly-drag.y0)/drag.u,v=drag.v;justDragged=drag.moved;setTimeout(()=>justDragged=false,60);drag=null;c.classList.remove('grab');
      next=performance.now()/1000+4.4;if(dy>10||v>100)go(cur+1);else if(dy<-10||v<-100)go(cur-1);else lay()};
    c.addEventListener('pointerup',rel);c.addEventListener('pointercancel',rel)});
  const en=()=>{hover=true},lv=()=>{hover=false;if(peek>-1){peek=-1;lay()}};
  s.addEventListener('pointerenter',en);s.addEventListener('pointerleave',lv);
  card._kill.push(()=>{s.removeEventListener('pointerenter',en);s.removeEventListener('pointerleave',lv)});
  ticks.set(card,t=>{if(hover||drag){next=t+4.4;return}if(t>next){go(cur+1);next=t+3.4}})},
// 334 Bento 評價牆：卡片在兩種 Bento 排版間變形換位，內容淡出淡入、重點詞螢光筆劃過、數字跳動、滑過有聚光
334(s,x,card){s.classList.add('fx334');
  const L=[[[0,0,57,47],[58.6,0,41.4,47],[0,50.5,32.6,49.5],[34.2,50.5,32,49.5],[67.8,50.5,32.2,49.5]],
           [[0,0,31.5,100],[33.1,0,33.5,47],[68.2,0,31.8,47],[33.1,50.5,40.4,49.5],[75.1,50.5,24.9,49.5]]];
  const P=[[{t:'acc',n:TL('小林','Kobe'),r:TL('品牌設計','Brand design'),q:TL('一個下午就上手，<mark>比預期快了一個月</mark>。','Up and running in an afternoon, <mark>a month ahead of plan</mark>.')},
            {t:'cream',k:'num',v:3.4,d:1,suf:'×',lab:TL('交付速度','Delivery speed'),q:TL('報告從一天，<mark>變成一杯咖啡的時間</mark>。','Reports went from a day <mark>to a coffee break</mark>.')},
            {t:'pink',n:TL('阿哲','Jay'),r:TL('設計審查','Design review'),q:TL('像團隊裡多了<mark>一位資深設計師</mark>。','Like adding <mark>a senior designer</mark> to the team.')},
            {t:'photo',n:'Sofia',r:TL('營運主管','Ops Lead'),q:TL('回覆<mark>只要幾分鐘</mark>，不是幾天。','Replies in <mark>minutes</mark>, not days.'),tag:TL('優先支援','Priority support')},
            {t:'green',n:'Marcus',r:TL('團隊協作','Teamwork'),q:TL('交接清楚，<mark>說好哪天上線就哪天</mark>。','Clean handoffs, and <mark>launches land on the day promised</mark>.')}],
           [{t:'photo',n:'Priya',r:TL('工程經理','Engineering Manager'),q:TL('整個搬遷<mark>零失誤</mark>，順到不像真的。','The whole migration had <mark>zero errors</mark>, almost too smooth.'),tag:TL('案例分享','Case study')},
            {t:'cream',k:'num',v:-38,d:0,suf:'%',lab:TL('重工次數','Rework'),q:TL('<mark>改稿少了一大半</mark>。','<mark>Less than half the revisions</mark>.')},
            {t:'green',n:'Noah',r:TL('自動化','Automation'),q:TL('<mark>又快又美</mark>，全辦公室都在用。','<mark>Fast and beautiful</mark>; the whole office uses it.')},
            {t:'acc',n:'Chloe',r:TL('新創顧問','Startup Advisor'),q:TL('我會推薦給<mark>每一位創業朋友</mark>。','I recommend it to <mark>every founder I know</mark>.')},
            {t:'pink',n:'Hana',r:TL('客戶入口','Client portal'),q:TL('每個細節都<mark>被認真對待</mark>。','Every detail was <mark>taken seriously</mark>.')}]];
  const TH={acc:['var(--a)','#111'],cream:['#fbf7ef','#111'],pink:['#f2cde0','#111'],green:['#2f5b45','#fff'],photo:['#16171c','#fff']};
  const head=el('div','bt-hd',TL('<div><span class="bt-chip">● 客戶回饋</span><h3></h3></div><div class="bt-rt"><span class="bt-av"><i></i><i></i><i></i><i></i></span><b>0.0</b><span><em>★★★★★</em><small>共 128 則評價</small></span></div>','<div><span class="bt-chip">● Client feedback</span><h3></h3></div><div class="bt-rt"><span class="bt-av"><i></i><i></i><i></i><i></i></span><b>0.0</b><span><em>★★★★★</em><small>128 reviews</small></span></div>'));
  head.querySelector('h3').textContent=x;const grid=el('div','bt-g'),foot=el('div','bt-ft',TL('<span class="bt-pg">01 / 02</span><span class="bt-dots"><i class="on"></i><i></i></span><span class="bt-nav"><button aria-label="上一頁">‹</button><button aria-label="下一頁">›</button></span>','<span class="bt-pg">01 / 02</span><span class="bt-dots"><i class="on"></i><i></i></span><span class="bt-nav"><button aria-label="Previous page">‹</button><button aria-label="Next page">›</button></span>'));
  s.append(head,grid,foot);
  const C=L[0].map(()=>{const c=el('div','bt-c','<i class="bt-ph"></i><i class="bt-spot"></i><div class="bt-in"></div>');grid.append(c);return c});
  const html=d=>d.k==='num'?`<span class="bt-tag">${TL('數據','Data')}</span><b class="bt-num">0</b><small class="bt-lab">${d.lab}</small><p>${d.q}</p>`
    :`${d.tag?`<span class="bt-tag">${d.tag}</span>`:''}<div class="bt-who"><i class="bt-a">${d.n[0]}</i><span><b>${d.n} <em>✓</em></b><small>★★★★★</small></span></div><p>“${d.q}”</p><small class="bt-meta">${d.n} ・ ${d.r}</small>`;
  const setRect=(c,r,th,dur)=>gsap.to(c,{left:r[0]+'%',top:r[1]+'%',width:r[2]+'%',height:r[3]+'%',backgroundColor:TH[th][0],color:TH[th][1],duration:dur,ease:'power3.inOut'});
  const reveal=(i)=>{const ins=C.map(c=>c.querySelector('.bt-in'));gsap.fromTo(ins,{opacity:0,y:'1cqw'},{opacity:1,y:0,duration:.45,stagger:.06,ease:'power2.out'});
    gsap.fromTo(s.querySelectorAll('.bt-g mark'),{backgroundSize:'0% 100%'},{backgroundSize:'100% 100%',duration:.6,stagger:.12,delay:.35,ease:'power2.inOut'});
    P[i].forEach((d,k)=>{if(d.k!=='num')return;const o={v:0},n=C[k].querySelector('.bt-num');gsap.to(o,{v:d.v,duration:1.1,delay:.2,ease:'power2.out',onUpdate:()=>{n.textContent=(o.v<0?'−':'')+Math.abs(o.v).toFixed(d.d)+d.suf}})})};
  const fill=i=>P[i].forEach((d,k)=>{const c=C[k];c.dataset.t=d.t;c.querySelector('.bt-in').innerHTML=html(d);gsap.to(c.querySelector('.bt-ph'),{opacity:d.t==='photo'?1:0,duration:.5})});
  let pg=0,busy=false,hov=false,timer=null;
  const go=i=>{if(busy||i===pg)return;busy=true;const ins=C.map(c=>c.querySelector('.bt-in'));
    gsap.to(ins,{opacity:0,y:'-.8cqw',duration:.25,stagger:.03,ease:'power1.in',onComplete:()=>{pg=i;fill(i);gsap.set(ins,{opacity:0});
      C.forEach((c,k)=>setRect(c,L[i][k],P[i][k].t,.8).delay(k*.04));
      gsap.delayedCall(.55,()=>{reveal(i);busy=false});
      foot.querySelector('.bt-pg').textContent=`0${i+1} / 02`;foot.querySelectorAll('.bt-dots i').forEach((d,k)=>d.classList.toggle('on',k===i))}})};
  const loop=()=>{timer=gsap.delayedCall(4.2,()=>{if(!hov)go(1-pg);loop()})};
  fill(0);C.forEach((c,k)=>{const r=L[0][k];gsap.set(c,{left:r[0]+'%',top:r[1]+'%',width:r[2]+'%',height:r[3]+'%',backgroundColor:TH[P[0][k].t][0],color:TH[P[0][k].t][1]})});
  gsap.from(C,{opacity:0,y:'2cqw',scale:.96,duration:.6,stagger:.07,ease:'power3.out',clearProps:'transform'});reveal(0);
  const rt={v:0},rb=head.querySelector('.bt-rt b');gsap.to(rt,{v:4.9,duration:1.2,ease:'power2.out',onUpdate:()=>rb.textContent=rt.v.toFixed(1)});loop();
  const [pv,nx]=foot.querySelectorAll('button');pv.onclick=()=>go(1-pg);nx.onclick=()=>go(1-pg);
  foot.querySelectorAll('.bt-dots i').forEach((d,k)=>d.onclick=()=>go(k));
  const mv=e=>{hov=true;C.forEach(c=>{const r=c.getBoundingClientRect();c.style.setProperty('--sx',e.clientX-r.left+'px');c.style.setProperty('--sy',e.clientY-r.top+'px')})},lv=()=>{hov=false};
  s.addEventListener('pointermove',mv);s.addEventListener('pointerleave',lv);
  card._kill.push(()=>{s.removeEventListener('pointermove',mv);s.removeEventListener('pointerleave',lv)})},
// 335 跟隨眼睛按鈕：按鈕裡一對眼睛，瞳孔追著游標（整個頁面都追），閒置時自己東張西望、偶爾眨眼
335(s,x,card){const b=el('span','eb'),t=el('span','eb-t'),E=el('span','eb-e');t.textContent=x;
  const eyes=[0,1].map(()=>{const o=el('i','eb-o'),p=el('b','eb-p');o.append(p);E.append(o);
    return {o,p,qx:gsap.quickTo(p,'x',{duration:.55,ease:'power3.out'}),qy:gsap.quickTo(p,'y',{duration:.55,ease:'power3.out'})}});
  b.append(t,E);s.append(b);
  // 瞳孔朝目標點移動，距離限制在眼白內（可動範圍 90%）
  const look=(cx,cy)=>eyes.forEach(e=>{const r=e.o.getBoundingClientRect(),m=(r.width-e.p.offsetWidth)/2*.9,dx=cx-(r.left+r.width/2),dy=cy-(r.top+r.height/2),d=Math.hypot(dx,dy)||1,k=Math.min(d,m)/d;e.qx(dx*k);e.qy(dy*k)});
  let last=-1e9,idle=0,blink=performance.now()/1000+1.6;
  const mv=e=>{last=performance.now();look(e.clientX,e.clientY)};
  window.addEventListener('pointermove',mv,{passive:true});window.addEventListener('pointerdown',mv,{passive:true});
  card._kill.push(()=>{window.removeEventListener('pointermove',mv);window.removeEventListener('pointerdown',mv)});
  ticks.set(card,tt=>{
    if(tt>blink){blink=tt+2+Math.random()*2.6;gsap.timeline().to(eyes.map(e=>e.o),{scaleY:.1,duration:.08,ease:'power1.in'}).to(eyes.map(e=>e.o),{scaleY:1,duration:.14,ease:'power1.out'})}
    if(performance.now()-last<2500||tt<idle)return;idle=tt+.9+Math.random()*1.3;
    const r=b.getBoundingClientRect(),a=Math.random()*Math.PI*2,R=Math.random()<.25?0:r.width;look(r.right-r.height+Math.cos(a)*R,r.top+r.height/2+Math.sin(a)*R)})},
// 336 旋鈕調整：拖曳（或點）旋鈕轉到該角度，刻度依數值亮起，數值平滑跟上；閒置時自己轉到隨機數值
336(s,x,card){const N=31,w=el('div','kb'),r=el('div','kb-r'),k=el('div','kb-k','<i class="kb-dot"></i>'),v=el('div','kb-v','<b>0</b><span></span>');v.querySelector('span').textContent=x;
  const T=[...Array(N)].map((_,i)=>{const t=el('i');t.style.rotate=(-135+270*i/(N-1))+'deg';r.append(t);return t});
  w.append(r,k,v);s.append(w);const nb=v.querySelector('b');
  let cur=0,tgt=0,lt=0,act=-1e9,demo=0,drag=false;
  // 指標相對旋鈕中心的角度（正上方 0°、順時針為正）對應到 0–100；底部 90° 的空檔不跨越，停在較近的一端
  const fromPt=e=>{const b=k.getBoundingClientRect(),a=Math.atan2(e.clientX-(b.left+b.width/2),-(e.clientY-(b.top+b.height/2)))*180/Math.PI;tgt=Math.abs(a)>135?(tgt>50?100:0):(a+135)/2.7};
  w.addEventListener('pointerdown',e=>{drag=true;act=performance.now();w.setPointerCapture(e.pointerId);k.classList.add('grab');fromPt(e)});
  w.addEventListener('pointermove',e=>{if(!drag)return;act=performance.now();fromPt(e)});
  const up=()=>{drag=false;k.classList.remove('grab')};w.addEventListener('pointerup',up);w.addEventListener('pointercancel',up);
  ticks.set(card,t=>{const dt=Math.min(.05,t-(lt||t));lt=t;if(!demo)demo=t+.6;
    if(!drag&&performance.now()-act>3000&&t>demo){demo=t+1.8;tgt=8+Math.random()*88}
    cur+=(tgt-cur)*Math.min(1,dt*9);k.style.rotate=(-135+cur*2.7)+'deg';nb.textContent=Math.round(cur);
    const on=cur>.5?Math.round(cur/100*(N-1)):-1;T.forEach((e,i)=>e.classList.toggle('on',i<=on))})},
// 337 表情反應選單：游標停在按鈕上，表情列從按鈕上方彈出；滑過的表情放大、旁邊的微放大並顯示名稱，點下去表情飛回按鈕
337(s,x,card){const R=[['👍',TL('讚','Like')],['❤️',TL('大心','Love')],['😆',TL('哈','Haha')],['😮',TL('哇','Wow')],['😢',TL('嗚','Sad')],['😡',TL('怒','Angry')]];
  const w=el('div','rx'),tray=el('div','rx-tr'),b=el('button','rx-b','<span class="rx-ic">👍</span><span class="rx-tx"></span>'),tx=b.querySelector('.rx-tx'),ic=b.querySelector('.rx-ic');tx.textContent=x;
  const E=R.map(([e,n])=>{const c=el('span','rx-e','<i class="rx-lb"></i><span class="rx-em"></span>');c.querySelector('.rx-lb').textContent=n;c.querySelector('.rx-em').textContent=e;tray.append(c);return c});
  w.append(tray,b);s.append(w);const ems=E.map(c=>c.querySelector('.rx-em')),lbs=E.map(c=>c.querySelector('.rx-lb'));
  gsap.set(tray,{autoAlpha:0});
  let open=false,pick=-1,hov=-1,ct=null,demoTl=null,act=-1e9,next=performance.now()/1000+1;
  const now=()=>performance.now();
  const show=()=>{if(open)return;open=true;gsap.fromTo(tray,{autoAlpha:0,y:'1.5cqw',scale:.7},{autoAlpha:1,y:0,scale:1,duration:.35,ease:'back.out(2)',overwrite:true});
    gsap.fromTo(ems,{y:'3cqw',scale:0},{y:0,scale:1,duration:.45,stagger:.045,delay:.05,ease:'back.out(2.4)',overwrite:true})};
  const mag=i=>{hov=i;ems.forEach((e,j)=>gsap.to(e,{scale:i<0?1:j===i?1.6:Math.abs(j-i)===1?1.12:.92,y:j===i?'-1.4cqw':0,duration:.25,ease:'power3.out',overwrite:'auto'}));lbs.forEach((l,j)=>l.classList.toggle('on',j===i))};
  const hide=()=>{if(!open)return;open=false;mag(-1);gsap.to(tray,{autoAlpha:0,y:'1cqw',scale:.85,duration:.2,ease:'power2.in',overwrite:true})};
  const setIc=i=>{pick=i;ic.textContent=i<0?'👍':R[i][0];tx.textContent=i<0?x:R[i][1];b.classList.toggle('on',i>=0);gsap.fromTo(b,{scale:1.14},{scale:1,duration:.6,ease:'elastic.out(1,.45)'})};
  // 選中的表情複製一份，從表情列沿弧線飛進按鈕的圖示位置
  const choose=i=>{const sr=s.getBoundingClientRect(),a=ems[i].getBoundingClientRect(),c=ic.getBoundingClientRect(),f=el('span','rx-fly');f.textContent=R[i][0];
    f.style.left=a.left+a.width/2-sr.left+'px';f.style.top=a.top+a.height/2-sr.top+'px';f.style.fontSize=getComputedStyle(ems[i]).fontSize;s.append(f);
    const dx=c.left+c.width/2-(a.left+a.width/2),dy=c.top+c.height/2-(a.top+a.height/2);gsap.set(f,{xPercent:-50,yPercent:-50,scale:1.6});
    gsap.to(f,{x:dx,duration:.5,ease:'power1.inOut'});gsap.to(f,{y:dy,duration:.5,ease:'back.in(1.7)'});gsap.to(f,{scale:.62,duration:.5,onComplete:()=>{f.remove();setIc(i)}});hide()};
  const stopDemo=()=>{if(demoTl){demoTl.kill();demoTl=null}};
  w.addEventListener('pointerenter',e=>{act=now();stopDemo();clearTimeout(ct);if(e.pointerType!=='touch')ct=setTimeout(show,250)});
  w.addEventListener('pointerleave',()=>{clearTimeout(ct);ct=setTimeout(hide,350)});
  E.forEach((c,i)=>{c.addEventListener('pointerenter',()=>{act=now();mag(i)});c.addEventListener('pointerleave',()=>{if(hov===i)mag(-1)});
    c.addEventListener('click',e=>{e.stopPropagation();act=now();stopDemo();choose(i)})});
  // 滑鼠點按鈕＝按讚／取消；觸控點按鈕＝打開或收起表情列
  b.addEventListener('click',e=>{act=now();stopDemo();clearTimeout(ct);if(e.pointerType==='touch'){open?hide():show();return}hide();setIc(pick>=0?-1:0)});
  card._kill.push(()=>{clearTimeout(ct);stopDemo()});
  ticks.set(card,t=>{if(demoTl||now()-act<3500||t<next)return;const k=1+Math.floor(Math.random()*5);
    demoTl=gsap.timeline({onComplete:()=>{demoTl=null;next=now()/1000+2.4}}).call(show);
    for(let j=0;j<=k;j++)demoTl.call(()=>mag(j),null,.6+j*.22);
    demoTl.call(()=>choose(k),null,.6+k*.22+.5).call(()=>setIc(-1),null,.6+k*.22+3.2)})},
// 338 黑膠唱盤：按播放時唱片轉速慢慢加快、唱臂擺上唱片並隨進度往內移；暫停時唱片慢慢停下、唱臂回到臂架
338(s,x,card){const tt=el('div','vn'),pl=el('div','vn-pl'),rec=el('div','vn-rec','<div class="vn-lab"><b></b><small>33⅓ RPM</small></div>'),sh=el('i','vn-sh'),
    arm=el('div','vn-arm','<i class="vn-cw"></i><i class="vn-rod"></i><i class="vn-hd"></i>'),pv=el('i','vn-pv'),
    info=el('div','vn-in','<small>NOW PLAYING</small><span class="vn-t">0:00</span><span class="vn-eq"><i></i><i></i><i></i><i></i></span><span class="vn-bar"><i></i></span>'),
    btn=el('button','vn-btn','<i class="vn-ico"></i>');btn.setAttribute('aria-label',TL('播放','Play'));
  rec.querySelector('b').textContent=x;pl.append(rec,sh);tt.append(pl,arm,pv,info,btn);s.append(tt);
  const tm=info.querySelector('.vn-t'),bar=info.querySelector('.vn-bar i'),A0=36,A1=47;
  const spin=gsap.to(rec,{rotation:'+=360',duration:1.8,ease:'none',repeat:-1});spin.timeScale(0);
  let playing=false,armOn=false,prog=0,lt=0,act=-1e9,next=performance.now()/1000+1;
  const play=()=>{if(playing)return;playing=true;armOn=false;tt.classList.add('on');gsap.to(spin,{timeScale:1,duration:1.4,ease:'power2.in'});
    gsap.to(arm,{rotation:A0+prog*(A1-A0),duration:.9,ease:'power2.inOut',overwrite:true,onComplete:()=>{armOn=playing}})};
  const pause=()=>{if(!playing)return;playing=false;armOn=false;tt.classList.remove('on');gsap.to(spin,{timeScale:0,duration:1.8,ease:'power2.out'});gsap.to(arm,{rotation:0,duration:.9,ease:'power2.inOut',overwrite:true})};
  const tog=()=>{act=performance.now();playing?pause():play()};btn.addEventListener('click',tog);rec.addEventListener('click',tog);
  ticks.set(card,t=>{const dt=Math.min(.05,t-(lt||t));lt=t;
    if(playing&&armOn){prog+=dt/24;if(prog>=1){prog=0;pause()}else gsap.set(arm,{rotation:A0+prog*(A1-A0)})}
    const sec=Math.floor(prog*180);tm.textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');bar.style.width=prog*100+'%';
    if(performance.now()-act>4000&&t>next){next=t+(playing?3:7);playing?pause():play()}})},
// 339 漢堡圖示變形：四種三條線的變形（旋轉成叉叉、變返回箭頭、滑出換成叉叉、收成一條線），點一下切換；閒置時依序示範
339(s,x,card){const V=[['a',TL('旋轉叉叉','Spin to X')],['b',TL('返回箭頭','Back arrow')],['c',TL('滑出換線','Slide swap')],['d',TL('收成一線','Collapse')]];
  const w=el('div','hm'),h=el('div','hm-h'),row=el('div','hm-r');h.textContent=x;
  const B=V.map(([k,n])=>{const c=el('div','hm-c'),b=el('button','hm-b hv-'+k,'<span class="hm-i"><i class="l1"></i><i class="l2"></i><i class="l3"></i>'+(k==='c'?'<i class="x1"></i><i class="x2"></i>':'')+'</span>'),lb=el('small');
    lb.textContent=n;b.setAttribute('aria-label',n);c.append(b,lb);row.append(c);return b});
  w.append(h,row);s.append(w);let act=-1e9,nx=performance.now()/1000+1,k=0;
  B.forEach(b=>b.addEventListener('click',()=>{act=performance.now();b.classList.toggle('on')}));
  ticks.set(card,t=>{if(performance.now()-act<3000||t<nx)return;B[k%4].classList.toggle('on');k++;nx=t+(k%4?.7:1.6)})},
// 340 百葉簾選單：點漢堡後五條直條由左到右依序往下蓋住頁面，選單大字再從遮罩裡往上滑出；關閉時文字往上滑走、直條由右到左往上收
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
  ticks.set(card,t=>{if(performance.now()-act<4000||t<nx)return;nx=t+(open?2:3.4);go(!open)})},
// 341 膠囊導覽變形：頂端的膠囊導覽列按漢堡後先微縮蓄力，再長寬一起撐開成圓角選單面板（圓角不變，像動態島），連結依序浮現；背景變暗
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
  ticks.set(card,t=>{if(performance.now()-act<4000||t<nx)return;nx=t+(open?2:3.4);go(!open)})},
// 342 扇形選單：圓形漢堡按鈕按下後轉成叉叉，五個圖示按鈕沿半圓弧依序彈出、弧線同時描繪出來；再按一次依相反順序收回
342(s,x,card){const IC=[[TL('首頁','Home'),'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>'],[TL('搜尋','Search'),'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'],
    [TL('收藏','Saved'),'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'],[TL('訊息','Messages'),'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'],[TL('個人','Profile'),'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/>']];
  const w=el('div','rdl'),arc=el('div','rdl-arc','<svg viewBox="0 0 40 22"><path pathLength="1" d="M2 20 A18 18 0 0 1 38 20"/></svg>'),hb=el('button','rdl-hb','<i></i><i></i><i></i>');hb.setAttribute('aria-label',x);
  const it=IC.map(([n,d])=>{const b=el('button','rdl-it',`<svg viewBox="0 0 24 24">${d}</svg>`);b.dataset.n=n;b.setAttribute('aria-label',n);w.append(b);return b});
  w.prepend(arc);w.append(hb);s.append(w);const path=arc.querySelector('path');
  gsap.set(it,{autoAlpha:0,scale:.2});gsap.set(path,{strokeDashoffset:1});
  let open=false,tl=null,act=-1e9,nx=performance.now()/1000+1.2;
  // 第 i 個圖示放在半徑 16cqw 的半圓上：角度從 180°（左）到 0°（右）
  const go=o=>{open=o;hb.classList.toggle('on',o);tl&&tl.kill();const u=s.clientWidth/100;
    tl=o?gsap.timeline().to(path,{strokeDashoffset:0,duration:.55,ease:'power2.out'}).to(it,{autoAlpha:1,scale:1,rotation:0,duration:.55,ease:'back.out(1.7)',stagger:.06,
        x:i=>16*u*Math.cos(Math.PI*(1-i/4)),y:i=>-16*u*Math.sin(Math.PI*(1-i/4)),startAt:{rotation:-120,x:0,y:0}},'<.05')
      :gsap.timeline().to(it,{autoAlpha:0,scale:.2,x:0,y:0,rotation:-90,duration:.35,ease:'back.in(1.4)',stagger:{each:.04,from:'end'}}).to(path,{strokeDashoffset:1,duration:.4,ease:'power2.in'},'<.1')};
  hb.addEventListener('click',()=>{act=performance.now();go(!open)});it.forEach(b=>b.addEventListener('click',()=>{act=performance.now();go(false)}));
  card._kill.push(()=>tl&&tl.kill());
  ticks.set(card,t=>{if(performance.now()-act<4000||t<nx)return;nx=t+(open?2:3.2);go(!open)})},
// 343 長按快速選單：長按清單某一列，該列先微微下壓，時間到就浮起放大、背景模糊變暗，旁邊彈出快速動作選單；點背景或選項收起
343(s,x,card){const ph=el('div','aph'),sc=el('div','aph-sc lpm-sc'),hd=el('div','lpm-hd'),dim=el('div','lpm-dim'),menu=el('div','lpm-mn');hd.textContent=x;
  const P=[[TL('小林','Kobe'),TL('週六的照片傳給你囉','Sent you Saturday’s photos'),'9:41'],[TL('設計組','Design team'),TL('新版首頁上線了！','New homepage is live!'),'9:12'],
    [TL('阿哲','Jay'),TL('明天幾點集合？','What time tomorrow?'),TL('昨天','Yesterday')],[TL('媽媽','Mom'),TL('記得帶外套','Bring a jacket'),TL('週一','Mon')],['Sofia',TL('收到，謝謝！','Got it, thanks!'),TL('週日','Sun')]];
  const AV=['var(--a)','#9fb4d8','#e8b9a6','#b9d4b0','#d6c3e8'];
  const rows=P.map(([n,m,t],i)=>{const r=el('div','lpm-r','<i class="lpm-av"></i><div class="lpm-tx"><b></b><span></span></div><small></small>');
    r.querySelector('.lpm-av').textContent=n[0];r.querySelector('.lpm-av').style.background=AV[i];r.querySelector('b').textContent=n;r.querySelector('span').textContent=m;r.querySelector('small').textContent=t;return r});
  const M=[[TL('回覆','Reply'),'<path d="M10 8L5 12l5 4M5 12h9a5 5 0 0 1 5 5"/>'],[TL('釘選','Pin'),'<path d="M9 4h6l-1 6 3 3H7l3-3zM12 13v7"/>'],
    [TL('標為已讀','Mark as read'),'<path d="M5 12l4 4 10-10"/>'],[TL('刪除','Delete'),'<path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/>',1]];
  const its=M.map(([n,d,red])=>{const e=el('div','lpm-it'+(red?' lpm-red':''),`<span></span><svg viewBox="0 0 24 24">${d}</svg>`);e.querySelector('span').textContent=n;menu.append(e);return e});
  sc.append(hd,...rows,dim,menu);ph.append(sc);s.append(ph);gsap.set([dim,menu],{autoAlpha:0});
  let open=-1,hold=null,act=-1e9,nx=performance.now()/1000+1.2,demoT=[];const now=()=>performance.now();
  const clr=()=>{clearTimeout(hold);hold=null;demoT.forEach(clearTimeout);demoT=[]};
  const press=i=>{gsap.to(rows[i],{scale:.96,duration:.45,ease:'power1.in',overwrite:true});hold=setTimeout(()=>{hold=null;show(i)},450)};
  const release=i=>{if(hold){clearTimeout(hold);hold=null;gsap.to(rows[i],{scale:1,duration:.3,ease:'back.out(2)',overwrite:true})}};
  // 選單放在該列下方；靠下面的列放不下就改放上方
  const show=i=>{open=i;const r=rows[i];r.classList.add('lpm-up');sc.classList.add('lpm-open');gsap.to(r,{scale:1.04,duration:.4,ease:'back.out(3)',overwrite:true});gsap.to(dim,{autoAlpha:1,duration:.3});
    const below=i<2,gap=sc.clientWidth*.03;menu.style.left=r.offsetLeft+'px';menu.style.top=(below?r.offsetTop+r.offsetHeight+gap:r.offsetTop-menu.offsetHeight-gap)+'px';
    gsap.fromTo(menu,{autoAlpha:0,scale:.3,transformOrigin:below?'15% 0%':'15% 100%'},{autoAlpha:1,scale:1,duration:.42,ease:'back.out(1.5)'});
    gsap.fromTo(its,{opacity:0,y:below?-6:6},{opacity:1,y:0,duration:.3,stagger:.04,delay:.08})};
  const hide=()=>{if(open<0)return;const r=rows[open];open=-1;sc.classList.remove('lpm-open');gsap.to(menu,{autoAlpha:0,scale:.85,duration:.2,ease:'power2.in'});gsap.to(dim,{autoAlpha:0,duration:.25});
    gsap.to(r,{scale:1,duration:.35,ease:'power2.out',overwrite:true,onComplete:()=>r.classList.remove('lpm-up')})};
  rows.forEach((r,i)=>{r.addEventListener('pointerdown',()=>{act=now();clr();if(open<0)press(i)});['pointerup','pointerleave','pointercancel'].forEach(t=>r.addEventListener(t,()=>release(i)))});
  dim.addEventListener('click',()=>{act=now();hide()});
  its.forEach(e=>e.addEventListener('click',()=>{act=now();e.classList.add('lpm-hit');setTimeout(()=>{e.classList.remove('lpm-hit');hide()},160)}));
  card._kill.push(clr);
  ticks.set(card,t=>{if(open>=0||hold||now()-act<3500||t<nx)return;nx=t+5;const i=Math.floor(Math.random()*4);press(i);demoT.push(setTimeout(()=>{if(now()-act>3500)hide()},2900))})},
// 344 下滑關閉全螢幕檢視：點縮圖放大成全螢幕；往下拖時照片跟著手指縮小、背景變透明，拖夠遠就飛回原本的縮圖位置，不夠就彈回
344(s,x,card){const ph=el('div','aph'),sc=el('div','aph-sc sdx-sc'),hd=el('div','sdx-hd'),gr=el('div','sdx-g'),vw=el('div','sdx-v'),bg=el('div','sdx-bg'),im=el('div','sdx-im'),hint=el('div','sdx-hint');
  hd.textContent=x;hint.textContent=TL('向下拖曳關閉','Drag down to close');
  const T=[...Array(9)].map((_,i)=>{const t=el('div','sdx-t',scene(...MD_P[(i*2+1)%MD_P.length]));gr.append(t);return t});
  vw.append(bg,im,hint);sc.append(hd,gr,vw);ph.append(sc);s.append(ph);gsap.set(bg,{opacity:0});gsap.set(hint,{autoAlpha:0});
  let cur=-1,busy=false,drag=null,act=-1e9,nx=performance.now()/1000+1.2,demo=null;const now=()=>performance.now();
  const rel=e=>{const R=sc.getBoundingClientRect(),r=e.getBoundingClientRect();return {left:r.left-R.left,top:r.top-R.top,width:r.width,height:r.height,R}};
  const open=i=>{if(cur>=0||busy)return;cur=i;busy=true;const t=T[i],a=rel(t),W=a.R.width,H=W*.75;im.innerHTML=scene(...MD_P[(i*2+1)%MD_P.length]);
    gsap.set(im,{left:a.left,top:a.top,width:a.width,height:a.height,x:0,y:0,scale:1,borderRadius:W*.03});t.style.visibility='hidden';vw.classList.add('sdx-on');
    gsap.to(im,{left:0,top:(a.R.height-H)/2,width:W,height:H,borderRadius:0,duration:.45,ease:'power3.out',onComplete:()=>busy=false});gsap.to(bg,{opacity:1,duration:.35});gsap.to(hint,{autoAlpha:1,duration:.3,delay:.4})};
  // 往下拖：縮小最多到 0.6 倍，背景透明度跟著拖的距離；往上拖有阻力
  const pull=(dx,dy)=>{const H=sc.clientHeight,d=Math.max(0,dy),k=dy<0?dy*.25:dy;gsap.set(im,{x:dx*(dy>0?1:.25),y:k,scale:1-Math.min(.4,d/H*.9)});bg.style.opacity=1-Math.min(1,d/(H*.45))};
  const back=()=>{gsap.to(im,{x:0,y:0,scale:1,duration:.45,ease:'back.out(1.6)'});gsap.to(bg,{opacity:1,duration:.3})};
  const close=()=>{if(cur<0)return;busy=true;const t=T[cur],b=rel(im),a=rel(t);gsap.set(im,{x:0,y:0,scale:1,left:b.left,top:b.top,width:b.width,height:b.height});gsap.to(hint,{autoAlpha:0,duration:.15});
    gsap.to(im,{left:a.left,top:a.top,width:a.width,height:a.height,borderRadius:a.R.width*.03,duration:.42,ease:'power3.inOut',onComplete:()=>{t.style.visibility='';vw.classList.remove('sdx-on');im.innerHTML='';cur=-1;busy=false}});
    gsap.to(bg,{opacity:0,duration:.35})};
  T.forEach((t,i)=>t.addEventListener('click',()=>{act=now();open(i)}));
  vw.addEventListener('pointerdown',e=>{if(busy)return;act=now();demo&&demo.kill();demo=null;vw.setPointerCapture(e.pointerId);gsap.killTweensOf(im,'x,y,scale');drag={x:e.clientX,y:e.clientY,ly:e.clientY,t:now(),v:0}});
  vw.addEventListener('pointermove',e=>{if(!drag)return;const n=now();drag.v=(e.clientY-drag.ly)/Math.max(1,n-drag.t)*1000;drag.ly=e.clientY;drag.t=n;pull(e.clientX-drag.x,e.clientY-drag.y)});
  const up=e=>{if(!drag)return;const dy=e.clientY-drag.y,v=drag.v;drag=null;act=now();const H=sc.clientHeight;dy>H*.22||(v>800&&dy>H*.08)?close():back()};
  vw.addEventListener('pointerup',up);vw.addEventListener('pointercancel',up);card._kill.push(()=>demo&&demo.kill());
  ticks.set(card,t=>{if(busy||drag||demo||now()-act<3500||t<nx)return;
    if(cur<0){open(Math.floor(Math.random()*9));nx=t+1.6;return}
    const o={d:0},H=sc.clientHeight;demo=gsap.to(o,{d:1,duration:.8,ease:'power1.inOut',onUpdate:()=>pull(o.d*H*.05,o.d*H*.3),onComplete:()=>{demo=null;close()}});nx=t+3.2})},
// 345 滾輪選擇器：像 iOS 的時間選擇器，三欄 3D 滾筒，拖曳後帶慣性滾動並吸附到選項；時、分可循環，上午／下午不循環
345(s,x,card){const w=el('div','pkw'),tp=el('div','pkw-tp','<small></small><b></b>'),body=el('div','pkw-b','<i class="pkw-band"></i>');tp.querySelector('small').textContent=x;
  const C=[{v:[...Array(12)].map((_,i)=>String(i+1)),cyc:1,r:6},{v:[...Array(12)].map((_,i)=>String(i*5).padStart(2,'0')),cyc:1,r:6},{v:[TL('上午','AM'),TL('下午','PM')],cyc:0,r:1}];
  const A=20,R=Math.tan(A/2*Math.PI/180);// 每格 20°，半徑 = 格高 / (2·tan 10°)
  C.forEach((c,ci)=>{c.n=c.v.length;c.col=el('div','pkw-c pkw-c'+ci);c.wr=el('div','pkw-w');c.col.append(c.wr);body.append(c.col);c.pool=[...Array(11)].map(()=>{const e=el('span','pkw-i');c.wr.append(e);return e})});
  w.append(tp,body);s.append(w);const bt=tp.querySelector('b');
  const md=(a,n)=>(a%n+n)%n,val=c=>c.v[md(Math.round(c.r),c.n)];
  const render=c=>{const base=Math.round(c.r);c.pool.forEach((e,k)=>{const idx=base+k-5,a=(idx-c.r)*A;
    if((!c.cyc&&(idx<0||idx>=c.n))||Math.abs(a)>=90){e.style.visibility='hidden';return}e.style.visibility='';e.textContent=c.v[md(idx,c.n)];
    e.style.transform=`translateZ(calc(var(--ih) / ${2*R})) rotateX(${-a}deg) translateZ(calc(var(--ih) / ${-2*R}))`;e.style.opacity=Math.max(0,Math.cos(a*Math.PI/180))**1.6;e.classList.toggle('on',idx===base)})};
  const sum=()=>{const h=val(C[0]),m=val(C[1]),ap=val(C[2]);bt.textContent=TL(`${ap} ${h}:${m}`,`${h}:${m} ${ap}`)};
  const go=(c,tg)=>{if(!c.cyc)tg=Math.max(0,Math.min(c.n-1,tg));const d=Math.abs(tg-c.r);gsap.to(c,{r:tg,duration:Math.min(1.4,.35+d*.07),ease:'power3.out',overwrite:true,onUpdate:()=>{render(c);sum()}})};
  C.forEach(c=>{render(c);let d=null;const ih=()=>c.pool[0].offsetHeight||1;
    c.col.addEventListener('pointerdown',e=>{act=performance.now();c.col.setPointerCapture(e.pointerId);gsap.killTweensOf(c);d={y:e.clientY,r:c.r,ly:e.clientY,t:performance.now(),v:0,mv:false}});
    c.col.addEventListener('pointermove',e=>{if(!d)return;const n=performance.now();d.v=-(e.clientY-d.ly)/ih()/Math.max(1,n-d.t)*1000;d.ly=e.clientY;d.t=n;if(Math.abs(e.clientY-d.y)>3)d.mv=true;
      let r=d.r-(e.clientY-d.y)/ih();if(!c.cyc)r=r<0?r*.35:r>c.n-1?c.n-1+(r-c.n+1)*.35:r;c.r=r;render(c);sum()});
    const up=e=>{if(!d)return;act=performance.now();if(!d.mv){const b=c.col.getBoundingClientRect();go(c,Math.round(c.r)+Math.round((e.clientY-(b.top+b.height/2))/ih()))}else go(c,Math.round(c.r+d.v*.18));d=null};
    c.col.addEventListener('pointerup',up);c.col.addEventListener('pointercancel',up)});
  sum();let act=-1e9,nx=performance.now()/1000+1;
  ticks.set(card,t=>{if(performance.now()-act<3500||t<nx)return;nx=t+3;C.forEach((c,i)=>gsap.delayedCall(i*.15,()=>{if(performance.now()-act<3500)return;
    go(c,c.cyc?Math.round(c.r)+(Math.random()<.5?-1:1)*(2+Math.floor(Math.random()*8)):1-Math.round(c.r))}))})},
// 346 按住錄音：按住麥克風開始錄音（按鈕放大、紅點閃、計時）；往左滑超過一段就取消（麥克風掉進垃圾桶），往上滑就鎖定成免持錄音，放開送出語音訊息
346(s,x,card){const MIC='<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',SEND='<svg viewBox="0 0 24 24"><path d="M4 12l16-8-6 16-3-6z"/></svg>';
  const w=el('div','hrc'),log=el('div','hrc-log'),bar=el('div','hrc-bar'),fld=el('div','hrc-f'),rec=el('div','hrc-rec','<i class="hrc-dot"></i><b class="hrc-t">0:00</b><span class="hrc-hint"></span>'),
    mic=el('button','hrc-mic',MIC),lk=el('div','hrc-lk','<svg viewBox="0 0 24 24"><rect x="6" y="11" width="12" height="9" rx="2"/><path class="hrc-sh" d="M9 11V8a3 3 0 0 1 6 0v3"/></svg><i>‹</i>'),
    bin=el('i','hrc-bin','<svg viewBox="0 0 24 24"><path class="hrc-lid" d="M5 7h14M10 7V5h4v2"/><path d="M7 7l1 13h8l1-13"/></svg>');
  fld.textContent=x;rec.querySelector('.hrc-hint').textContent=TL('‹ 滑動取消','‹ Slide to cancel');mic.setAttribute('aria-label',TL('按住錄音','Hold to record'));
  const bub=(me,txt)=>{const b=el('div','hrc-m'+(me?' hrc-me':''));b.textContent=txt;log.append(b);return b};
  bub(0,TL('今晚要不要一起吃飯？','Dinner tonight?'));bub(1,TL('好啊！我跟你說…','Sure! Let me tell you…'));
  bar.append(fld,rec,bin,mic);w.append(log,bar,lk);s.append(w);const tm=rec.querySelector('.hrc-t'),hint=rec.querySelector('.hrc-hint');
  gsap.set([rec,lk,bin],{autoAlpha:0});
  let st='idle',t0=0,act=-1e9,nx=performance.now()/1000+1.2,demo=null,p0=null,mode=0;const now=()=>performance.now();
  const start=()=>{st='rec';t0=now();mic.classList.add('hrc-on');gsap.to(mic,{scale:1.55,x:0,y:0,duration:.3,ease:'back.out(2)',overwrite:true});gsap.to(fld,{autoAlpha:0,duration:.15});
    gsap.fromTo(rec,{autoAlpha:0,x:20},{autoAlpha:1,x:0,duration:.25});gsap.fromTo(lk,{autoAlpha:0,y:20},{autoAlpha:1,y:0,duration:.3,ease:'back.out(2)'});hint.textContent=TL('‹ 滑動取消','‹ Slide to cancel')};
  const reset=()=>{mic.classList.remove('hrc-on','hrc-snd');mic.innerHTML=MIC;lk.classList.remove('hrc-lkd');gsap.to(mic,{scale:1,x:0,y:0,duration:.3,ease:'power2.out',overwrite:true});
    gsap.to(rec,{autoAlpha:0,duration:.2});gsap.to(lk,{autoAlpha:0,y:10,duration:.2});gsap.to(fld,{autoAlpha:1,duration:.25,delay:.1});gsap.to(hint,{x:0,opacity:1,duration:.2})};
  // 拖曳時只取一個方向：往左＝取消、往上＝鎖定
  const drag=(dx,dy)=>{if(st!=='rec')return;const u=s.clientWidth/100;if(Math.abs(dx)>Math.abs(dy)){dx=Math.min(0,dx);gsap.set(mic,{x:dx,y:0});gsap.set(hint,{x:dx*.6,opacity:1+dx/(14*u)});if(dx<-14*u)cancel()}
    else{dy=Math.min(0,dy);gsap.set(mic,{x:0,y:dy*.6});gsap.set(lk,{y:dy*.3});if(dy<-8*u)lock()}};
  const lock=()=>{st='lock';lk.classList.add('hrc-lkd');gsap.to(lk,{y:0,duration:.3,ease:'back.out(2)'});gsap.to(mic,{x:0,y:0,scale:1.25,duration:.3,ease:'back.out(2)',overwrite:true});
    mic.classList.add('hrc-snd');mic.innerHTML=SEND;hint.textContent=TL('錄音中，點送出','Recording · tap send');gsap.set(hint,{x:0,opacity:1})};
  const cancel=()=>{st='idle';const u=s.clientWidth/100,mr=mic.getBoundingClientRect(),br=bar.getBoundingClientRect();reset();
    const f=el('i','hrc-fly',MIC);f.style.left=mr.left-br.left+mr.width/2+'px';bar.append(f);
    gsap.timeline({onComplete:()=>f.remove()}).set(bin,{autoAlpha:1,scale:0}).to(bin,{scale:1,duration:.25,ease:'back.out(2)'})
      .to(bin.querySelector('.hrc-lid'),{rotation:-35,svgOrigin:'5 7',duration:.15},'<.1')
      .to(f,{left:bin.offsetLeft+bin.offsetWidth/2,duration:.5,ease:'power1.inOut'},'<').to(f,{y:-5*u,duration:.25,ease:'power2.out'},'<').to(f,{y:0,scale:.4,duration:.25,ease:'power2.in'},'>')
      .to(bin.querySelector('.hrc-lid'),{rotation:0,duration:.15}).to(bin,{scale:0,duration:.25,ease:'back.in(2)',delay:.15}).set(bin,{autoAlpha:0})};
  const send=()=>{const sec=Math.max(1,Math.round((now()-t0)/1000));st='idle';reset();const b=el('div','hrc-m hrc-me hrc-vb','<i class="hrc-pl">▶</i><span class="hrc-wv"></span><small></small>');
    b.querySelector('small').textContent='0:'+String(sec).padStart(2,'0');b.querySelector('.hrc-wv').innerHTML=[...Array(14)].map(()=>`<i style="height:${25+Math.random()*75}%"></i>`).join('');
    log.append(b);gsap.from(b,{y:20,scale:.85,autoAlpha:0,duration:.4,ease:'back.out(1.8)',transformOrigin:'100% 100%'});
    const all=log.children;if(all.length>3)gsap.to(all[0],{autoAlpha:0,height:0,marginBottom:0,padding:0,duration:.3,onComplete:function(){this.targets()[0].remove()}})};
  const stopDemo=()=>{demo&&demo.kill();demo=null};
  mic.addEventListener('pointerdown',e=>{act=now();stopDemo();if(st==='lock'){send();return}if(st!=='idle')return;mic.setPointerCapture(e.pointerId);p0={x:e.clientX,y:e.clientY};start()});
  mic.addEventListener('pointermove',e=>{if(p0&&st==='rec')drag(e.clientX-p0.x,e.clientY-p0.y)});
  const up=()=>{if(!p0)return;p0=null;act=now();if(st==='rec')send()};mic.addEventListener('pointerup',up);mic.addEventListener('pointercancel',up);
  card._kill.push(stopDemo);
  ticks.set(card,t=>{if(st!=='idle'){const sec=Math.floor((now()-t0)/1000);tm.textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');mic.style.setProperty('--lv',(.35+.65*Math.abs(Math.sin(t*6.3)*Math.sin(t*2.7))).toFixed(3))}
    if(demo||p0||st!=='idle'||now()-act<3500||t<nx)return;const m=mode++%3,o={dx:0,dy:0},u=s.clientWidth/100;nx=t+5.5;
    demo=gsap.timeline({onComplete:()=>{demo=null}}).call(start).to({},{duration:1.6});
    if(m===0)demo.call(send);
    else if(m===1)demo.to(o,{dx:-16*u,duration:.8,ease:'power1.in',onUpdate:()=>drag(o.dx,0)});
    else demo.to(o,{dy:-10*u,duration:.6,ease:'power1.in',onUpdate:()=>drag(0,o.dy)}).to({},{duration:1.4}).call(()=>{if(st==='lock')send()})})},
// 347 圖示抖動編輯模式：長按 App 圖示進入編輯，所有圖示開始抖動並出現刪除鈕；可以拖曳換位置（其他圖示自動讓位），點 − 刪除後面的補上；按完成結束
347(s,x,card){const ph=el('div','aph'),sc=el('div','aph-sc jgl-sc'),gr=el('div','jgl-g'),done=el('button','jgl-done');done.textContent=TL('完成','Done');
  const AP=[[TL('相機','Camera'),'◉'],[TL('天氣','Weather'),'☀'],[TL('音樂','Music'),'♪'],[TL('地圖','Maps'),'➤'],[TL('相簿','Photos'),'✿'],[TL('筆記','Notes'),'✎'],
    [TL('時鐘','Clock'),'◷'],[TL('郵件','Mail'),'✉'],[TL('日曆','Calendar'),'31'],[TL('計算機','Calculator'),'±'],[TL('設定','Settings'),'⚙'],[TL('商店','Store'),'◆']];
  const BG=['#2d2f36','#5aa9e6','#ff6b81','#7bd389','#f6c453','#ffe08a','#1f2026','#4c8dff','#ffffff','#3a3a3c','#8e8e93','#6c5ce7'];
  const I=AP.map(([n,g],i)=>{const e=el('div','jgl-ic','<div class="jgl-w"><span class="jgl-gl"></span><small></small></div><i class="jgl-x">−</i>');
    const gl=e.querySelector('.jgl-gl');gl.textContent=g+'︎';gl.style.background=BG[i];gl.style.color=i===8?'#e5484d':i===5?'#7a5a00':'#fff';e.querySelector('small').textContent=n;
    e.querySelector('.jgl-w').style.animationDelay=(-Math.random()*.3).toFixed(2)+'s';if(i%2)e.classList.add('jgl-rv');gr.append(e);return {e,i}});
  sc.append(done,gr);ph.append(sc);s.append(ph);
  let order=[...I],edit=false,hold=null,drag=null,act=-1e9,nx=performance.now()/1000+1.2,demo=null;const now=()=>performance.now();
  const slot=i=>({left:(i%4)*25+'%',top:Math.floor(i/4)*(100/3)+'%'});
  const place=(anim,skip)=>order.forEach((o,i)=>{if(o===skip)return;gsap.to(o.e,{...slot(i),duration:anim?.35:0,ease:'power3.out',overwrite:'auto'})});place(false);
  const enter=()=>{if(edit)return;edit=true;sc.classList.add('jgl-on');gsap.fromTo(done,{autoAlpha:0,y:-6},{autoAlpha:1,y:0,duration:.3})};
  const exit=()=>{if(!edit)return;edit=false;sc.classList.remove('jgl-on');gsap.to(done,{autoAlpha:0,duration:.2});
    // 刪掉的圖示在結束編輯後補回來，預覽才不會越刪越少
    const miss=I.filter(o=>!order.includes(o));miss.forEach((o,k)=>{order.push(o);gr.append(o.e);gsap.set(o.e,slot(order.length-1));gsap.fromTo(o.e,{scale:0,autoAlpha:0},{scale:1,autoAlpha:1,duration:.4,delay:.3+k*.08,ease:'back.out(2)'})})};
  const del=o=>{const k=order.indexOf(o);if(k<0)return;order.splice(k,1);gsap.to(o.e,{scale:0,autoAlpha:0,duration:.25,ease:'power2.in',onComplete:()=>o.e.remove()});place(true)};
  // 拖曳：圖示跟著指標，指標落在哪一格就把它插到那個位置，其他圖示讓位
  const grab=(o,px,py)=>{const g=gr.getBoundingClientRect(),r=o.e.getBoundingClientRect();drag={o,ox:px-r.left,oy:py-r.top,g};o.e.classList.add('jgl-lift');gsap.to(o.e,{scale:1.15,duration:.2,overwrite:'auto'})};
  const move=(px,py)=>{const {o,ox,oy,g}=drag,l=px-g.left-ox,t=py-g.top-oy;gsap.set(o.e,{left:l,top:t});
    const c=Math.max(0,Math.min(3,Math.floor((px-g.left)/(g.width/4)))),rr=Math.max(0,Math.min(2,Math.floor((py-g.top)/(g.height/3)))),k=Math.min(order.length-1,rr*4+c),cur=order.indexOf(o);
    if(k!==cur){order.splice(cur,1);order.splice(k,0,o);place(true,o)}};
  const drop=()=>{const o=drag.o;drag=null;o.e.classList.remove('jgl-lift');gsap.to(o.e,{...slot(order.indexOf(o)),scale:1,duration:.3,ease:'power3.out',overwrite:'auto'})};
  I.forEach(o=>{const e=o.e;e.querySelector('.jgl-x').addEventListener('pointerdown',ev=>{ev.stopPropagation();act=now();stop();del(o)});
    e.addEventListener('pointerdown',ev=>{act=now();stop();e.setPointerCapture(ev.pointerId);if(edit){grab(o,ev.clientX,ev.clientY);return}
      gsap.to(e,{scale:.92,duration:.4,overwrite:'auto'});hold=setTimeout(()=>{hold=null;gsap.to(e,{scale:1,duration:.3,ease:'back.out(3)'});enter()},500)});
    e.addEventListener('pointermove',ev=>{if(drag&&drag.o===o)move(ev.clientX,ev.clientY)});
    const up=()=>{if(hold){clearTimeout(hold);hold=null;gsap.to(e,{scale:1,duration:.25})}if(drag&&drag.o===o)drop()};e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up)});
  done.addEventListener('click',()=>{act=now();stop();exit()});sc.addEventListener('click',ev=>{if(ev.target===sc||ev.target===gr){act=now();exit()}});
  const stop=()=>{if(demo){demo.kill();demo=null;if(drag)drop()}};card._kill.push(()=>{clearTimeout(hold);demo&&demo.kill()});
  // 閒置示範：長按 → 抖動 → 把第 2 個拖到第 7 格 → 刪掉一個 → 完成
  ticks.set(card,t=>{if(demo||drag||hold||now()-act<3500||t<nx)return;nx=t+8.5;
    const a=order[0],b=order[1],p={x:0,y:0};let g;
    demo=gsap.timeline({onComplete:()=>{demo=null}}).to(a.e,{scale:.92,duration:.45}).call(()=>{gsap.to(a.e,{scale:1,duration:.3,ease:'back.out(3)'});enter()}).to({},{duration:.8})
      .call(()=>{g=gr.getBoundingClientRect();const r=b.e.getBoundingClientRect();p.x=r.left+r.width/2;p.y=r.top+r.height*.35;grab(b,p.x,p.y)})
      .to(p,{x:()=>g.left+g.width*.625,y:()=>g.top+g.height*.5,duration:1.1,ease:'power1.inOut',onUpdate:()=>drag&&move(p.x,p.y)}).call(()=>drag&&drop()).to({},{duration:.7})
      .call(()=>del(order[order.length-2])).to({},{duration:1.2}).call(exit)})},
// 跑跑羊頂字：兩格跑步圖輪流換，遠山與草地用不同速度往左捲（視差），預覽文字一個個從右邊飄來，小羊算好時間起跳、在最高點把字頂飛並冒星星；點舞台也能讓牠跳
348(s,x,card){const w=el('div','rsh'),far=el('div','rsh-far'),gd=el('div','rsh-gd'),lay=el('div','rsh-cl'),sh=el('i','rsh-sh'),
  sp=el('div','rsh-sp','<img src="'+BASEP+'/img/sheep-run1.webp" alt="" draggable="false"><img src="'+BASEP+'/img/sheep-run2.webp" alt="" draggable="false">'),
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
      if(o.X<-12){o.e.remove();live.splice(i,1)}}})},
});

// ---------- 106–118 共用 ----------
// 不依賴 GSAP 的示範游標：沒人操作時沿 8 字形移動，滑鼠移進來就跟著真實游標
function vpointer(l,card,onMove,path){let hover=false;l.addEventListener('pointermove',e=>{const r=l.getBoundingClientRect();hover=true;onMove(e.clientX-r.left,e.clientY-r.top)});l.addEventListener('pointerleave',()=>hover=false);
  ticks.set(card,t=>{if(hover)return;const W=l.offsetWidth,H=l.offsetHeight;if(W)onMove(...(path?path(t,W,H):[W*(.5+.36*Math.sin(t*.9)),H*(.5+.3*Math.sin(t*1.8))]))})}
// 示意風景圖（天空漸層、太陽／月亮、兩層山）
function scene(a,b,m1,m2,sun){const id='sg'+Math.random().toString(36).slice(2);return `<svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="160" height="120" fill="url(#${id})"/><circle cx="108" cy="42" r="15" fill="${sun}"/><path d="M-30,92 L28,48 L60,72 L96,36 L140,80 L190,56 L190,140 L-30,140Z" fill="${m1}"/><path d="M-30,110 L18,82 L54,102 L92,78 L132,104 L190,84 L190,140 L-30,140Z" fill="${m2}"/></svg>`}
// 示範用箭頭游標
const ARROW='<svg viewBox="0 0 24 24"><path d="M3 2l17 9-7.5 2L9 20z" fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/></svg>';
// ---------- 133 上傳 SVG ----------
// 只保留可描繪的形狀與必要屬性（不保留 script、事件、外部連結、樣式），全部改成描邊
const PLANT='<svg viewBox="0 0 100 100"><path d="M30,62 L70,62"/><path d="M34,62 L38,90 L62,90 L66,62"/><path d="M50,62 C50,48 48,38 50,22"/><path d="M50,46 C40,44 32,36 30,28 C40,28 48,34 50,46"/><path d="M50,38 C58,34 66,26 70,18 C60,18 52,26 50,38"/><path d="M50,28 C46,22 44,16 46,8 C52,14 52,22 50,28"/></svg>';
function cleanSVG(txt){let doc;try{doc=new DOMParser().parseFromString(txt,'image/svg+xml')}catch(e){return null}const src=doc.documentElement;if(!src||src.localName!=='svg'||doc.querySelector('parsererror'))return null;
  const NS='http://www.w3.org/2000/svg',out=document.createElementNS(NS,'svg');let vb=src.getAttribute('viewBox');
  if(!vb||!/^[\d.\s,eE+-]+$/.test(vb)){const w=parseFloat(src.getAttribute('width'))||100,h=parseFloat(src.getAttribute('height'))||100;vb=`0 0 ${w} ${h}`}out.setAttribute('viewBox',vb);
  const SH={path:['d'],line:['x1','y1','x2','y2'],polyline:['points'],polygon:['points'],circle:['cx','cy','r'],ellipse:['cx','cy','rx','ry'],rect:['x','y','width','height','rx','ry']};
  const walk=(node,parent)=>{for(const c of node.children){const n=c.localName;if(n==='g'){const g=document.createElementNS(NS,'g');const tf=c.getAttribute('transform');if(tf&&/^[\w\s(),.+-]+$/.test(tf))g.setAttribute('transform',tf);parent.append(g);walk(c,g)}
    else if(SH[n]){const e=document.createElementNS(NS,n);for(const a of [...SH[n],'transform']){const v=c.getAttribute(a);if(v!=null&&/^[\w\s(),.#%+-]*$/.test(v))e.setAttribute(a,v)}parent.append(e)}}};
  walk(src,out);if(!out.querySelector(Object.keys(SH).join(',')))return null;
  const p=vb.split(/[\s,]+/).map(Number);out.style.strokeWidth=Math.max(p[2]||100,p[3]||100)/110;return out}
// ---------- 141–151 App 用 ----------
function phone(s){const p=el('div','phone');s.append(p);return p}
function mrow(i){const r=el('div','mrow');r.innerHTML='<i></i><span><em></em><em class="s"></em></span>';r.querySelector('i').style.background=GC[i%5];return r}
// ---------- 162–171 hover ----------
// 沒人操作時輪流替元素加上 .hv 模擬 hover（含一次「都沒有」）；滑鼠移進容器就交給真正的 :hover
function autoHover(box,els,card,ms=1300){let k=0,real=false;box.addEventListener('pointerenter',()=>{real=true;els.forEach(e=>e.classList.remove('hv'))});box.addEventListener('pointerleave',()=>real=false);
  card._timers.push(setInterval(()=>{if(real)return;els.forEach((e,i)=>e.classList.toggle('hv',i===k%(els.length+1)));k++},ms))}
// ---------- 172–181 Canvas ----------
// 建立滿版 canvas：處理高解析度、尺寸變化、游標狀態，卡片不在畫面內時暫停運算
function cfx(s,card,setup){const cv=el('canvas','pnet cvx');s.append(cv);const ctx=cv.getContext('2d');const m={x:-1e4,y:-1e4,px:-1e4,py:-1e4,in:false,down:false,click:null};let vis=true;
  const pos=e=>{const r=cv.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top};
  cv.addEventListener('pointermove',e=>{pos(e);m.in=true});cv.addEventListener('pointerleave',()=>{m.in=false;m.down=false});
  cv.addEventListener('pointerdown',e=>{pos(e);m.in=true;m.down=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}m.click&&m.click(m.x,m.y)});cv.addEventListener('pointerup',()=>m.down=false);
  const io=new IntersectionObserver(([en])=>vis=en.isIntersecting);io.observe(cv);card._kill.push(()=>io.disconnect());
  let W=0,H=0,st=null,last=0;ticks.set(card,t=>{if(!vis){last=0;return}const dpr=Math.min(2,devicePixelRatio||1),w=s.offsetWidth,h=s.offsetHeight;if(!w)return;
    if(w!==W||h!==H){W=w;H=h;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);st=setup.init(ctx,W,H,m,cv)}
    const dt=last?Math.min(.05,t-last):.016;last=t;setup.frame(ctx,W,H,t,dt,m,st);m.px=m.x;m.py=m.y});return cv}
const accRGB=s=>{const h=(getComputedStyle(s).getPropertyValue('--a').trim()||'#3dd9b8').replace('#','');return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16))};
const BGD='21,22,26';
// 示範用游標：沒有真實游標時沿 8 字形移動
const demoPt=(t,W,H,m)=>m.in?[m.x,m.y]:[W*(.5+.36*Math.sin(t*.8)),H*(.5+.3*Math.sin(t*1.6))];
// ---------- 202–211 版面 ----------
// 示意用的網頁外框（上方有 Logo 與選單點），回傳內容區
function lyPage(s,menu){const f=el('div','ly-frame');f.innerHTML='<div class="ly-bar"><i class="ly-logo"></i>'+(menu?'':'<span><i></i><i></i><i></i></span>')+'</div>';s.append(f);return f}
// ---------- 231–240 按鈕 ----------
// 建立按鈕（文字包在 span 裡），字級依字數調整
function bxBtn(cls,x){const b=el('button',cls);b.innerHTML='<span></span>';b.querySelector('span').textContent=x;b.setAttribute('aria-label',x);b.style.fontSize=Math.min(5,40/chars(x).length)+'cqw';return b}
// 示範：定時觸發 fn，使用者自己按過後 5 秒內不自動播放
function bxDemo(b,card,fn,ms){let real=0;b.addEventListener('pointerdown',()=>real=Date.now());card._timers.push(setInterval(()=>{if(Date.now()-real>5000)fn()},ms))}
// ---------- 260–269 圖片・媒體 ----------
// 示意圖片：四組風景配色輪流使用，回傳 <div class="md-im"> 的 HTML
const MD_P=[['#9fd3ff','#ffe1b0','#4f7a6a','#264a3f','#fff6d8'],['#ffd9c2','#c9b6ff','#7b6ca8','#3f3566','#fff6e6'],['#1b1f4a','#4a2a6b','#2c2a55','#14122e','#f4f1d0'],['#ffe9a8','#ff9f7a','#c4573f','#6b2a2a','#fffbe8']];
const mdImg=(i,cls='')=>`<div class="md-im ${cls}">${scene(...MD_P[i%MD_P.length])}</div>`;
