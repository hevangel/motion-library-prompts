# 053 · Parallax Columns — 直書三層

Three layers of vertical text flow together

- Component: Background (`bg`)
- Timing: Idle loop
- Tech: CSS
- Uses: Background decor
- Style / keywords: 流動背景
- Tag: Night · East Asian
- Example text: "RAIN STREET LAMP" (stage background: cream)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Parallax Columns" motion effect: Three layers of vertical text flow vertically: the back layer is small, faint and fast; the middle layer semi-transparent at medium speed; the front layer large, opaque and slow, creating depth parallax, in a serif face. A night-time East Asian feel.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx53">`, preview text "RAIN STREET LAMP". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Parallax Columns".

### JavaScript — `FX[53]` from `site/fx.js`

```js
53(s,x){[[9,'#0001',6,5],[6,'#0004',10,8],[3,'#111',16,13]].forEach(([n,c,d,f])=>{const l=el('div','lay');for(let i=0;i<n;i++){const e=el('div','col');e.innerHTML=chars(rep(x,6)).join('<br>');e.style.cssText+=`;color:${c};font-size:${f}cqw;--dur:${d+i%3}s`;if(i%2)e.style.animationDirection='reverse';l.append(e)}s.append(l)})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx53` rules from `site/fx.css`

```css
.fx53 .lay{position:absolute;inset:0;display:flex;justify-content:space-around;overflow:hidden}
.fx53 .col{align-self:flex-start;text-align:center;font-family:"Noto Serif TC",serif;font-weight:900;line-height:1;animation:mqv var(--dur) linear infinite}
@keyframes mqv{to{transform:translateY(-50%)}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #53
