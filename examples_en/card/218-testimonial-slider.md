# 218 · Testimonial Slider — 評論輪播

The quote fades up to the next one as avatars switch and a progress bar times it

- Component: Card & group (`card`)
- Timing: Switch, Idle loop
- Tech: GSAP
- Uses: UI interaction, Numbers & data
- Style / keywords: 評論 推薦 客戶見證 輪播 引言 Testimonial Review Quote Slider Carousel 卡片 群組
- Tag: GSAP
- Example text: "EMMA DAVID SOPHIE" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Testimonial Slider" motion effect: A testimonial carousel: a large quote with attribution in the middle, with a row of round avatars and a progress bar below; about every 2.6 s the current quote fades out upward and the next fades in sliding up, the matching avatar grows with a ring while the others shrink and fade, and the progress bar refills from 0 as a timer; clicking an avatar switches straight to that quote. (GSAP: old and new quotes each tween y and opacity; progress bar scaleX 0→1, ease none, with the same duration as the autoplay interval)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx218">`, preview text "EMMA DAVID SOPHIE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Testimonial Slider".

### JavaScript — `FX[218]` from `site/fx.js`

```js
218(s,x,card){const Q=[TL('用了之後，整個團隊的溝通效率都提升了。','Our whole team communicates better since we started using it.'),TL('介面直覺又好看，客戶一看就懂。','Intuitive and beautiful. Clients get it at a glance.'),TL('終於找到一個不用教就會用的工具！','Finally, a tool nobody needs training for!')];const ws=words(x);const w=el('div','kd-ts');w.innerHTML='<div class="kd-q"></div><div class="kd-av"></div><div class="kd-pb"><i></i></div>';const q=w.querySelector('.kd-q'),av=w.querySelector('.kd-av'),pb=w.querySelector('.kd-pb i');
  const as=Q.map((_,i)=>{const a=el('button','kd-a');a.style.background=GC[i+1];a.setAttribute('aria-label',ws[i%ws.length]);av.append(a);return a});s.append(w);let cur=-1,real=0;
  const go=i=>{cur=i;const old=q.firstChild;const n=el('div','kd-qi');n.innerHTML='<p></p><b></b>';n.querySelector('p').textContent='「'+Q[i]+'」';n.querySelector('b').textContent='— '+ws[i%ws.length];q.append(n);if(old)gsap.to(old,{y:-14,opacity:0,duration:.35,onComplete:()=>old.remove()});gsap.fromTo(n,{y:14,opacity:0},{y:0,opacity:1,duration:.5,delay:.15,ease:'power3.out'});as.forEach((a,j)=>a.classList.toggle('on',j===i));gsap.fromTo(pb,{scaleX:0},{scaleX:1,duration:2.6,ease:'none',overwrite:true})};
  as.forEach((a,i)=>a.onclick=()=>{real=Date.now();go(i)});go(0);card._timers.push(setInterval(()=>{if(Date.now()-real>4000)go((cur+1)%Q.length)},2600))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx218` rules from `site/fx.css`

_No dedicated `.fx218` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #218
