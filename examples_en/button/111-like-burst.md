# 111 · Like Burst — 愛心按讚爆開

Tapping the heart pops it with dots and a ring

- Component: Button (`button`)
- Timing: Hover & click, Enter
- Tech: CSS
- Uses: UI interaction
- Style / keywords: 按鈕 按讚 喜歡 愛心 點擊 回饋 微互動 Like Heart Burst Micro-interaction Twitter
- Tag: CSS keyframes
- Example text: "LIKE" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Like Burst" motion effect: When the “Like” button is tapped, the outlined heart instantly fills and springs up from small to large, while 8 small dots shoot outward around it and a ring expands and vanishes, and the number next to it goes up by 1; tapping again un-likes it, the heart goes back to an outline and the number goes down by 1. About 0.5 s, springy feedback. (CSS: toggle an .on class; the heart uses scale bounce keyframes, the dots fly out with rotate(var(--r)) translateY while shrinking and fading, the ring uses scale + opacity; remove the class and force a reflow before replaying)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx111">`, preview text "LIKE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Like Burst".

### JavaScript — `FX[111]` from `site/fx.js`

```js
111(s,x,card){const b=el('button','like');b.innerHTML='<span class="hw"><i class="ring"></i>'+[...Array(8)].map((_,i)=>`<i class="p" style="--r:${i*45}deg"></i>`).join('')+'<svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg></span><span class="lt"></span><span class="ct">128</span>';
  b.querySelector('.lt').textContent=x;s.append(b);const ct=b.querySelector('.ct');let real=false;
  const tog=()=>{const on=!b.classList.contains('on');b.classList.remove('on');void b.offsetWidth;b.classList.toggle('on',on);ct.textContent=on?129:128};
  b.onclick=tog;b.addEventListener('pointerenter',()=>real=true);b.addEventListener('pointerleave',()=>real=false);card._timers.push(setInterval(()=>{if(!real)tog()},1600))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx111` rules from `site/fx.css`

_No dedicated `.fx111` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #111
