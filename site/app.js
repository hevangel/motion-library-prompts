// ===== 頁面邏輯：卡片、篩選（元件 × 時機）、複製提示詞 =====
const $=id=>document.getElementById(id);
const COMP=Object.fromEntries(COMPS.map(([k,l,c])=>[k,{label:l,color:c}]));
const WHEN=Object.fromEntries(WHENS);
// 提示詞本身不寫顏色，複製時統一請 AI 依網站主題配色
const PALETTE=TL("\n配色：請依照網站既有的主題色與風格自行搭配，不要另外指定顏色。","\nColors: match the site's existing theme colors and style; don't introduce new colors.");
const LATEST=ITEMS.reduce((m,it)=>it.added>m?it.added:m,'');

function legacyCopy(t){try{const ta=document.createElement('textarea');ta.value=t;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.append(ta);ta.select();ta.setSelectionRange(0,t.length);const ok=document.execCommand('copy');ta.remove();return ok}catch(e){return false}}
function flash(btn,msg){btn.textContent=msg;setTimeout(()=>btn.textContent=TL('複製 AI 提示詞','Copy AI prompt'),1600)}
function showPrompt(t){let m=$('pm');if(!m){m=document.createElement('div');m.id='pm';m.innerHTML=`<div class="pm-box"><div class="pm-h">${TL('無法自動複製，請手動全選複製（已幫你選好）','Couldn’t copy automatically. The text is selected below, copy it manually.')}</div><textarea readonly></textarea><button>${TL('關閉','Close')}</button></div>`;document.body.append(m);m.querySelector('button').onclick=()=>m.remove();m.onclick=e=>{if(e.target===m)m.remove()}}const ta=m.querySelector('textarea');ta.value=t;ta.focus();ta.select()}
async function copyPrompt(t,btn){try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(t);return flash(btn,TL('已複製 ✓','Copied ✓'))}}catch(e){}if(legacyCopy(t))return flash(btn,TL('已複製 ✓','Copied ✓'));showPrompt(t)}

// ===== 每個效果的分享連結：分享的是效果單頁 /fx/123/（英文版 /en/fx/123/）（社群預覽會顯示該效果）；首頁 /#123 仍會捲到那張卡片並亮一下 =====
const SITE='https://motion.kittenjam.com/';
async function shareFx(it,btn){const url=SITE+(LANG==='en'?'en/':'')+'fx/'+it.id+'/',lab=btn.querySelector('span');
  // 手機優先叫出系統分享選單；桌機直接複製連結
  if(navigator.share&&matchMedia('(hover:none)').matches){try{await navigator.share({title:TL(`${it.zh}（${it.en}）｜Motion Library`,`${it.en} | Motion Library`),text:`${nmOf(it)}${TL('：',': ')}${it.desc}`,url});return}catch(e){if(e.name==='AbortError')return}}
  let ok=false;try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(url);ok=true}}catch(e){}if(!ok)ok=legacyCopy(url);
  if(!ok)return showPrompt(url);lab.textContent=TL('已複製連結 ✓','Link copied ✓');btn.classList.add('ok');setTimeout(()=>{lab.textContent=TL('分享','Share');btn.classList.remove('ok')},1800)}

const cards=ITEMS.map(it=>{const card=el('article','card');card.style.setProperty('--a',COMP[it.comp].color);
  const st=el('div',`stage ${it.bg} fx${it.id}`);if(it.bg==='acc')st.style.background='var(--a)';
  const tags=[...it.when.map(w=>`<em class="w">${WHEN[w]}</em>`),...it.uses.map(u=>`<em>${USES[u]}</em>`),`<em class="tech">${it.tech}</em>`].join('');
  card.append(st);card.insertAdjacentHTML('beforeend',`<div class="meta"><div class="no">${String(it.id).padStart(3,'0')}</div><div><div class="nm"><a class="nm-a" href="${BASEP}${LP}/fx/${it.id}/">${nmOf(it)}${altOf(it)?`　<span class="en">${altOf(it)}</span>`:''}<i class="go" aria-hidden="true">↗</i></a>${it.added===LATEST?'<span class="new">NEW</span>':''}</div><div class="zh">${it.desc}</div><div class="uses">${tags}</div></div></div><div class="acts"><button class="cp">${TL('複製 AI 提示詞','Copy AI prompt')}</button><span class="acts-r"><button class="fav" type="button" aria-pressed="false" aria-label="${TL('加入我的最愛','Add to favorites')}" title="${TL('加入我的最愛','Add to favorites')}">${HEART}</button><button class="sh" aria-label="${TL('分享這個效果的連結','Share a link to this effect')}"><svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg><span>${TL('分享','Share')}</span></button></span></div>`);
  {const s=srcOf(it.id);if(s)card.insertAdjacentHTML('beforeend',`<a class="srcb" href="${s.url}" target="_blank" rel="noopener" title="${TL('原始來源：','Original source: ')}${s.name}${s.title?TL(`「${s.title}」`,` “${s.title}”`):''}">${TL('參考','Ref.')} ${s.short||s.name} ↗</a>`)}
  card.id='fx-'+it.id;
  Object.assign(card,{_it:it,_st:st,_timers:[],_kill:[]});
  card.querySelector('.cp').onclick=e=>{copyPrompt(TL(`「${it.zh}（${it.en}）」動態效果：`,`"${it.en}" motion effect: `)+it.prompt+PALETTE,e.target);kitReact('copy',true);window.gcEvent?.('copy/'+it.id)};
  card.querySelector('.sh').onclick=e=>{shareFx(it,e.currentTarget);window.gcEvent?.('share/'+it.id)};
  {const fb=card.querySelector('.fav');card._fav=fb;fb.onclick=()=>{const on=FAV.toggle(it.id);favPop(fb,on);if(on){kitReact('fav',true);window.gcEvent?.('fav/'+it.id)}}}
  card._q=[it.zh,it.en,it.desc,it.tag,it.style,it.tech,COMP[it.comp].label,...it.when.map(w=>WHEN[w]),...it.uses.map(u=>USES[u]),it.prompt].join(' ').toLowerCase();
  return card});

