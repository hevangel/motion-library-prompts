# 180 · Scratch Reveal — 刮刮樂揭示

Scratch off the top layer with the cursor or a finger to reveal what's underneath

- Component: Card & group (`card`)
- Timing: Drag & gesture
- Tech: Canvas
- Uses: UI interaction, Emphasis, App UI
- Style / keywords: 刮刮樂 刮開 揭曉 抽獎 優惠券 遊戲化 Scratch Card Reveal Lottery Coupon Gamification Canvas 粒子 particles requestAnimationFrame 互動背景
- Tag: Canvas erase
- Example text: "FREE SHIPPING" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Scratch Reveal" motion effect: A card covered in a top layer with a metallic gradient texture and the words “Scratch to reveal”; wherever the user drags with the mouse held down or a finger gets scratched off (a thick round brush), revealing the prize or coupon underneath; once more than about half is scratched, the rest of the layer fades out for a full reveal. Good for prize draws, coupons and campaign pages. (Canvas 2D: draw the top layer on a canvas and erase along the drag path with globalCompositeOperation = "destination-out"; periodically sample the transparent ratio with getImageData to decide when to reveal; set touch-action:none on mobile)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx180">`, preview text "FREE SHIPPING". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Scratch Reveal".

### JavaScript — `FX[180]` from `site/fx.js`

```js
180(s,x,card){const pr=el('div','scp');pr.innerHTML=TL('<small>恭喜你</small><b></b>','<small>You won</small><b></b>');pr.querySelector('b').textContent=x;s.append(pr);let real=0;
  const cv=cfx(s,card,{init:(c,W,H)=>{cover(c,W,H);return{lx:null,ly:null,cnt:0}},
    frame:(c,W,H,t,dt,m,o)=>{let px,py,on=false;if(m.down){px=m.x;py=m.y;on=true;real=Date.now()}else if(Date.now()-real>4000){const p=(t%7)/7;if(p<.7){const q=p/.7;px=W*(.12+.76*((q*5)%1));py=H*(.2+.6*q);on=true;if((q*5)%1<.04)o.lx=null}
        else if(p<.72){cv.style.opacity=0}else if(p>.95&&cv.style.opacity==='0'){cover(c,W,H);cv.style.opacity=1;o.lx=null}}
      if(on){c.globalCompositeOperation='destination-out';c.lineCap='round';c.lineWidth=W*.08;c.beginPath();c.moveTo(o.lx??px,o.ly??py);c.lineTo(px,py);c.stroke();c.globalCompositeOperation='source-over';o.lx=px;o.ly=py}else{o.lx=null;o.ly=null}
      if(m.down&&++o.cnt%20===0){const d=c.getImageData(0,0,c.canvas.width,c.canvas.height).data;let a=0,n=0;for(let i=3;i<d.length;i+=400){n++;if(d[i]>0)a++}if(a/n<.45){cv.style.opacity=0;setTimeout(()=>{cover(c,W,H);cv.style.opacity=1},2200)}}}});
  cv.classList.add('scr2');
  function cover(c,W,H){c.globalCompositeOperation='source-over';const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#b9bcc6');g.addColorStop(.5,'#e6e8ee');g.addColorStop(1,'#9fa3ad');c.fillStyle=g;c.fillRect(0,0,W,H);
    c.fillStyle='rgba(0,0,0,.35)';c.font=`800 ${W*.045}px "Noto Sans TC",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(TL('刮開看看 ✦','Scratch here ✦'),W/2,H/2)}}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx180` rules from `site/fx.css`

_No dedicated `.fx180` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #180
