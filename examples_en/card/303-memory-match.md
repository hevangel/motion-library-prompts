# 303 · Memory Match — 翻牌配對遊戲

Flip two cards; matches stay up with a pop, mismatches flip back

- Component: Card & group (`card`)
- Timing: Switch
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 翻牌 配對 記憶 遊戲 小遊戲 互動 Memory Match Card Game Flip Pairs 卡片 群組
- Tag: JS + CSS
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Memory Match" motion effect: A 4 × 2 memory card game: all cards start face down, and tapping one flips it in 3D to show its picture; after two are flipped, if they match they stay face up, turn the accent color and pop; if not, after about 0.8 s both flip back down; text below shows match progress, and once all are matched a celebration message appears and the deck reshuffles. (CSS: cards transform-style:preserve-3d, both faces backface-visibility:hidden, rotateY(180deg) when .on; JS manages flipped cards and matching)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx303">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Memory Match".

### JavaScript — `FX[303]` from `site/fx.js`

```js
303(s,x,card){const E=['🌙','⭐','🍀','🌸'];const deck=[...E,...E].sort(()=>Math.random()-.5);const g=el('div','cg-mm');const cs=deck.map(e=>{const c=el('button','cg-mc');c.innerHTML='<i class="f">?</i><i class="b">'+e+'</i>';c.dataset.e=e;g.append(c);return c});const st=el('div','cg-ms');st.textContent=TL('翻兩張找出一樣的','Flip two to find a match');s.append(g,st);let open=[],lock=false,real=0,done=0;
  const flip=c=>{if(lock||c.classList.contains('on'))return;c.classList.add('on');open.push(c);if(open.length<2)return;lock=true;const [a,b]=open;open=[];
    if(a.dataset.e===b.dataset.e){done++;setTimeout(()=>{[a,b].forEach(z=>{z.classList.add('ok')});lock=false;st.textContent=done===4?TL('全部配對成功！🎉','All matched! 🎉'):TL('配對成功 ','Matched ')+done+' / 4';if(done===4)setTimeout(reset,1600)},400)}
    else setTimeout(()=>{a.classList.remove('on');b.classList.remove('on');lock=false},800)};
  const reset=()=>{done=0;st.textContent=TL('翻兩張找出一樣的','Flip two to find a match');cs.forEach(c=>c.classList.remove('on','ok'));setTimeout(()=>{const d=[...E,...E].sort(()=>Math.random()-.5);cs.forEach((c,i)=>{c.dataset.e=d[i];c.querySelector('.b').textContent=d[i]})},500)};
  cs.forEach(c=>c.onclick=()=>{real=Date.now();flip(c)});
  card._timers.push(setInterval(()=>{if(Date.now()-real<6000||lock)return;const cl=cs.filter(c=>!c.classList.contains('on'));if(!cl.length)return;if(open.length===1){const m=cl.find(c=>c.dataset.e===open[0].dataset.e);flip(Math.random()<.6&&m?m:cl[Math.floor(Math.random()*cl.length)])}else flip(cl[Math.floor(Math.random()*cl.length)])},700))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx303` rules from `site/fx.css`

_No dedicated `.fx303` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #303
