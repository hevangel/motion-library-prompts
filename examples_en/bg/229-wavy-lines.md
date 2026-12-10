# 229 · Wavy Lines — 起伏線條

A sheet of fine lines undulates like fabric and lifts where the cursor passes

- Component: Background (`bg`)
- Timing: Idle loop, Hover & click
- Tech: Canvas
- Uses: Headline & hero, Background decor
- Style / keywords: 線條 波浪 起伏 布料 地形 等高線 Wavy Lines Wave Field Terrain Canvas 互動背景 requestAnimationFrame 背景 氛圍
- Tag: Canvas 2D
- Example text: "Flow" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Wavy Lines" motion effect: The whole background is about 26 thin horizontal lines, each undulating from two sine waves of different frequencies added together and slowly flowing over time, with neighboring lines slightly out of phase, so the sheet looks like flowing fabric or contour lines; every few lines a thicker, brighter line adds accent. Where the cursor passes, nearby lines bulge smoothly upward and settle back after it leaves. (Canvas 2D: 80 points per line, y = base + sin(x×f1 + t + j×phase) × A1 + sin(x×f2 − t + j×phase) × A2, minus a Gaussian centered on the cursor × height)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx229">`, preview text "Flow". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Wavy Lines".

### JavaScript — `FX[229]` from `site/fx.js`

```js
229(s,x,card){cfx(s,card,{init:()=>({c:accRGB(s)}),
  frame:(c,W,H,t,dt,m,o)=>{c.fillStyle=`rgb(${BGD})`;c.fillRect(0,0,W,H);const N=26,[mx,my]=demoPt(t,W,H,m),R=W*.16;
    for(let j=0;j<N;j++){const by=H*(.08+j/N*.9),k=j/N;c.strokeStyle=j%6===3?`rgba(${o.c},.9)`:`rgba(255,255,255,${.12+k*.3})`;c.lineWidth=j%6===3?1.6:1;c.beginPath();
      for(let i=0;i<=80;i++){const X=i/80*W;let y=by+Math.sin(X*.011+t*.7+j*.35)*H*.025+Math.sin(X*.004-t*.4+j*.2)*H*.04;const d=X-mx,dy=by-my,g=Math.exp(-(d*d+dy*dy)/(2*R*R));y-=g*H*.09;i?c.lineTo(X,y):c.moveTo(X,y)}c.stroke()}}});
  const tx=T(x,Math.min(11,52/chars(x).length));tx.classList.add('cvt');s.append(tx)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx229` rules from `site/fx.css`

_No dedicated `.fx229` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #229
