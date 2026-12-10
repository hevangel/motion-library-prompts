// 我的最愛：存在瀏覽器（localStorage 'favs'，不用登入）。
// 換裝置／備份／分享：用 /?fav=12,104,330 這種連結，打開就看得到那份清單，可一鍵加入自己的最愛。首頁與效果單頁共用。
const FAV=(()=>{const K='favs';let set=new Set();const subs=[];
  const load=()=>{try{const a=JSON.parse(localStorage.getItem(K)||'[]');set=new Set(Array.isArray(a)?a.filter(Number.isInteger):[])}catch(e){set=new Set()}};
  const save=()=>{try{localStorage.setItem(K,JSON.stringify([...set]))}catch(e){}};
  const emit=()=>subs.forEach(f=>f());load();
  // 另一個分頁改了收藏，這裡也跟著更新
  addEventListener('storage',e=>{if(e.key===K){load();emit()}});
  const sorted=s=>[...s].sort((a,b)=>a-b);
  return {has:id=>set.has(id),list:()=>sorted(set),get size(){return set.size},on:f=>subs.push(f),
    toggle(id){set.has(id)?set.delete(id):set.add(id);save();emit();return set.has(id)},
    add(ids){ids.forEach(i=>set.add(i));save();emit()},
    link:ids=>'https://motion.kittenjam.com'+(typeof LP==='string'?LP:'')+'/?fav='+(ids?sorted(ids):sorted(set)).join(',')}})();
const HEART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3s-7.4-4.5-9.2-9.1C1.5 7.9 3.5 4.6 6.9 4.6c2.1 0 3.6 1.2 5.1 3 1.5-1.8 3-3 5.1-3 3.4 0 5.4 3.3 4.1 6.6-1.8 4.6-9.2 9.1-9.2 9.1z"/></svg>';
// 點愛心的小動畫：愛心彈一下，加入時噴出幾顆小圓點
function favPop(btn,on){btn.classList.remove('pop');void btn.offsetWidth;btn.classList.add('pop');if(!on||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  for(let i=0;i<7;i++){const d=document.createElement('i');d.className='fav-burst';const a=i/7*Math.PI*2,r=16+Math.random()*6;d.style.setProperty('--dx',Math.cos(a)*r+'px');d.style.setProperty('--dy',Math.sin(a)*r+'px');btn.append(d);setTimeout(()=>d.remove(),650)}}
