# 072 · Long Shadow — 長陰影

A long shadow turns a full circle

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Logo & brand
- Style / keywords: 質感填色
- Tag: Flat design
- Example text: "SHADOW" (stage background: dark)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Long Shadow" motion effect: The text trails a very long flat shadow whose direction keeps rotating a full circle around the text. About 7 s per rotation, flat design style.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx72">`, preview text "SHADOW". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Long Shadow".

### JavaScript — `FX[72]` from `site/fx.js`

```js
72(s,x,card){const t=T(x);s.append(t);ticks.set(card,tt=>{const a=tt*.9;const fs=parseFloat(getComputedStyle(t).fontSize)||40;const st=fs/40;let sh=[];for(let k=1;k<=34;k++)sh.push(`${(Math.cos(a)*k*st).toFixed(1)}px ${(Math.sin(a)*k*st).toFixed(1)}px 0 ${k<3?'#f47fae':'#c4527f'}`);t.style.textShadow=sh.join(',')})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx72` rules from `site/fx.css`

```css
.fx72 .t{color:#fff}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #72
