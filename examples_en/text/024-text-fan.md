# 024 · Text Fan — 文字扇

One character fans out

- Component: Text (`text`)
- Timing: Enter
- Tech: CSS
- Uses: Logo & brand, Headline & hero
- Style / keywords: 3D 空間旋轉
- Tag: Japanese · Entrance
- Example text: "A" (stage background: dark — fixed text)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Text Fan" motion effect: The same character is copied 7 times and stacked, then fans out around a pivot below the character, holds, and folds back. The middle copy is opaque and the others semi-transparent. About 3 s per loop, a Japanese-style entrance.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx24">`, preview text "A". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Text Fan".

### JavaScript — `FX[24]` from `site/fx.js`

```js
24(s,x){const w=el('div','w');const ch=chars(x)[0];for(let i=0;i<7;i++){const sp=el('span');sp.textContent=ch;sp.style.setProperty('--a2',(i-3)*24+'deg');sp.style.opacity=i===3?1:.45+Math.abs(3-i)*-.08+.25;if(i!==3)sp.style.color='var(--a)';sp.style.zIndex=i===3?2:1;w.append(sp)}s.append(w)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx24` rules from `site/fx.css`

```css
.fx24 .w{position:relative;width:1px;height:1px}
.fx24 .w span{position:absolute;left:0;top:0;font-weight:900;font-size:17cqw;line-height:1;transform-origin:50% 140%;translate:-50% -60%;animation:fan 3s ease-in-out infinite;color:#fff}
@keyframes fan{0%,12%{transform:rotate(0)}45%,80%{transform:rotate(var(--a2))}100%{transform:rotate(0)}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #24
