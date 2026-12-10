# 315 · Infinite Scroll — 無限捲動載入

Reaching the bottom shows a “Load more” spinner, then new content rises in card by card

- Component: Layout & page (`layout`)
- Timing: On scroll
- Tech: GSAP
- Uses: UI interaction, App UI, Scroll effect
- Style / keywords: 無限捲動 載入更多 分頁 動態牆 Infinite Scroll Load More Feed Pagination 版面 頁面
- Tag: GSAP
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-21

**AI prompt (site copy format):**

```text
"Infinite Scroll" motion effect: Infinite scroll for a social feed or article list: when the user reaches the bottom of the list, a spinning loader and “Loading more…” appear; after about a second a new batch of cards is appended and fades up from below in turn (about 0.12 s apart), and the user can keep scrolling. (Implementation: an IntersectionObserver watches a sentinel element at the bottom of the list, showing the loader and requesting the next page when it enters view; new cards enter with GSAP from y:24, opacity:0, stagger)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx315">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Infinite Scroll".

### JavaScript — `FX[315]` from `site/fx.js`

```js
315(s,x){const sc=el('div','scr pg-is');const list=el('div','pg-il2');const sp=el('div','pg-ld',TL('<i></i><span>載入更多…</span>','<i></i><span>Loading more…</span>'));sc.append(list,sp);s.append(sc);let n=0;
  const add=k=>{const items=[];for(let i=0;i<k;i++){const c=el('div','pg-it');c.innerHTML=mdImg(n++)+TL('<b>貼文 #','<b>Post #')+n+'</b>';list.append(c);items.push(c)}return items};add(4);let loading=false;
  const step=()=>{const max=sc.scrollHeight-sc.clientHeight;gsap.to(sc,{scrollTop:max,duration:1.4,ease:'power1.inOut',onComplete:()=>{sp.classList.add('on');gsap.delayedCall(.9,()=>{sp.classList.remove('on');const it=add(2);gsap.from(it,{y:24,opacity:0,duration:.5,stagger:.12,ease:'power3.out'});if(n>=12){gsap.delayedCall(1.2,()=>{gsap.to(sc,{scrollTop:0,duration:.6,onComplete:()=>{list.innerHTML='';n=0;add(4);gsap.delayedCall(.6,step)}})})}else gsap.delayedCall(.9,step)})}})};
  gsap.delayedCall(.6,step)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx315` rules from `site/fx.css`

_No dedicated `.fx315` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #315
