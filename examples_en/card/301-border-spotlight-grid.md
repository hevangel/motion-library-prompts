# 301 · Border Spotlight Grid — 邊框聚光網格

As the cursor moves among cards, nearby card borders and insides light up

- Component: Card & group (`card`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, Headline & hero
- Style / keywords: 邊框 聚光 光暈 網格 功能介紹 SaaS Linear Border Spotlight Glow Grid Feature Cards 卡片 群組
- Tag: radial-gradient
- Example text: "SPEED SECURITY TEAMWORK INTEGRATIONS ANALYTICS SUPPORT" (stage background: dark)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Border Spotlight Grid" motion effect: A grid of cards in a features section, each with a thin border: as the cursor moves within the whole area, every card paints a soft glow at the cursor's position relative to itself, so the borders of cards near the cursor light up in the accent color with a faint glow inside, while cards farther away barely light up; moving between cards, the light naturally crosses the borders of neighboring cards. (CSS: the card's outer layer uses 1px padding as the border, background radial-gradient(circle at var(--x) var(--y), accent color, transparent); the inner layer another fainter radial-gradient; JS computes each card's relative coordinates on the container's mousemove and writes --x, --y)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx301">`, preview text "SPEED SECURITY TEAMWORK INTEGRATIONS ANALYTICS SUPPORT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Border Spotlight Grid".

### JavaScript — `FX[301]` from `site/fx.js`

```js
301(s,x,card){const ws=words(x);const g=el('div','abs gl cg-bs');const gr=el('div','cg-bg');const cs=[0,1,2,3,4,5].map(i=>{const c=el('div','cg-bc');c.innerHTML=TL('<div class="cg-bi"><i></i><b></b><small>滑過看看邊框光</small></div>','<div class="cg-bi"><i></i><b></b><small>Hover to see the border glow</small></div>');c.querySelector('b').textContent=ws[i%ws.length];gr.append(c);return c});g.append(gr);s.append(g);
  vpointer(g,card,(px,py)=>{const q=g.getBoundingClientRect();cs.forEach(c=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',(px-(r.left-q.left))+'px');c.style.setProperty('--y',(py-(r.top-q.top))+'px')})})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx301` rules from `site/fx.css`

_No dedicated `.fx301` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #301
