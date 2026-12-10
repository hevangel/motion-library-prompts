# 069 · Outline Text — 空心字

Outlined text fills in line by line

- Component: Background (`bg`)
- Timing: Idle loop
- Tech: CSS
- Uses: Background decor
- Style / keywords: 流動背景
- Tag: Texture · MV
- Example text: "STORM" (stage background: dark)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Outline Text" motion effect: The screen is covered in rows of repeated outlined text, each row drifting slowly in a different direction; from top to bottom, rows fill in with color one at a time and then go back to outlines. About 3.2 s per loop, a textured music-video feel.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx69">`, preview text "STORM". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Outline Text".

### JavaScript — `FX[69]` from `site/fx.js`

```js
69(s,x){const r=el('div','rows');for(let i=0;i<5;i++){const m=mqRow(rep(x+'・',6),11,10+i*2,i%2);m.className+=' row';m.style.setProperty('--i',i);r.append(m)}s.append(r)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx69` rules from `site/fx.css`

```css
.fx69 .rows{position:absolute;inset:-4% 0;display:flex;flex-direction:column;justify-content:space-between}
.fx69 .row{font-weight:900;font-size:11cqw;line-height:1.05;-webkit-text-stroke:.25cqw var(--a);color:transparent;animation:ofill 3.2s calc(var(--i)*.35s) infinite}
@keyframes ofill{0%,8%{color:transparent}18%,60%{color:var(--a)}72%,100%{color:transparent}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #69