// fav：''＝不篩選、'mine'＝我的最愛、'shared'＝別人用 ?fav= 連結分享來的清單
const state={comp:'all',when:'all',use:'all',tech:'all',sort:(()=>{try{const v=localStorage.getItem('sort');return ['hot','new','id','comp'].includes(v)?v:'hot'}catch(e){return 'hot'}})(),q:'',fav:''};
let sharedFav=new Set();
const favOk=c=>!state.fav||(state.fav==='mine'?FAV.has(c._it.id):sharedFav.has(c._it.id));
const has={comp:(it,k)=>it.comp===k,when:(it,k)=>it.when.includes(k),use:(it,k)=>it.uses.includes(k),tech:(it,k)=>it.tech===k};
// skip：計算某一排 chip 的數量時，忽略那一排自己的篩選
const match=(c,skip)=>Object.keys(has).every(k=>k===skip||state[k]==='all'||has[k](c._it,state[k]))&&(!state.q||c._q.includes(state.q))&&favOk(c);
const count=(key,k)=>cards.filter(cd=>match(cd,key)&&(k==='all'||has[key](cd._it,k))).length;
function chips(box,key,opts){box.innerHTML='';[['all',TL('全部','All')],...opts].forEach(([k,l,c])=>{const n=count(key,k);
  const b=el('button','chip'+(state[key]===k?' on':'')+(n===0?' zero':''));b.innerHTML=(c?`<i class="dot" style="background:${c}"></i>`:'')+l+`<small>${n}</small>`;b.onclick=()=>{state[key]=k;render()};box.append(b)})}
// 精簡 Bar 的下拉選單：和上方 chips 共用同一份 state
const TECHS=[['CSS','CSS'],['GSAP','GSAP'],['Canvas','Canvas']];
function selects(){[['sComp','comp',TL('全部元件','Component'),COMPS],['sWhen','when',TL('全部時機','Trigger'),WHENS],['sUse','use',TL('全部情境','Use case'),Object.entries(USES)],['sTech','tech',TL('全部技術','Tech'),TECHS]].forEach(([id,key,all,opts])=>{const s=$(id);
  s.innerHTML=[['all',all],...opts].map(([k,l])=>{const n=count(key,k);return `<option value="${k}"${n===0&&state[key]!==k?' disabled':''}>${l}${TL(`（${n}）`,` (${n})`)}</option>`}).join('');s.value=state[key];s.classList.toggle('act',state[key]!=='all')})}
const nActive=()=>['comp','when','use','tech'].filter(k=>state[k]!=='all').length+(state.q?1:0)+(state.fav?1:0);

// 版面：依元件分組，或「最新收錄」一整區；只有切換排序時才搬動卡片
// 排序：熱門度（預設）、最新收錄、編號順序、依元件分組。熱門度讀 /popularity.json（每個效果一個分數；沒有分數的排後面，同分時新的在前）
let POP={};const pop=c=>POP[c._it.id]||0;
const SORTS={hot:[TL('熱門排行','Most popular'),'#e2667f',(a,b)=>pop(b)-pop(a)||b._it.added.localeCompare(a._it.added)||b._it.id-a._it.id],
  new:[TL('最新收錄','Newest'),'#e0a63c',(a,b)=>b._it.added.localeCompare(a._it.added)||b._it.id-a._it.id],
  id:[TL('全部效果（依編號）','All effects (by number)'),'#8b7a66',(a,b)=>a._it.id-b._it.id]};
