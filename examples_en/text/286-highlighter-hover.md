# 286 · Highlighter Hover — 螢光筆劃記

Hovering key words in a paragraph sweeps a highlighter stroke behind them from left to right

- Component: Text (`text`)
- Timing: Hover & click
- Tech: CSS
- Uses: Emphasis
- Style / keywords: 螢光筆 標記 劃重點 highlight 重點 Highlighter Marker Hover Emphasis Text hover 懸停 滑過
- Tag: background-size
- Example text: "Good design speaks at a glance" (stage background: dark)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Highlighter Hover" motion effect: A few key words in a paragraph: on hover, a highlighter-like band with a slightly slanted edge, sitting a little below the text's midline, sweeps quickly behind them from left to right while the text color inverts to stay readable; leaving retracts it. About 0.55 s. (CSS: the mark element's background is a linear-gradient band with slanted ends, background-size transitions from 0% to 100%, with background-position set low so it looks like a hand-drawn highlighter)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx286">`, preview text "Good design speaks at a glance". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Highlighter Hover".

### JavaScript — `FX[286]` from `site/fx.js`

```js
286(s,x,card){const p=el('p','ho-hl');const ws=words(x);p.innerHTML=ws.map((t,i)=>i%2?`<mark></mark>`:'<span></span>').join(' ');[...p.children].forEach((c,i)=>c.textContent=ws[i]);s.append(p);autoHover(p,[...p.querySelectorAll('mark')],card,1100)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx286` rules from `site/fx.css`

_No dedicated `.fx286` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #286
