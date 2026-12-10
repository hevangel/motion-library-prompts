# 250 · File Drop Upload — 拖放上傳

Dragging a file in lights up the border; on drop a file row appears and the progress bar ends with a check

- Component: Form & control (`control`)
- Timing: Drag & gesture, Switch
- Tech: GSAP
- Uses: UI interaction, App UI
- Style / keywords: 上傳 檔案 拖放 拖曳 進度條 Drag Drop File Upload Dropzone Progress 表單 控制項
- Tag: GSAP timeline
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"File Drop Upload" motion effect: A drag-and-drop upload area: an upload icon and “Drag files here” in the middle of a dashed frame; when a file is dragged over, the border turns solid, the background lights up faintly and the icon floats up; on drop the area gives a small bounce, a file row (file name + progress bar) pops up from below, the progress bar fills in about 1.3 s, a check icon pops in on the right, and after a second the file row slides up and fades. Clicking the area also opens a file picker. (JS: add a class on dragenter/dragover and read the file name on drop; a GSAP timeline chains the bounce, the file row entrance, the progress bar scaleX 0→1 and the check with back.out)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx250">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "File Drop Upload".

### JavaScript — `FX[250]` from `site/fx.js`

```js
250(s,x,card){const w=el('div','fm-up');w.innerHTML=TL('<input type="file" aria-label="選擇檔案"><svg class="fm-ui" viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg><b>拖曳檔案到這裡</b><div class="fm-file"><span></span><div class="fm-pg"><i></i></div><svg class="fm-ok" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg></div>','<input type="file" aria-label="Choose file"><svg class="fm-ui" viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg><b>Drag files here</b><div class="fm-file"><span></span><div class="fm-pg"><i></i></div><svg class="fm-ok" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg></div>');s.append(w);
  const file=w.querySelector('.fm-file'),nm=file.querySelector('span'),bar=file.querySelector('.fm-pg i'),ok=file.querySelector('.fm-ok');let busy=false,real=0,tl;
  const run=(name,force)=>{if(busy&&!force)return;if(tl)tl.kill();gsap.set(ok,{scale:0});busy=true;nm.textContent=name;tl=gsap.timeline({onComplete:()=>busy=false});
    tl.to(w,{scale:1.03,duration:.2}).to(w,{scale:1,duration:.3,ease:'back.out(3)'}).fromTo(file,{y:'60%',opacity:0},{y:0,opacity:1,duration:.4,ease:'back.out(1.6)'},'<').fromTo(bar,{scaleX:0},{scaleX:1,duration:1.3,ease:'power1.inOut'}).fromTo(ok,{scale:0},{scale:1,duration:.4,ease:'back.out(3)'}).to(file,{opacity:0,y:'-40%',duration:.3,delay:1}).set(ok,{scale:0})};
  const inp=w.querySelector('input');inp.onchange=()=>{real=Date.now();if(inp.files[0])run(inp.files[0].name,1);inp.value=''};
  ['dragenter','dragover'].forEach(e=>w.addEventListener(e,ev=>{ev.preventDefault();w.classList.add('over')}));['dragleave','drop'].forEach(e=>w.addEventListener(e,()=>w.classList.remove('over')));w.addEventListener('drop',ev=>{ev.preventDefault();real=Date.now();const f=ev.dataTransfer.files[0];if(f)run(f.name,1)});
  let k=0;card._timers.push(setInterval(()=>{if(Date.now()-real<6000||busy)return;w.classList.add('over');setTimeout(()=>{w.classList.remove('over');run(['design.fig','motion.mp4','cover.png'][k++%3])},500)},3800))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx250` rules from `site/fx.css`

_No dedicated `.fx250` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #250
