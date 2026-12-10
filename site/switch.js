// 深淺色切換開關：記在 localStorage 'theme'；沒選過就跟著系統。切換時新畫面從開關位置畫圓展開
(()=>{const root=document.documentElement,meta=document.querySelector('meta[name=theme-color]');
  const sync=()=>document.querySelectorAll('.thm').forEach(b=>b.setAttribute('aria-checked',root.dataset.theme==='dark'));
  const apply=(t,save)=>{root.dataset.theme=t;if(meta)meta.content=t==='dark'?'#151a23':'#fffaef';if(save)try{localStorage.setItem('theme',t)}catch(e){}sync()};
  sync();
  document.querySelectorAll('.thm').forEach(b=>b.addEventListener('click',()=>{const t=root.dataset.theme==='dark'?'light':'dark';
    if(!document.startViewTransition||matchMedia('(prefers-reduced-motion:reduce)').matches)return apply(t,true);
    const r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    document.startViewTransition(()=>apply(t,true)).ready.then(()=>root.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${R}px at ${x}px ${y}px)`]},{duration:700,easing:'cubic-bezier(.65,0,.35,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{})}));
  const mq=matchMedia('(prefers-color-scheme: dark)');mq.addEventListener?.('change',e=>{let s;try{s=localStorage.getItem('theme')}catch(x){}if(s!=='light'&&s!=='dark')apply(e.matches?'dark':'light',false)})})();
