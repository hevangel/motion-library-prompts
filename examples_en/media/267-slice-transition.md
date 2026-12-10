# 267 · Slice Transition — 切片轉場

The image is cut into strips that slide away up and down to reveal the next one

- Component: Image & media (`media`)
- Timing: Switch, Idle loop
- Tech: GSAP
- Uses: Transition, Headline & hero
- Style / keywords: 切片 直條 轉場 換圖 百葉窗 Slice Strips Image Transition Slideshow Venetian 圖片 媒體
- Tag: GSAP stagger
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Slice Transition" motion effect: A carousel transition: the current image is cut into 6 equal vertical strips; on switching, the strips slide off the screen in sequence (about 0.06 s apart), alternating up and down, revealing the next image underneath, which slowly eases from 1.15× back to normal size. (Implementation: each strip is an overflow:hidden container holding the same image shifted left by strip width × index so they piece together into one image; GSAP tweens all strips yPercent ±110 with stagger 0.06, power3.in)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx267">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Slice Transition".

### JavaScript — `FX[267]` from `site/fx.js`

```js
267(s,x,card){const N=6;const w=el('div','md-sl');const mk=p=>{const l=el('div','md-sll');for(let i=0;i<N;i++){const sl=el('div','md-slc');sl.innerHTML=mdImg(p);sl.style.setProperty('--i',i);sl.style.setProperty('--n',N);l.append(sl)}return l};let p=0;let top=mk(0);w.append(top);s.append(w);let busy=false;
  const next=()=>{if(busy)return;busy=true;p=(p+1)%4;const nw=mk(p);w.prepend(nw);gsap.to(top.children,{yPercent:i=>i%2?110:-110,duration:.7,ease:'power3.in',stagger:.06,onComplete:()=>{top.remove();top=nw;busy=false}});gsap.from(nw.children,{scale:1.15,duration:1.2,ease:'power2.out'})};
  w.onclick=next;card._timers.push(setInterval(next,2600))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx267` rules from `site/fx.css`

_No dedicated `.fx267` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #267
