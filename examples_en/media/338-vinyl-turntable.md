# 338 · Vinyl Turntable — 黑膠唱盤

Press play and the record spins up as the tonearm swings on and moves inward; pause and it spins down as the arm returns

- Component: Image & media (`media`)
- Timing: Switch, Idle loop
- Tech: GSAP
- Uses: UI interaction, App UI
- Style / keywords: 黑膠 唱片 唱盤 唱臂 音樂播放器 復古 擬物 旋轉 播放 暫停 Vinyl Record Turntable Tonearm Music Player Retro Skeuomorphic Spin Play Pause
- Tag: Music · Playback
- Example text: "Side A" (stage background: dark)
- Added: 2026-11-23

**AI prompt (site copy format):**

```text
"Vinyl Turntable" motion effect: A retro turntable seen from above: on a wood-grain body, the platter and vinyl record on the left (fine concentric grooves, a round center label with the track title and 33⅓ RPM), a metal tonearm at the top right (counterweight at the back, pivot, headshell at the front), and on the right a small NOW PLAYING label, play time, four bouncing equalizer bars and a progress bar, with a round play button at the bottom right. Press play (or tap the record): the record speeds up from 0 to about 1.8 s per turn, the tonearm swings from its rest onto the outer edge of the record and then slowly moves inward with playback progress, the time and progress bar advance, the equalizer starts bouncing, and the play button becomes a pause icon. Press pause: the record slowly spins down and stops, the tonearm swings back to its rest and the equalizer freezes. The glare on the record stays fixed, so you can see the grooves moving as it turns. When idle it plays for a few seconds, pauses briefly and continues. (GSAP: the record is a rotation +=360 repeat −1 tween whose timeScale is tweened 0 ↔ 1 to speed up and slow down; the tonearm rotates around its pivot and, while playing, moves between two angles according to progress)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx338">`, preview text "Side A". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Vinyl Turntable".

### JavaScript — `FX[338]` from `site/fx.js`

```js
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
    if(performance.now()-act>4000&&t>next){next=t+(playing?3:7);playing?pause():play()}})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx338` rules from `site/fx.css`