// 卡片收合：預設只顯示預覽、名稱、複製提示詞、♡、分享；分類標題右側的圖示切換展開（說明與標籤），記在 localStorage 'cardView'
const VIEW_ICON={compact:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="11" rx="2"/><path d="M4 19.5h16"/></svg>',full:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3.5" width="16" height="8" rx="2"/><path d="M4 15h16M4 18h11M4 21h8"/></svg>'};
let cardView=(()=>{try{return localStorage.getItem('cardView')==='full'?'full':'compact'}catch(e){return 'compact'}})();
const VIEW_BTN='<button class="view-tg" type="button"></button>';
function applyView(){document.body.classList.toggle('cards-compact',cardView==='compact');const full=cardView==='full';
  document.querySelectorAll('.view-tg').forEach(b=>{b.innerHTML=full?VIEW_ICON.full:VIEW_ICON.compact;b.setAttribute('aria-pressed',full);b.title=b.ariaLabel=full?TL('收合卡片，只看預覽','Collapse cards to previews'):TL('展開卡片，顯示說明與標籤','Expand cards to show details and tags')});stRefresh()}
let laidOut='';const secWrap=$('sections');
secWrap.addEventListener('click',e=>{if(!e.target.closest('.view-tg'))return;cardView=cardView==='full'?'compact':'full';try{localStorage.setItem('cardView',cardView)}catch(x){}applyView()});
function layout(){if(laidOut===state.sort)return;laidOut=state.sort;secWrap.innerHTML='';
  const S=SORTS[state.sort],groups=S?[[state.sort,S[0],S[1],[...cards].sort(S[2])]]:COMPS.map(([k,l,c])=>[k,l,c,cards.filter(cd=>cd._it.comp===k)]);
  groups.forEach(([k,l,c,cs])=>{const sec=el('section','cat');sec.innerHTML=`<div class="sec"><i class="dot" style="background:${c}"></i><h2>${l}</h2><span></span>${VIEW_BTN}</div>`;const grid=el('div','grid');cs.forEach(cd=>grid.append(cd));sec.append(grid);secWrap.append(sec)});
  applyView()}
function render(){chips($('fComp'),'comp',COMPS);chips($('fWhen'),'when',WHENS);chips($('fUse'),'use',Object.entries(USES));layout();
  cards.forEach(c=>c.style.display=match(c)?'':'none');let total=0;
  secWrap.querySelectorAll('section.cat').forEach(s=>{const n=[...s.querySelectorAll('.card')].filter(c=>c.style.display!=='none').length;total+=n;s.style.display=n?'':'none';s.querySelector('.sec span').textContent=TL(n+' 種',n+(n===1?' effect':' effects'))});
  $('empty').style.display=total?'none':'';$('empty').innerHTML=state.fav==='mine'&&!FAV.size?EMPTY_FAV:EMPTY_TXT;favUI();
  selects();$('tech').value=state.tech;$('mCnt').textContent=TL(`顯示 ${total} / ${cards.length}`,`Showing ${total} / ${cards.length}`);const na=nActive();$('mClear').style.display=na?'':'none';[$('mFilt'),$('fTog')].forEach(x=>{const bd=x.querySelector('b');bd.textContent=na;bd.classList.toggle('on',na>0)});
  stRefresh()}
function stRefresh(){if(HAS_GS)requestAnimationFrame(()=>ScrollTrigger.refresh())}

// 拆掉卡片的動畫：計時器、rAF、事件、GSAP 全部清掉
function teardown(card){card._timers.forEach(clearInterval);card._timers=[];ticks.delete(card);card._kill.forEach(f=>f());card._kill=[];if(card._ctx){card._ctx.revert();card._ctx=null}card._st.innerHTML=`<span class="tag">${card._it.tag}</span>`;card._live=false}
function build(card){teardown(card);card._live=true;
  const it=card._it,st=card._st;
  const cu=$('custom').value.trim();const x=(cu&&!it.fixed)?cu:it.txt;
  if(!FX[it.id]){st.insertAdjacentHTML('beforeend',`<div class="gerr">${TL('預覽製作中','Preview coming soon')}</div>`);return}
  if(it.tech==='GSAP'){if(!HAS_GS){st.insertAdjacentHTML('beforeend',`<div class="gerr">${TL('GSAP 載入失敗，請重新整理','GSAP failed to load. Please refresh.')}</div>`);return}card._ctx=gsap.context(()=>FX[it.id](st,x,card),st);return}
  FX[it.id](st,x,card)}

