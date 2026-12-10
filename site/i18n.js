// ===== 多語系 =====
// 網址 /en/ 開頭是英文版，其他是繁體中文。所有頁面最先載入這支（data.js 也會用到 TL）。
// TL('中文','English')：依目前語言回傳其中一個；LP：站內連結前綴（英文版是 '/en'，中文版是 ''）
// 效果資料的英文翻譯在 data.en.js（只有英文頁面載入）；首頁 HTML 的英文版由 tools/build-pages.mjs 產生（翻譯表在 tools/i18n-index.mjs）
const LANG=typeof location!=='undefined'&&location.pathname.split('/').includes('en')?'en':'zh';
const TL=(zh,en)=>LANG==='en'?en:zh;
const LP=LANG==='en'?'/en':'';
// Clone deployment patch (not upstream): upstream serves from a domain
// root; this copy may live under a subpath (e.g. GitHub Pages), so
// BASEP is the site root's path prefix computed from the current URL.
// Internal links/fetches built in JS use BASEP + LP; LP alone remains
// the language prefix, as upstream designed it.
const BASEP=(()=>{if(typeof location==='undefined')return '';const seg=location.pathname.split('/').filter(s=>s&&!s.endsWith('.html'));let tail=0;if(/^\d+$/.test(seg[seg.length-1]||'')&&seg[seg.length-2]==='fx')tail=2;else if(seg[seg.length-1]==='faq')tail=1;if(tail&&seg[seg.length-1-tail]==='en')tail++;else if(!tail&&seg[seg.length-1]==='en')tail=1;const root=seg.slice(0,seg.length-tail);return root.length?'/'+root.join('/'):''})();
// 效果的主要名稱與副標：中文版「中文名＋英文名」，英文版只顯示英文名
const nmOf=it=>LANG==='en'?it.en:it.zh;
const altOf=it=>LANG==='en'?'':it.en;
// 注意：fx.js 裡的 T(text,size) 是產生預覽文字元素的函式，跟翻譯無關，所以翻譯函式叫 TL
