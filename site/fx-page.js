// 單一效果頁：讀頁面裡的 #fx-data，用 /fx.js 的 FX[編號] 畫出預覽；提供自訂預覽文字、複製提示詞、分享
(()=>{
  const it=JSON.parse(document.getElementById('fx-data').textContent);
  const $=id=>document.getElementById(id);
  if(/[?&]og\b/.test(location.search))document.documentElement.classList.add('og');
  const PALETTE=TL('\n配色：請依照網站既有的主題色與風格自行搭配，不要另外指定顏色。',"\nColors: match the site's existing theme colors and style; don't introduce new colors.");
  // 一個預覽＝一組 { 資料, stage, 計時器… }；主預覽和下方相關效果共用
  function mk(d,st){return {d,st,card:{_timers:[],_kill:[]},ctx:null}}
  function stop(v){const c=v.card;c._timers.forEach(clearInterval);c._timers=[];ticks.delete(c);c._kill.forEach(f=>f());c._kill=[];if(v.ctx){v.ctx.revert();v.ctx=null}v.st.innerHTML=''}
  function run(v,text){stop(v);const d=v.d,st=v.st;st.innerHTML=`<span class="tag">${d.tag}</span>`;
    const x=(text&&!d.fixed)?text:d.txt;
    if(!FX[d.id]){st.insertAdjacentHTML('beforeend',`<div class="gerr">${TL('預覽製作中','Preview coming soon')}</div>`);return}
    if(d.tech==='GSAP'){if(!HAS_GS){st.insertAdjacentHTML('beforeend',`<div class="gerr">${TL('GSAP 載入失敗，請重新整理','GSAP failed to load. Please refresh.')}</div>`);return}v.ctx=gsap.context(()=>FX[d.id](st,x,v.card),st);return}
    FX[d.id](st,x,v.card)}
  const main=mk(it,$('stage'));const build=text=>run(main,text);
  build('');
  // 相關效果：捲到附近才播放，離開就停（和首頁一樣省效能）
  const rels=(it.rel||[]).map(d=>mk(d,document.querySelector(`.rel [data-fx="${d.id}"]`))).filter(v=>v.st);
  const io=new IntersectionObserver(es=>es.forEach(e=>{const v=rels.find(r=>r.st===e.target);if(!v)return;if(e.isIntersecting){if(!v.live){v.live=true;run(v,'')}}else if(v.live){v.live=false;stop(v)}}),{rootMargin:'200px 0px'});
  rels.forEach(v=>io.observe(v.st));
  const inp=$('custom');let tm;
  if(inp){if(it.fixed)inp.closest('.ptools').querySelector('.hint').hidden=false;inp.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(()=>build(inp.value.trim()),350)})}
  $('replay')?.addEventListener('click',()=>build(inp?inp.value.trim():''));

  // 複製：自動複製失敗時跳出可手動複製的框
  function legacyCopy(t){try{const ta=document.createElement('textarea');ta.value=t;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.append(ta);ta.select();ta.setSelectionRange(0,t.length);const ok=document.execCommand('copy');ta.remove();return ok}catch(e){return false}}
  function showPrompt(t){let m=$('pm');if(!m){m=document.createElement('div');m.id='pm';m.innerHTML=`<div class="pm-box"><div>${TL('無法自動複製，請手動全選複製（已幫你選好）','Couldn’t copy automatically. The text is selected below, copy it manually.')}</div><textarea readonly></textarea><button>${TL('關閉','Close')}</button></div>`;document.body.append(m);m.querySelector('button').onclick=()=>m.remove();m.onclick=e=>{if(e.target===m)m.remove()}}const ta=m.querySelector('textarea');ta.value=t;ta.focus();ta.select()}
  async function copy(t){try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(t);return true}}catch(e){}if(legacyCopy(t))return true;showPrompt(t);return false}
  const flash=(btn,msg)=>{const lab=btn.querySelector('span')||btn,old=lab.textContent;lab.textContent=msg;btn.classList.add('ok');setTimeout(()=>{lab.textContent=old;btn.classList.remove('ok')},1700)};
  document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{window.gcEvent?.('copy/'+it.id);if(await copy(TL(`「${it.zh}（${it.en}）」動態效果：`,`"${it.en}" motion effect: `)+it.prompt+PALETTE))flash(b,TL('已複製 ✓','Copied ✓'))}));
  document.querySelectorAll('[data-share]').forEach(b=>b.addEventListener('click',async()=>{const url=location.origin+location.pathname;window.gcEvent?.('share/'+it.id);
    if(navigator.share&&matchMedia('(hover:none)').matches){try{await navigator.share({title:document.title,text:`${nmOf(it)}${TL('：',': ')}${it.desc}`,url});return}catch(e){if(e.name==='AbortError')return}}
    if(await copy(url))flash(b,TL('已複製連結 ✓','Link copied ✓'))}));
  // 我的最愛：跟首頁共用（fav.js）；加入後提示可以到首頁的「我的最愛」看
  document.querySelectorAll('[data-fav]').forEach(b=>{const lab=b.querySelector('span');
    const sync=()=>{const on=FAV.has(it.id);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);lab.innerHTML=on?TL('已加入我的最愛','In my favorites')+` · <a href="${BASEP}${LP}/?fav-mine">${TL('查看','View')}</a>`:TL('加入我的最愛','Add to favorites')};
    sync();FAV.on(sync);
    b.addEventListener('click',e=>{if(e.target.closest('a'))return;const on=FAV.toggle(it.id);b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');if(on){favPop(b,true);window.gcEvent?.('fav/'+it.id)}})});
})();
