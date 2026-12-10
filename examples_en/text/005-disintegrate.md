# 005 · Disintegrate — 粒子消散

Text dissolves into particles

- Component: Text (`text`)
- Timing: Exit
- Tech: CSS
- Uses: Transition
- Style / keywords: 消散退場
- Tag: Vanish · Drama
- Example text: "VANISH" (stage background: dark)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Disintegrate" motion effect: Letter by letter from left to right, the text blurs, drifts up and to the right and fades out, while lots of small square particles float away around it; after it disappears it fades back in. About 3 s per loop, dramatic.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx5">`, preview text "VANISH". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Disintegrate".

### JavaScript — `FX[5]` from `site/fx.js`

```js
5(s,x){const w=el('div');w.style.position='relative';const t=split(x,18);w.append(t);for(let i=0;i<46;i++){const p=el('i','p');p.style.left=rnd(5,95)+'%';p.style.top=rnd(10,90)+'%';p.style.setProperty('--dx',rnd(5,40)+'cqw');p.style.setProperty('--dy',rnd(-25,5)+'cqw');p.style.animationDelay=(parseFloat(p.style.left)/100*.5)+'s';w.append(p)}s.append(w)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx5` rules from `site/fx.css`

```css
.fx5 .c{animation:dis 3s calc(var(--i)*.25s) infinite}
.fx5 .c:nth-child(1){color:var(--a)}
.fx5 .p{position:absolute;width:1.2cqw;height:1.2cqw;background:var(--a);opacity:0;animation:prt 3s infinite}
@keyframes dis{0%,25%{opacity:1;filter:none;transform:none}60%{opacity:0;filter:blur(6px);transform:translate(12%,-25%) scale(1.25)}85%{opacity:0;transform:none;filter:blur(6px)}100%{opacity:1;filter:none}}
@keyframes prt{0%,25%{opacity:0;transform:none}35%{opacity:1}70%{opacity:0;transform:translate(var(--dx),var(--dy))}100%{opacity:0}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #5
