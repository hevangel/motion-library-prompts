# 297 · Echo Stack — 殘影堆疊

Outlined copies stacked behind the text fan out diagonally and pull back

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Headline & hero, Emphasis
- Style / keywords: 殘影 堆疊 複製 空心 立體 迴聲 Echo Stack Outline Layers Repeat Text 文字 標題 動態文字
- Tag: CSS keyframes
- Example text: "ECHO" (stage background: dark)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Echo Stack" motion effect: A bold big headline with 5 outlined copies of the same text stacked behind it, each farther layer fainter; during the animation the copies fan out diagonally up and to the right in sequence (about 0.06 s apart), leaving echo- or staircase-like afterimages, hold briefly, then pull back to overlap the original, looping. (CSS: several spans stacked in one grid cell, using a CSS variable --i to compute translate distance, outline opacity and animation-delay; -webkit-text-stroke for the outlines)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx297">`, preview text "ECHO". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Echo Stack".

### JavaScript — `FX[297]` from `site/fx.js`

```js
297(s,x){const w=el('div','tx-ec');w.style.fontSize=Math.min(14,60/chars(x).length)+'cqw';for(let i=0;i<6;i++){const d=el('span');d.textContent=x;d.style.setProperty('--i',i);w.append(d)}s.append(w)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx297` rules from `site/fx.css`

_No dedicated `.fx297` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #297
