# 175 · Matrix Rain — 數字雨

Columns of characters fall like rain with trailing afterglow

- Component: Background (`bg`)
- Timing: Idle loop
- Tech: Canvas
- Uses: Background decor
- Style / keywords: 數字雨 駭客 程式碼 字元 矩陣 科技 Matrix Code Rain Hacker Digital Canvas 粒子 particles requestAnimationFrame 互動背景
- Tag: Canvas text
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Matrix Rain" motion effect: The whole area fills with columns of falling characters (katakana, numbers, Latin letters), each column at the same speed but a different starting point; the leading character is brightest and the ones behind it darken into a trail; on reaching the bottom, a column restarts from the top at random. A tech / hacker feel. (Canvas 2D: number of columns = width ÷ font size, each column tracks its current y; about every 55ms cover the whole canvas with a semi-transparent fill, then draw a random character at each column's position and move y down one row, resetting randomly once off-screen)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx175">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Matrix Rain".

### JavaScript — `FX[175]` from `site/fx.js`

```js
175(s,x,card){const CH=TL('零壹貳參肆伍陸柒捌玖甲乙丙丁戊己庚辛壬癸0123456789ABCDEF','ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789ABCDEF');cfx(s,card,{init:(c,W,H)=>{c.fillStyle=`rgb(${BGD})`;c.fillRect(0,0,W,H);const fs=W/38;return{fs,D:[...Array(Math.ceil(W/fs))].map(()=>rnd(-H/fs,0)),acc:0,c:accRGB(s)}},
  frame:(c,W,H,t,dt,m,o)=>{o.acc+=dt;if(o.acc<.055)return;o.acc=0;c.fillStyle=`rgba(${BGD},.12)`;c.fillRect(0,0,W,H);c.font=`700 ${o.fs}px ui-monospace,monospace`;c.textAlign='center';
    o.D.forEach((y,i)=>{const ch=CH[Math.floor(Math.random()*CH.length)],px=i*o.fs+o.fs/2,py=y*o.fs;c.fillStyle=`rgba(${o.c},.85)`;c.fillText(ch,px,py-o.fs);c.fillStyle='#fff';c.fillText(CH[Math.floor(Math.random()*CH.length)],px,py);
      o.D[i]=py>H&&Math.random()>.96?0:y+1})}})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx175` rules from `site/fx.css`

_No dedicated `.fx175` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #175
