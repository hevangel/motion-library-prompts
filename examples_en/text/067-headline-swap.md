# 067 · Headline Swap — 標題切換

News headlines replace one another

- Component: Text (`text`)
- Timing: Switch
- Tech: CSS
- Uses: Numbers & data, Transition
- Style / keywords: 文字切換
- Tag: Breaking · Explainer
- Example text: "FREE TONIGHT 3-DAYS" (stage background: acc)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Headline Swap" motion effect: A fixed “Breaking” label sits on the left; in the box on the right, headlines slide in from below while the old one slides out the top, one after another. About 1.6 s per headline.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage acc fx67">`, preview text "FREE TONIGHT 3-DAYS". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Headline Swap".

### JavaScript — `FX[67]` from `site/fx.js`

```js
67(s,x,card){const w=el('div','w');w.innerHTML=TL('<div class="lab">快訊</div>','<div class="lab">NEWS</div>');const box=el('div','box');w.append(box);s.append(w);const ws=words(x);let i=0;const show=()=>{box.querySelector('.hl:not(.out)')?.classList.add('out');const h=el('div','hl');h.textContent=ws[i++%ws.length];box.append(h);setTimeout(()=>{box.querySelectorAll('.out').forEach(o=>o.remove())},500)};show();card._timers.push(setInterval(show,1600))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx67` rules from `site/fx.css`

```css
.fx67 .w{display:flex;align-items:stretch;width:84%;height:22cqw}
.fx67 .lab{background:#fff;color:#111;font-weight:900;font-size:8cqw;display:grid;place-items:center;padding:0 3cqw}
.fx67 .box{flex:1;background:#2b2b2b;position:relative;overflow:hidden}
.fx67 .hl{position:absolute;inset:0;display:flex;align-items:center;padding-left:3cqw;font-weight:900;font-size:8.5cqw;color:var(--a);animation:hl .55s both cubic-bezier(.2,.9,.3,1)}
.fx67 .hl.out{animation:hlo .4s both}
@keyframes hl{from{transform:translateY(100%)}to{transform:none}}
@keyframes hlo{to{transform:translateY(-100%)}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #67
