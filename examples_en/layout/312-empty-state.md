# 312 · Empty State — 空狀態插畫

With no results, an empty box drops and bounces, its lid pops open with a question mark, then text and a button appear

- Component: Layout & page (`layout`)
- Timing: Enter
- Tech: GSAP
- Uses: UI interaction, App UI
- Style / keywords: 空狀態 無結果 找不到 404 插畫 Empty State No Results Illustration 版面 頁面
- Tag: GSAP timeline
- Example text: "NO MATCHING EFFECTS" (stage background: dark)
- Added: 2026-10-21

**AI prompt (site copy format):**

```text
"Empty State" motion effect: An empty state for no search results or an empty list: a simple box illustration drops from above and bounces to rest, then the lid tips open from one corner and a question mark pops out and floats gently up and down; the title, description and “Browse all” button below fade up in turn; later the lid closes and the question mark disappears. Keeps a blank screen from feeling cold and guides the next step. (GSAP timeline: illustration from y:-20 ease bounce.out → lid rotation −28 back.out → question mark from scale 0 → text staggered fade-in → question mark yoyo float)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx312">`, preview text "NO MATCHING EFFECTS". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Empty State".

### JavaScript — `FX[312]` from `site/fx.js`

```js
312(s,x,card){const w=el('div','pg-em');w.innerHTML=TL('<div class="pg-il"><i class="pg-box"></i><i class="pg-lid"></i><i class="pg-q">?</i><i class="pg-sh"></i></div><b></b><p>試試換個關鍵字，或看看熱門效果</p><button>瀏覽全部</button>','<div class="pg-il"><i class="pg-box"></i><i class="pg-lid"></i><i class="pg-q">?</i><i class="pg-sh"></i></div><b></b><p>Try another keyword, or see popular effects</p><button>Browse all</button>');w.querySelector('b').textContent=x;s.append(w);
  gsap.timeline({repeat:-1,repeatDelay:1.2}).from(w.querySelector('.pg-il'),{y:-20,opacity:0,duration:.6,ease:'bounce.out'}).to(w.querySelector('.pg-lid'),{rotation:-28,y:-6,duration:.35,ease:'back.out(3)'}).from(w.querySelector('.pg-q'),{y:14,scale:0,opacity:0,duration:.45,ease:'back.out(3)'},'-=.1').from(w.querySelectorAll('b,p,button'),{y:12,opacity:0,duration:.4,stagger:.08},'-=.2').to(w.querySelector('.pg-q'),{y:-4,duration:.6,yoyo:true,repeat:3,ease:'sine.inOut'}).to(w.querySelector('.pg-lid'),{rotation:0,y:0,duration:.3},'+=.2').to(w.querySelector('.pg-q'),{opacity:0,duration:.2},'<')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx312` rules from `site/fx.css`

_No dedicated `.fx312` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #312