// 效能：只有在畫面內（含上下一點緩衝）的卡片才跑動畫，捲出去就拆掉，回來再重建
const lazy=new IntersectionObserver(es=>es.forEach(e=>{const c=e.target;if(e.isIntersecting){if(!c._live){build(c);stRefresh()}}else if(c._live)teardown(c)}),{rootMargin:'250px 0px'});
cards.forEach(c=>lazy.observe(c));
$('cnt').textContent=ITEMS.length;
// ===== 我的最愛：卡片 ♡、篩選按鈕、清單上方說明列、?fav= 收藏連結 =====
const EMPTY_TXT=$('empty').innerHTML,EMPTY_FAV=TL('還沒有收藏任何效果。<br>點卡片右下角的 ♡，喜歡的效果就會出現在這裡。','No favorites yet.<br>Tap the ♡ at the bottom right of a card and it will show up here.');
function setFav(m,scroll){state.fav=m;if(m!=='shared'&&new URLSearchParams(location.search).has('fav'))history.replaceState(null,'',location.pathname+location.hash);render();if(scroll)toResults()}
function favUI(){const n=FAV.size;['favBtn','mFav'].forEach(id=>{const b=$(id);b.querySelector('b').textContent=n;b.setAttribute('aria-pressed',state.fav==='mine')});
  cards.forEach(c=>{const on=FAV.has(c._it.id);c._fav.classList.toggle('on',on);c._fav.setAttribute('aria-pressed',on);c._fav.title=c._fav.ariaLabel=on?TL('從我的最愛移除','Remove from favorites'):TL('加入我的最愛','Add to favorites')});
  const bar=$('favBar');if(!state.fav){bar.hidden=true;return}bar.hidden=false;
  if(state.fav==='mine')bar.innerHTML=TL(`<h3>${HEART}我的最愛 · ${n} 個效果</h3><p>收藏存在這個瀏覽器裡。換手機、換電腦或清除瀏覽資料前，先複製收藏連結，之後打開就能帶走收藏，也能分享給朋友。</p>`,`<h3>${HEART}My favorites · ${n} ${n===1?'effect':'effects'}</h3><p>Favorites are saved in this browser. Before switching phones or computers, or clearing your browsing data, copy your favorites link: opening it later brings your favorites back, and you can share it with friends too.</p>`)+`<div class="fb-acts">${n?`<button class="pri" data-a="copy">${TL('複製收藏連結','Copy favorites link')}</button>`:''}<button data-a="all">${TL('看全部效果','See all effects')}</button></div>`;
  else{const all=[...sharedFav].every(id=>FAV.has(id));bar.innerHTML=TL(`<h3>${HEART}分享的收藏清單 · ${sharedFav.size} 個效果</h3><p>這是透過收藏連結打開的清單。喜歡的話可以全部加入你的最愛，之後在「我的最愛」就找得到。</p>`,`<h3>${HEART}Shared favorites · ${sharedFav.size} ${sharedFav.size===1?'effect':'effects'}</h3><p>You opened this list from a favorites link. Add them all to your favorites if you like them, and you’ll find them under “My favorites”.</p>`)+`<div class="fb-acts"><button class="pri" data-a="add"${all?' disabled':''}>${all?TL('都在你的最愛裡了 ✓','All in your favorites ✓'):TL('全部加入我的最愛','Add all to my favorites')}</button><button data-a="all">${TL('看全部效果','See all effects')}</button></div>`}}
$('favBar').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;
  if(a==='all')setFav('',true);
  if(a==='add'){FAV.add([...sharedFav]);kitReact('fav',true)}
  if(a==='copy'){const url=FAV.link();let ok=false;try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(url);ok=true}}catch(x){}if(!ok)ok=legacyCopy(url);if(!ok)return showPrompt(url);b.textContent=TL('已複製連結 ✓','Link copied ✓');setTimeout(()=>b.textContent=TL('複製收藏連結','Copy favorites link'),1800)}});
