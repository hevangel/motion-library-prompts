# 210 · Split Screen Scroll — 左右分割捲動

As text scrolls on the right, the pinned image on the left switches to match

- Component: Layout & page (`layout`)
- Timing: On scroll
- Tech: GSAP
- Uses: Scroll effect, Headline & hero
- Style / keywords: 分割畫面 左右 雙欄 固定 圖片切換 說故事 Split Screen Sticky Image Scrollytelling 版面 頁面 網頁結構
- Tag: Sticky · ScrollTrigger
- Example text: "DAWN AFTERNOON NIGHT" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Split Screen Scroll" motion effect: The screen is split into two columns: the left is a pinned (sticky) large image area and the right holds scrolling text chapters; whenever a chapter on the right reaches the middle of the screen, the left image cross-fades to that chapter's image and eases from slightly enlarged back to normal size, creating a synchronized image-and-text storytelling experience. (CSS position:sticky + GSAP ScrollTrigger: each chapter start "top 55%", end "bottom 55%", onToggle switching the active class of its image on the left; images transition opacity and scale)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx210">`, preview text "DAWN AFTERNOON NIGHT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Split Screen Scroll".

### JavaScript — `FX[210]` from `site/fx.js`

```js
210(s,x){const ws=words(x).slice(0,3);const sc=el('div','scr nopad ly-sp');const P=[['#9fd3ff','#ffe1b0','#4f7a6a','#264a3f','#fff6d8'],['#ffd9c2','#c9b6ff','#7b6ca8','#3f3566','#fff6e6'],['#1b1f4a','#4a2a6b','#2c2a55','#14122e','#f4f1d0']];
  sc.innerHTML='<div class="ly-sl"><div class="ly-si"></div></div><div class="ly-sr"></div>';const si=sc.querySelector('.ly-si'),sr=sc.querySelector('.ly-sr');const ims=P.map((p,i)=>{const d=el('div','ly-im'+(i?'':' on'));d.innerHTML=scene(...p);si.append(d);return d});
  ws.forEach((v,i)=>{const sec=el('section');sec.innerHTML=`<small>0${i+1}</small><b></b><i class="ly-bl"></i><i class="ly-bl s"></i>`;sec.querySelector('b').textContent=v;sr.append(sec);ScrollTrigger.create({trigger:sec,scroller:sc,start:'top 55%',end:'bottom 55%',onToggle:t=>{if(t.isActive)ims.forEach((m,j)=>m.classList.toggle('on',j===i))}})});s.append(sc);autoScroll(sc)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx210` rules from `site/fx.css`

_No dedicated `.fx210` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #210
