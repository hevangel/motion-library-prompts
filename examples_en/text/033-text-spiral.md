# 033 · Text Spiral — 文字漩渦

Text spins along a spiral

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Background decor, Transition
- Style / keywords: 3D 空間旋轉
- Tag: Fantasy · Pull-in
- Example text: "SPIRAL" (stage background: dark)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Text Spiral" motion effect: Text is laid out along a spiral, small at the center and growing larger outward; the whole spiral keeps rotating while the letters' opacity pulses in turn. About 9 s per rotation, a fantasy feel of being drawn in.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx33">`, preview text "SPIRAL". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Text Spiral".

### JavaScript — `FX[33]` from `site/fx.js`

```js
33(s,x){const sp=el('div','sp');const cs=chars(x);for(let i=0;i<46;i++){const e=el('span');e.textContent=cs[i%cs.length];const a=i*.48,r=2.5+i*.85;e.style.fontSize=(1.6+i*.09)+'cqw';e.style.transform=`rotate(${a}rad) translate(${r}cqw,0) rotate(90deg)`;e.style.color=i%3?'#fff':'var(--a)';e.style.animationDelay=(-i*.15)+'s';sp.append(e)}s.append(sp)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx33` rules from `site/fx.css`

```css
.fx33 .sp{position:absolute;left:50%;top:50%;width:0;height:0;animation:spin 9s linear infinite}
.fx33 .sp span{position:absolute;left:0;top:0;font-weight:900;transform-origin:0 0;line-height:1;animation:sin 9s linear infinite}
@keyframes sin{0%,100%{opacity:.35}50%{opacity:1}}
@keyframes spin{to{transform:rotate(360deg)}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #33