['favBtn','mFav'].forEach(id=>$(id).addEventListener('click',()=>setFav(state.fav==='mine'?'':'mine',true)));
// 收藏有變（這頁或其他分頁）：更新數字、愛心；正在看「我的最愛」時清單也跟著變
FAV.on(()=>{['favBtn','mFav'].forEach(id=>{const b=$(id);b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')});render()});
// 用收藏連結打開：/?fav=12,104,330（英文版 /en/?fav=…） 顯示那份清單（只認得網站上有的編號）
if(new URLSearchParams(location.search).has('fav-mine')){state.fav='mine';history.replaceState(null,'',location.pathname+location.hash);requestAnimationFrame(()=>setTimeout(()=>toResults(),300))}
{const q=new URLSearchParams(location.search).get('fav');if(q!==null){const ids=q.split(/[,\s]+/).map(Number).filter(id=>ITEMS.some(it=>it.id===id));sharedFav=new Set(ids);if(ids.length){state.fav='shared';requestAnimationFrame(()=>setTimeout(()=>toResults(),300))}else history.replaceState(null,'',location.pathname+location.hash)}}
render();if(document.fonts)document.fonts.ready.then(stRefresh);
let tm;$('custom').addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(()=>{cards.forEach(c=>c._live&&build(c));stRefresh()},350)});
['q','q2'].forEach(id=>$(id).addEventListener('input',e=>{const v=e.target.value;$(id==='q'?'q2':'q').value=v;state.q=v.trim().toLowerCase();render();if(id==='q2')toResults()}));

// ===== 精簡 Bar：上方篩選區離開畫面時，從頂端滑出 =====
const mini=$('mini');
// 用捲動位置判斷（IntersectionObserver 在快速捲動／跳轉時可能漏掉，手機上尤其明顯）：頁首（含篩選區）整個被 Bar 蓋住或捲出畫面就顯示
let miniRaf=0;const miniCheck=()=>{miniRaf=0;const show=document.querySelector('header').getBoundingClientRect().bottom<mini.offsetHeight;mini.classList.toggle('show',show);if(!show)mini.classList.remove('open')};
['scroll','resize'].forEach(ev=>addEventListener(ev,()=>{if(!miniRaf)miniRaf=requestAnimationFrame(miniCheck)},{passive:true}));miniCheck();
// 在 Bar 上改篩選後，若已捲過結果開頭就回到開頭，避免停在一片空白
function toResults(){const top=$('sections').getBoundingClientRect().top+scrollY-mini.offsetHeight-12;if(scrollY>top)scrollTo({top,behavior:'smooth'})}
[['sComp','comp'],['sWhen','when'],['sUse','use'],['sTech','tech']].forEach(([id,key])=>$(id).addEventListener('change',e=>{state[key]=e.target.value;render();toResults()}));
$('mFilt').onclick=()=>{const o=mini.classList.toggle('open');$('mFilt').setAttribute('aria-expanded',o)};
$('mClear').onclick=()=>{Object.assign(state,{comp:'all',when:'all',use:'all',tech:'all',q:''});setFav('');$('q').value=$('q2').value='';render();toResults()};
// 手機上搜尋框較窄，換成短的提示文字
const qPh=$('q').placeholder,mq=matchMedia('(max-width:760px)');const setPh=()=>$('q').placeholder=mq.matches?TL('搜尋效果、標籤…','Search effects, tags…'):qPh;setPh();mq.addEventListener('change',setPh);
$('fTog').onclick=()=>{const o=document.querySelector('header').classList.toggle('fopen');$('fTog').setAttribute('aria-expanded',o)};
$('mTop').onclick=()=>scrollTo({top:0,behavior:'smooth'});
$('tech').addEventListener('change',e=>{state.tech=e.target.value;render()});
$('sort').value=state.sort;
$('sort').addEventListener('change',e=>{state.sort=e.target.value;try{localStorage.setItem('sort',state.sort)}catch(x){}render()});
fetch(BASEP+'/popularity.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(d=>{if(!d||!d.scores)return;POP=d.scores;if(state.sort==='hot'){laidOut='';render()}}).catch(()=>{});

// ===== 左下角的迷你我：點她依序換一組對話，對話泡泡的 CTA 連到作品集對應頁面 =====
// 新增、修改、調整順序都改這個陣列就好。href 以 / 開頭＝作品集內的頁面，完整網址（https://…）＝外部網站。pose＝人物姿勢（wave 舉手揮、present 手掌攤開介紹），act＝人物動作（CSS 動畫 kit-act-*），props＝動作前後手邊冒出的小道具
const PORTFOLIO='https://portfolio.kittenjam.com';
const KIT_TALKS=[
  // 羊年商品：泡泡右上角跑出官網的跑跑羊（pet:'sheep'，破格衝出泡泡外框）
  {id:'00',pose:'wave',lines:TL(['2027 羊年商品上線啦！','來 KittenJam 玩「咩力測字」，','把好運小羊帶回家！'],['Year of the Goat goods are here!','Play the fortune-word game at KittenJam','and take a lucky lamb home!']),cta:TL('去 KittenJam 逛逛 ↗','Visit KittenJam ↗'),href:'https://kittenjam.com/',act:'hop',props:['🧧','✨'],pet:'sheep'},
  // 常駐的新功能說明：CTA 不跳頁，改成在畫面上示範（demo:true）
  {id:'01',pose:'present',lines:TL(['新功能上線 ✨','點效果名稱能看大預覽，','還能把單一效果分享給朋友！'],['New feature ✨','Tap an effect’s name for a big preview,','and share a single effect with friends!']),cta:TL('示範給我看 →','Show me →'),demo:true,act:'proud',props:['🎉','✨']},
  // 常駐的新功能說明：夜間模式。CTA 直接幫訪客按一下右上角的開關（demo:'theme'），文字依目前模式切換
  {id:'02',pose:'wave',lines:TL(['新功能上線 🌙','右上角的開關可以切換夜間模式，','白天、晚上看都舒服！'],['New feature 🌙','The switch at the top right turns on dark mode,','easy on the eyes day or night!']),cta:TL('幫我切成夜間 🌙','Switch to dark 🌙'),ctaDark:TL('切回白天看看 ☀️','Back to light ☀️'),demo:'theme',act:'hop',props:['🌙','☀️']},
  // 常駐的新功能說明：我的最愛。CTA 在畫面上示範卡片的 ♡（demo:'fav'）
  {id:'03',pose:'present',lines:TL(['新功能上線 ♥','看到喜歡的效果，按卡片上的 ♡ 收藏，','之後在「我的最愛」一次找到！'],['New feature ♥','Like an effect? Tap the ♡ on its card,','then find them all in “My favorites”!']),note:TL('（不用登入，還能複製收藏連結帶著走）','(No sign-in needed, and you can copy a link to take them with you)'),cta:TL('示範給我看 →','Show me →'),demo:'fav',act:'proud',props:['💗','✨']},
  {id:'04',pose:'wave',lines:TL(['Hi~我是Hannah，','UI / UX 設計師，','這裡收錄了300+個動態效果！'],['Hi~ I’m Hannah,','a UI / UX designer.','There are 300+ motion effects here!']),cta:TL('看 Hannah 的作品集 ↗','See Hannah’s portfolio ↗'),href:'/',act:'hop',props:['👋','🎨']},
  {id:'05',pose:'present',lines:TL(['我這麼努力學 AI，','結果遭到資遣了🥹'],['I worked so hard learning AI,','and then got laid off 🥹']),note:TL('（默默掏出作品集）','(quietly pulls out portfolio)'),cta:TL('收留我 or 與我合作','Hire me or work with me'),href:'/#contact',act:'teary',props:['💧','📁']},
  {id:'06',pose:'present',lines:TL(['這網站，其實是我自己要使用的。','但只給自己用太可惜，','就想分享UI/網頁設計師們～'],['I actually built this site for myself.','Keeping it to myself felt like a waste,','so I’m sharing it with UI & web designers~']),cta:TL('我也很會跨部門協作 ↗','I’m great at cross-team work too ↗'),href:'/how-i-work',act:'present',props:['🛠️','🎁']},
  {id:'07',pose:'wave',lines:TL(['AI 可以幫大家省時間，','但沒幫我保住工作 🫠','其實我還做了不少 AI 工具哦！'],['AI saves everyone time,','but it didn’t save my job 🫠','I’ve built quite a few AI tools, too!']),cta:TL('看看我的 AI 超能力 ↗','See my AI superpowers ↗'),href:'/portfolio?filter=AI%20Workflow',act:'type',props:['💻','🪄']},
  {id:'08',pose:'present',lines:TL(['我其實還有經營過年商品，','自己的年終自己賺。'],['I also run a Lunar New Year product line,','earning my own year-end bonus.']),cta:TL('羊年斗方搶先看 ↗','Preview Year of the Goat prints ↗'),href:'https://www.instagram.com/s/aGlnaGxpZ2h0OjE4NDM2MzA4MDczMTgyNjQx?cplk=MTdxcXc0NngydnE5cg==',act:'proud',props:['🧧','🏮']},
  {id:'09',pose:'present',lines:TL(['恭喜你！全部都看完了～','我除了 UI / UX，也是一位平面設計師，','有興趣與我合作嗎？'],['Congrats! You’ve seen them all~','Besides UI / UX, I’m also a graphic designer.','Interested in working together?']),cta:TL('來看看我的豐富經歷','See my experience'),href:'/about',act:'cool',props:['🕶️','📄']},
];
// 看情況插一句：訪客做了某些事時她短短回應，約 4 秒後回到原本那組對話（不換組、不改 CTA）
const KIT_REACTS=TL({
  copy:['複製好了！<br>拿去用吧 ✨','提示詞到手～<br>做出來給我看看！'],
  filter:['找到喜歡的<br>效果了嗎？','這類我收了<br>不少喔 😎'],
  scroll:['滑這麼久了，<br>要不要認識我一下？'],
  submit:['謝謝你的投稿！<br>我會認真看的 🙏'],
  dark:['夜間模式<br>是不是很舒服 🌙','晚上就用這個，<br>眼睛不累～'],
  light:['白天模式<br>也很好看吧 ☀️'],
  fav:['收藏起來了！<br>在「♥ 我的最愛」找得到','好眼光 👀<br>這個我也很喜歡！'],
  poke:['別戳了啦 😆<br>按「下一則」比較有用'],
},{
  copy:['Copied!<br>Go use it ✨','Prompt in hand~<br>Show me what you make!'],
  filter:['Found an effect<br>you like?','I’ve collected<br>lots of these 😎'],
  scroll:['You’ve scrolled a while.<br>Want to get to know me?'],
  submit:['Thanks for the suggestion!<br>I’ll take a good look 🙏'],
  dark:['Dark mode is<br>comfy, right? 🌙','Use this at night,<br>easy on the eyes~'],
  light:['Light mode<br>looks nice too ☀️'],
  fav:['Saved!<br>Find it in “♥ My favorites”','Good eye 👀<br>I love this one too!'],
  poke:['Stop poking me 😆<br>Tap “Next” instead'],
});
let kitReact=()=>{};
(()=>{const kit=$('kit');if(!kit)return;
  const bub=kit.querySelector('.kit-say'),body=bub.querySelector('span'),cta=bub.querySelector('.kit-cta'),nxt=kit.querySelector('.kit-next'),fig=kit.querySelector('.kit-fig'),prop=kit.querySelector('.kit-prop'),pet=bub.querySelector('.kit-pet');
  const get=(k,s)=>{try{return (s?sessionStorage:localStorage).getItem(k)}catch(e){return null}},put=(k,v,s)=>{try{(s?sessionStorage:localStorage).setItem(k,v)}catch(e){}};
  const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  // 從哪一則開始：距離上次來不到 12 小時（重新整理、同一天再逛）都從 01 開始；隔了 12 小時以上的回訪才隨機挑一組
  const last=+get('kit-last')||0,now=Date.now();put('kit-last',String(now));
  let cur=last&&now-last>12*3600e3?Math.floor(Math.random()*KIT_TALKS.length):0;const tm=[];
  let reactT=0;
  const text=(html,anim)=>{const go=()=>{body.innerHTML=html;body.classList.remove('sw')};if(anim){body.classList.add('sw');tm.push(setTimeout(go,220))}else go()};
  const talkHTML=d=>d.lines.map(esc).join('<br>')+(d.note?`<em>${esc(d.note)}</em>`:'');
  const render=(n,anim)=>{const d=KIT_TALKS[n];cur=n;clearTimeout(reactT);bub.classList.remove('react');
    text(talkHTML(d),anim);cta.textContent=(d.ctaDark&&document.documentElement.dataset.theme==='dark')?d.ctaDark:d.cta;
    if(d.demo){cta.removeAttribute('href');cta.removeAttribute('target');cta.setAttribute('role','button');cta.tabIndex=0}else{cta.href=/^https?:/.test(d.href)?d.href:PORTFOLIO+d.href;cta.target='_blank';cta.removeAttribute('role');cta.removeAttribute('tabindex')}bub.dataset.talk=d.id;bub.classList.toggle('has-pet',!!d.pet);if(pet){if(d.pet){pet.classList.remove('on');void pet.offsetWidth;pet.classList.add('on')}else pet.classList.remove('on')}nxt.querySelector('small').textContent=`${n+1}/${KIT_TALKS.length}`;
    // 人物動作：先換姿勢（CSS），道具依序冒出第一個、再換第二個
    fig.className='kit-fig'+(d.pose==='present'?' present':'');void fig.offsetWidth;fig.classList.add('kit-act-'+d.act);
    prop.className='kit-prop';prop.textContent=d.props[0];void prop.offsetWidth;prop.classList.add('on');
    tm.push(setTimeout(()=>{prop.className='kit-prop';prop.textContent=d.props[1];void prop.offsetWidth;prop.classList.add('on','two')},1100));
    tm.push(setTimeout(()=>prop.classList.remove('on'),3600))};
  render(cur,false);fig.classList.remove('kit-act-'+KIT_TALKS[cur].act);prop.className='kit-prop';
  // 示範：找畫面上（或最近）一張看得到的卡片，捲到中間，讓名稱和分享按鈕亮起來
  const demo=kind=>{const cs=[...document.querySelectorAll('.card')].filter(c=>c.style.display!=='none');if(!cs.length)return;
    const vis=cs.find(c=>{const r=c.getBoundingClientRect();return r.top>60&&r.bottom<innerHeight-40})||cs[0];
    // 手機上迷你我的泡泡在畫面下半部，卡片要捲到上方才不會被擋住
    const top=vis.getBoundingClientRect().top+scrollY-(innerWidth<=760?96:Math.max(80,(innerHeight-vis.offsetHeight)/2));
    scrollTo({top:Math.max(0,top),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
    const cls=kind==='fav'?'demo-fav':'demo';vis.querySelectorAll('.demo-tip').forEach(n=>n.remove());vis.classList.remove('demo','demo-fav');void vis.offsetWidth;vis.classList.add(cls);
    const cr=vis.getBoundingClientRect(),tip=(target,txt)=>{const r=target.getBoundingClientRect(),n=el('span','demo-tip',txt);n.style.left=Math.max(6,Math.min(r.left-cr.left,cr.width-170))+'px';n.style.top=(r.top-cr.top-34)+'px';vis.append(n);return n};
    const right=(t,txt)=>{const n=tip(t,txt),r=t.getBoundingClientRect();n.style.left=Math.max(6,r.right-cr.left-n.offsetWidth+8)+'px';return n};
    if(kind==='fav')right(vis.querySelector('.fav'),TL('點 ♡ 收藏喜歡的效果','Tap ♡ to save effects you like'));
    else{tip(vis.querySelector('.nm-a'),TL('① 點名稱看大預覽','① Tap the name for a big preview'));right(vis.querySelector('.sh'),TL('② 分享給朋友','② Share with friends')).classList.add('r')}
    setTimeout(()=>{vis.classList.remove('demo','demo-fav');vis.querySelectorAll('.demo-tip').forEach(n=>n.remove())},5200);
    // 手機畫面窄，示範期間先把迷你我收到下面，免得擋住亮起來的按鈕
    if(innerWidth<=760){kit.classList.remove('in');setTimeout(()=>kit.classList.add('in'),5200)}};
  // 夜間模式示範：用畫面上看得到的那顆開關（精簡列出現時用精簡列的），看不到就先捲回頂端再按
  const themeDemo=()=>{const mini=document.querySelector('#mini.show .thm'),head=document.querySelector('header .hd-r>.thm');
    const vis=b=>{if(!b)return false;const r=b.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};
    const b=mini||(vis(head)?head:null);if(b)return b.click();
    scrollTo({top:0,behavior:'smooth'});setTimeout(()=>head&&head.click(),650)};
  const run=()=>{const k=KIT_TALKS[cur].demo;k==='theme'?themeDemo():demo(k)};
  cta.addEventListener('click',e=>{if(!KIT_TALKS[cur].demo)return;e.preventDefault();run()});
  cta.addEventListener('keydown',e=>{if(KIT_TALKS[cur].demo&&(e.key==='Enter'||e.key===' ')){e.preventDefault();run()}});
  // 切換深淺色之後：她回一句，夜間模式那則的按鈕文字也跟著換
  document.querySelectorAll('.thm').forEach(b=>b.addEventListener('click',()=>setTimeout(()=>{const dark=document.documentElement.dataset.theme==='dark',d=KIT_TALKS[cur];
    if(d.ctaDark&&!bub.classList.contains('react'))cta.textContent=dark?d.ctaDark:d.cta;kitReact(dark?'dark':'light',true)},750)));
  // 對話泡泡被關掉（這個分頁內）就只留人物；點人物會再打開
  const closed=()=>kit.classList.contains('quiet');
  if(get('kit-quiet',1)==='1')kit.classList.add('quiet');
  tm.push(setTimeout(()=>{kit.classList.add('in');if(!closed())render(cur,false)},2200));
  // 換下一則：泡泡裡的「下一則」按鈕，或直接點人物；關掉泡泡時點人物會先打開
  const next=()=>{nxt.classList.remove('hint');put('kit-next','1');render((cur+1)%KIT_TALKS.length,true)};
  nxt.onclick=next;
  let pokes=0,pokeT=0;
  fig.onclick=()=>{if(closed()){kit.classList.remove('quiet');put('kit-quiet','0',1);render(cur,false);return}
    pokes++;clearTimeout(pokeT);pokeT=setTimeout(()=>pokes=0,2500);if(pokes===5){react('poke',true);return}next()};
  let lastReact=0;
  const react=(k,force)=>{if(!kit.classList.contains('in')||closed())return;const now=Date.now();if(!force&&now-lastReact<2500)return;lastReact=now;
    const a=KIT_REACTS[k];text(a[Math.floor(Math.random()*a.length)],true);bub.classList.remove('react');void bub.offsetWidth;bub.classList.add('react');
    fig.classList.remove('kit-act-hop');void fig.offsetWidth;fig.classList.add('kit-act-hop');
    clearTimeout(reactT);reactT=setTimeout(()=>{bub.classList.remove('react');text(talkHTML(KIT_TALKS[cur]),true)},4200)};
  kitReact=react;
  // 捲超過 6 個畫面高時說一次
  let saidScroll=false;addEventListener('scroll',()=>{if(!saidScroll&&scrollY>innerHeight*6){saidScroll=true;react('scroll',true)}},{passive:true});
  // 還沒按過「下一則」的訪客：出場幾秒後讓按鈕呼吸兩下，提示還有別的話
  if(get('kit-next')!=='1')tm.push(setTimeout(()=>{if(!closed())nxt.classList.add('hint')},6500));
  kit.querySelector('.kit-x').onclick=()=>{kit.classList.add('quiet');put('kit-quiet','1',1);prop.classList.remove('on')};
})();
// 篩選或搜尋時讓迷你我回應一句（搜尋要停下來才算）
document.querySelectorAll('#fComp,#fWhen,#fUse').forEach(b=>b.addEventListener('click',e=>{if(e.target.closest('.chip'))kitReact('filter')}));
['sComp','sWhen','sUse','sTech','tech'].forEach(id=>$(id).addEventListener('change',()=>kitReact('filter')));
let kitQ;['q','q2'].forEach(id=>$(id).addEventListener('input',()=>{clearTimeout(kitQ);kitQ=setTimeout(()=>kitReact('filter'),1200)}));
// 網址帶 #編號（或 #fx-編號）時：清掉會把它藏起來的篩選，捲到那張卡片並亮一下
function goHash(smooth){const m=location.hash.match(/^#(?:fx-)?0*(\d+)$/);if(!m)return;const card=$('fx-'+m[1]);if(!card)return;
  if(!match(card)){Object.assign(state,{comp:'all',when:'all',use:'all',tech:'all',q:''});$('q').value=$('q2').value='';render()}
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const top=card.getBoundingClientRect().top+scrollY-(innerHeight-card.offsetHeight)/2;
    scrollTo({top:Math.max(0,top),behavior:smooth?'smooth':'auto'});card.classList.remove('hl');void card.offsetWidth;card.classList.add('hl')}))}
addEventListener('hashchange',()=>goHash(true));
if(document.readyState==='complete')goHash(false);else addEventListener('load',()=>goHash(false));


// 精簡列的 MOTION LIBRARY：點了平滑捲回最上面（不重新載入頁面）
// 頁首的 MOTION LIBRARY 小標與大標題也一樣；網址帶著 #編號 時順便清掉
document.querySelectorAll('.mi-logo,.to-top').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();if(location.hash)history.replaceState(null,'',location.pathname+location.search);scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}));
