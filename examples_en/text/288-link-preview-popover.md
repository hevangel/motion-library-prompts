# 288 · Link Preview Popover — 連結預覽卡

Hovering a link in an article pops up a small card previewing the linked page

- Component: Text (`text`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction
- Style / keywords: 連結 預覽 彈出 小卡 popover tooltip 超連結 Link Preview Hover Card Wiki hover 懸停 滑過
- Tag: :has()
- Example text: "Hannah" (stage background: dark)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Link Preview Popover" motion effect: An underlined link in an article paragraph: on hover (or keyboard focus) a small preview card springs up right above it, with the linked page's thumbnail, title and URL, growing and rising from slightly smaller, lower and transparent; leaving shrinks and fades it. Good for external links on blogs, wikis or portfolios. (CSS: the preview card is absolutely positioned above the link with transform-origin at the bottom center, scale .9 + translateY → none, transition cubic-bezier(.3,1.4,.5,1); triggered by :has(a:hover) or :focus-within)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx288">`, preview text "Hannah". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Link Preview Popover".

### JavaScript — `FX[288]` from `site/fx.js`

```js
288(s,x,card){const p=el('p','ho-lp');p.innerHTML=TL('推薦你看看 <a class="ho-a" href="https://portfolio.kittenjam.com/" target="_blank" rel="noopener"></a> 的作品，<br>每一件都很細緻。<span class="ho-pv">','Check out <a class="ho-a" href="https://portfolio.kittenjam.com/" target="_blank" rel="noopener"></a>’s work,<br>every piece is carefully crafted.<span class="ho-pv">')+mdImg(3)+'<b></b><small>portfolio.kittenjam.com</small></span>';p.querySelector('.ho-a').textContent=x;p.querySelector('.ho-pv b').textContent=x+TL(' 作品集',' portfolio');s.append(p);autoHover(p,[p.querySelector('.ho-a')],card,1700)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx288` rules from `site/fx.css`

_No dedicated `.fx288` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #288
