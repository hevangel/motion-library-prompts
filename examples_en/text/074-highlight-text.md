# 074 · Highlight Text — 螢光筆

A highlighter sweeps behind the text

- Component: Text (`text`)
- Timing: Enter
- Tech: CSS
- Uses: Emphasis
- Style / keywords: 質感填色
- Tag: Emphasis · Explainer
- Example text: "ONE KEY LINE" (stage background: acc)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Highlight Text" motion effect: Text on a card; a highlighter stroke sweeps from left to right behind the lower half of the text, holds, then fades out. About 1 s to sweep, about 3 s per loop, for emphasis in explainers.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage acc fx74">`, preview text "ONE KEY LINE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Highlight Text".

### JavaScript — `FX[74]` from `site/fx.js`

```js
74(s,x){const p=el('div','panel');p.append(T(x,Math.min(9,64/chars(x).length)));s.append(p)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx74` rules from `site/fx.css`

```css
.fx74 .panel{background:#fff;padding:3cqw 4cqw;border-radius:1cqw}
.fx74 .t{color:#111;position:relative;z-index:1}
.fx74 .t::before{content:"";position:absolute;left:-1%;bottom:4%;height:42%;width:0;background:var(--l);z-index:-1;animation:hlt 3s infinite cubic-bezier(.6,0,.3,1)}
@keyframes hlt{0%,10%{width:0}45%,85%{width:102%}100%{width:102%;opacity:0}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #74
