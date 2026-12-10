# 133 · Draw Your SVG — 上傳 SVG 描繪

Upload your own line SVG and watch it drawn stroke by stroke

- Component: Shape & SVG (`shape`)
- Timing: Enter
- Tech: GSAP
- Uses: Logo & brand, Emphasis
- Style / keywords: SVG 上傳 自訂 線條 描邊 手繪 筆畫 Logo 插畫 Line Drawing Stroke Draw Upload Custom
- Tag: DrawSVG · Upload
- Example text: "" (stage background: cream — fixed text)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Draw Your SVG" motion effect: Turn the line SVG I provide (pasted after this description) into a “drawn by pen” entrance: each path is traced stroke after stroke in its original drawing order, with each stroke's duration based on its length (longer lines take longer, short ones are quicker) and slight overlaps between strokes; about 3 s in total, ease-in-out. When finished it can hold and fade out to replay, or play just once. All shapes become stroke-only with no fill, with round line caps and joins. (GSAP: DrawSVGPlugin, fromTo drawSVG "0%"→"100%" on each path / line / polyline / circle in turn, durations proportional to getTotalLength(); pure CSS can also do it with stroke-dasharray + stroke-dashoffset)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx133">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Draw Your SVG".

### JavaScript — `FX[133]` from `site/fx.js`

```js
133(s,x,card){const w=el('div','abs gl cdraw');const box=el('div','cdbox');const ui=el('div','cdui');ui.innerHTML=TL('<label class="cdbtn">上傳 SVG<input type="file" accept=".svg,image/svg+xml" hidden></label><button class="cdbtn" type="button">重播</button><span class="cdmsg"></span>','<label class="cdbtn">Upload SVG<input type="file" accept=".svg,image/svg+xml" hidden></label><button class="cdbtn" type="button">Replay</button><span class="cdmsg"></span>');w.append(box,ui);s.append(w);
  const msg=ui.querySelector('.cdmsg');let tl;card._kill.push(()=>tl&&tl.kill());
  const play=()=>{tl&&tl.kill();gsap.set(box,{opacity:1});const ps=[...box.querySelectorAll('path,line,polyline,polygon,circle,ellipse,rect')];const L=ps.map(p=>{try{return p.getTotalLength()||1}catch(e){return 1}}),sum=L.reduce((a,b)=>a+b,0);
    tl=gsap.timeline({repeat:-1,repeatDelay:.6});tl.set(box,{opacity:1},0);let t=0;ps.forEach((p,i)=>{const d=Math.max(.2,L[i]/sum*3.2);tl.fromTo(p,{drawSVG:'0%'},{drawSVG:'100%',duration:d,ease:'power1.inOut'},t);t+=d*.85});tl.to(box,{opacity:0,duration:.5},'+=1.4')};
  const load=(txt,quiet)=>{const sv=cleanSVG(txt);if(!sv){msg.textContent=TL('找不到可描繪的線條','No drawable lines found');return false}box.innerHTML='';box.append(sv);if(!quiet)msg.textContent='';play();return true};
  ui.querySelector('input').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{if(load(t))card._svgTxt=t});e.target.value=''});
  ui.querySelector('button').onclick=play;
  w.addEventListener('dragover',e=>{e.preventDefault();w.classList.add('drag')});w.addEventListener('dragleave',()=>w.classList.remove('drag'));
  w.addEventListener('drop',e=>{e.preventDefault();w.classList.remove('drag');const f=e.dataTransfer.files[0];if(f)f.text().then(t=>{if(load(t))card._svgTxt=t})});
  load(card._svgTxt||PLANT,true)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx133` rules from `site/fx.css`

_No dedicated `.fx133` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #133
