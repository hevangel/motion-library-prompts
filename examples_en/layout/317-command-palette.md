# 317 · Command Palette — 指令面板

⌘K opens a search panel that filters commands as you type; the selected one lights up and Enter runs it

- Component: Layout & page (`layout`)
- Timing: Switch
- Tech: GSAP
- Uses: UI interaction, App UI
- Style / keywords: 指令面板 快捷鍵 搜尋 Cmd K Command Palette Spotlight Quick Search 版面 頁面
- Tag: GSAP timeline
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-21

**AI prompt (site copy format):**

```text
"Command Palette" motion effect: A ⌘K-style command palette: pressing the shortcut blurs and dims the background and pops a search panel up at the top center (growing from slightly smaller and higher), with a blinking caret in the input and all commands listed below; as the user types, the list filters live to matching items, the first match lights up with an accent background and shows a ↵ hint; pressing Enter flashes that item and closes the panel. (JS: listen for Meta/Ctrl + K on keydown to open; filter the list on input; CSS panel transitions opacity + scale(.95) → 1, background backdrop-filter:blur)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx317">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Command Palette".

### JavaScript — `FX[317]` from `site/fx.js`

```js
317(s,x,card){const f=lyPage(s);f.insertAdjacentHTML('beforeend',TL('<div class="pg-pc"><b>專案</b><i class="ly-bl"></i><i class="ly-bl s"></i></div><div class="pg-kb">⌘ K</div><div class="pg-cbd"></div><div class="pg-cp"><div class="pg-ci"><span>⌕</span><em></em><i class="pg-cur"></i></div><ul></ul></div>','<div class="pg-pc"><b>Projects</b><i class="ly-bl"></i><i class="ly-bl s"></i></div><div class="pg-kb">⌘ K</div><div class="pg-cbd"></div><div class="pg-cp"><div class="pg-ci"><span>⌕</span><em></em><i class="pg-cur"></i></div><ul></ul></div>'));
  const R=[TL('新增專案','New project'),TL('邀請成員','Invite member'),TL('切換主題','Switch theme'),TL('開啟設定','Open settings'),TL('搜尋文件','Search docs'),TL('登出','Log out')];const ul=f.querySelector('.pg-cp ul');R.forEach(r=>{const li=el('li');li.innerHTML='<b></b><kbd>↵</kbd>';li.querySelector('b').textContent=r;ul.append(li)});const lis=[...ul.children],em=f.querySelector('.pg-ci em'),cp=f.querySelector('.pg-cp'),kb=f.querySelector('.pg-kb');
  const q=TL('設定','Settings');const filt=t=>{lis.forEach(li=>li.style.display=!t||li.textContent.includes(t)?'':'none');const v=lis.filter(li=>li.style.display!=='none');lis.forEach(li=>li.classList.remove('on'));v[0]&&v[0].classList.add('on')};
  const tl=gsap.timeline({repeat:-1,repeatDelay:.8});tl.call(()=>{em.textContent='';filt('');f.classList.remove('pg-copen')}).to(kb,{scale:.85,duration:.1,yoyo:true,repeat:1},.6).call(()=>f.classList.add('pg-copen'),null,'+=.05');
  [...q].forEach((c,i)=>tl.call(()=>{em.textContent=q.slice(0,i+1);filt(q.slice(0,i+1))},null,'+='+(i?.25:.6)));tl.call(()=>lis.find(li=>li.classList.contains('on')).classList.add('hit'),null,'+=.7').call(()=>{lis.forEach(li=>li.classList.remove('hit'));f.classList.remove('pg-copen')},null,'+=.4').to({},{duration:1})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx317` rules from `site/fx.css`

_No dedicated `.fx317` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #317
