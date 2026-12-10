# 059 · Text Orbit — 軌道

A word circles with depth

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Logo & brand
- Style / keywords: 3D 空間旋轉
- Tag: Logo · Headline
- Example text: "ORBIT" (stage background: acc)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Text Orbit" motion effect: The text circles along a dashed elliptical orbit, getting larger and sharper at the front and smaller and fainter at the back to show depth. About 5 s per orbit, a logo / headline feel.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage acc fx59">`, preview text "ORBIT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Text Orbit".

### JavaScript — `FX[59]` from `site/fx.js`

```js
59(s,x,card){s.append(el('div','ell'));const o=el('div','ob');o.textContent=x;s.append(o);ticks.set(card,t=>{const W=s.offsetWidth;const a=t*1.3;const sc=.55+.45*(1+Math.sin(a))/2;o.style.transform=`translate(-50%,-50%) translate(${Math.cos(a)*W*.31}px,${Math.sin(a)*W*.08}px) scale(${sc})`;o.style.opacity=.45+.55*(1+Math.sin(a))/2;o.style.zIndex=Math.sin(a)>0?3:0})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx59` rules from `site/fx.css`

```css
.fx59 .ell{position:absolute;left:50%;top:50%;width:62cqw;height:16cqw;margin:-8cqw 0 0 -31cqw;border:.3cqw dashed #1115;border-radius:50%}
.fx59 .ob{position:absolute;left:50%;top:50%;font-weight:900;font-size:13cqw;color:#111;white-space:nowrap}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #59