```css
.fx338 .vn{position:relative;width:50cqw;height:34cqw;margin-top:3cqw;border-radius:2.2cqw;
  background:repeating-linear-gradient(95deg,rgba(255,255,255,.025) 0 .3cqw,transparent .3cqw 1.6cqw),linear-gradient(160deg,#5a3f2c,#2e2018);
  box-shadow:0 2.4cqw 5cqw rgba(0,0,0,.5),inset 0 .15cqw 0 rgba(255,255,255,.12),inset 0 -.4cqw .8cqw rgba(0,0,0,.4)}
.fx338 .vn-pl{position:absolute;left:3.5cqw;top:3.5cqw;width:27cqw;height:27cqw;border-radius:50%;background:radial-gradient(circle,#2a2a2e 0 60%,#3c3c42 61% 63%,#1c1c20 64%);box-shadow:inset 0 0 0 .3cqw #111,0 .6cqw 1.4cqw rgba(0,0,0,.6)}
.fx338 .vn-rec{position:absolute;inset:1.5cqw;border-radius:50%;cursor:pointer;background:repeating-radial-gradient(circle,#111 0 .18cqw,#1c1c1f .18cqw .36cqw);box-shadow:0 0 0 .15cqw #000,inset 0 0 0 1.2cqw #0c0c0e}
.fx338 .vn-lab{position:absolute;left:50%;top:50%;width:8.4cqw;height:8.4cqw;margin:-4.2cqw;border-radius:50%;background:radial-gradient(circle,#111 0 .45cqw,var(--a) .5cqw);
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.2cqw;color:#111;text-align:center;line-height:1}
.fx338 .vn-lab b{font-size:1.05cqw;font-weight:800;max-width:7cqw;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.fx338 .vn-lab small{font-size:.7cqw;letter-spacing:.08em;opacity:.7}
.fx338 .vn-sh{position:absolute;inset:3cqw;border-radius:50%;pointer-events:none;background:conic-gradient(from 20deg,transparent 0 8%,rgba(255,255,255,.13) 13%,transparent 19% 50%,rgba(255,255,255,.09) 63%,transparent 69%);
  -webkit-mask:radial-gradient(circle,transparent 4.3cqw,#000 4.4cqw);mask:radial-gradient(circle,transparent 4.3cqw,#000 4.4cqw)}
.fx338 .vn-pv{position:absolute;left:35.6cqw;top:3.1cqw;width:4.8cqw;height:4.8cqw;border-radius:50%;z-index:3;background:radial-gradient(circle at 40% 35%,#d9d9de,#8d8e95 55%,#55565c);box-shadow:0 .5cqw 1cqw rgba(0,0,0,.5)}
.fx338 .vn-arm{position:absolute;left:38cqw;top:5.5cqw;width:0;height:0;z-index:4}
.fx338 .vn-rod{position:absolute;left:-.4cqw;top:0;width:.8cqw;height:21cqw;border-radius:99px;background:linear-gradient(90deg,#9a9ba2,#f1f1f4 45%,#8a8b92);box-shadow:.3cqw .3cqw .6cqw rgba(0,0,0,.45)}
.fx338 .vn-hd{position:absolute;left:-1.3cqw;top:20cqw;width:2.6cqw;height:3.6cqw;border-radius:.4cqw;background:linear-gradient(#2b2b30,#141417);transform:rotate(18deg);box-shadow:.3cqw .3cqw .6cqw rgba(0,0,0,.5)}
.fx338 .vn-cw{position:absolute;left:-1.5cqw;top:-5.2cqw;width:3cqw;height:3.6cqw;border-radius:.6cqw;background:linear-gradient(90deg,#55565c,#b9bac0 50%,#55565c)}
.fx338 .vn-in{position:absolute;left:41.3cqw;top:10cqw;width:7cqw;display:flex;flex-direction:column;gap:.8cqw;color:#f1e9df;line-height:1}
.fx338 .vn-in small{font-size:.75cqw;letter-spacing:.12em;opacity:.6;white-space:nowrap}
.fx338 .vn-t{font-size:1.9cqw;font-weight:700;font-variant-numeric:tabular-nums}
.fx338 .vn-eq{display:flex;gap:.35cqw;align-items:flex-end;height:2.4cqw}
.fx338 .vn-eq i{width:.7cqw;height:20%;border-radius:.2cqw;background:var(--a);animation:fx338eq .8s ease-in-out infinite alternate;animation-play-state:paused}
.fx338 .vn-eq i:nth-child(2){animation-duration:.6s;animation-delay:-.3s}
.fx338 .vn-eq i:nth-child(3){animation-duration:.95s;animation-delay:-.5s}
.fx338 .vn-eq i:nth-child(4){animation-duration:.7s;animation-delay:-.15s}
.fx338 .vn.on .vn-eq i{animation-play-state:running}
.fx338 .vn-bar{height:.4cqw;border-radius:99px;background:rgba(255,255,255,.15);overflow:hidden}
.fx338 .vn-bar i{display:block;height:100%;width:0;background:var(--a)}
.fx338 .vn-btn{position:absolute;left:42.5cqw;top:25cqw;width:5.6cqw;height:5.6cqw;padding:0;border:0;border-radius:50%;cursor:pointer;display:grid;place-items:center;
  background:radial-gradient(circle at 40% 35%,#fdf6ec,#d8cfc2);box-shadow:0 .5cqw 1cqw rgba(0,0,0,.45),inset 0 -.25cqw .4cqw rgba(0,0,0,.2);transition:transform .2s}
.fx338 .vn-btn:active{transform:scale(.92)}
.fx338 .vn-ico{width:1.8cqw;height:2cqw;margin-left:.3cqw;background:#2a211b;clip-path:polygon(0 0,100% 50%,0 100%)}
.fx338 .vn.on .vn-ico{width:1.7cqw;margin-left:0;clip-path:none;background:linear-gradient(90deg,#2a211b 0 35%,transparent 35% 65%,#2a211b 65%)}
@keyframes fx338eq{to{height:100%}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #338
