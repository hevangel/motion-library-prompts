# 113 · Spotlight Card — 光暈邊框卡片

A glow lights up card borders and insides as the cursor passes

- Component: Card & group (`card`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction
- Style / keywords: 卡片 光暈 邊框 聚光 游標 發光 Spotlight Card Glow Border Linear Vercel
- Tag: radial-gradient
- Example text: "DESIGN BUILD MARKETING" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Spotlight Card" motion effect: A row of understated cards; as the cursor moves near them, the part of each card's border closest to the cursor is lit by a glow (accent color), and a very faint glow follows the cursor inside the card too. The light only reaches near the cursor and gets darker with distance, so you can see the edges of neighboring cards lit slightly at the same time. (How: on mousemove compute the cursor position relative to each card and write --x, --y; ::before uses radial-gradient(circle at var(--x) var(--y)) with mask-composite to show only the border ring, ::after adds the inner glow)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx113">`, preview text "DESIGN BUILD MARKETING". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Spotlight Card".

### JavaScript — `FX[113]` from `site/fx.js`

```js
113(s,x,card){const l=el('div','abs gl');const w=el('div','spw');const ws=words(x);const cs=[0,1,2].map(i=>{const c=el('div','spc');c.innerHTML='<i></i><b></b><span></span><span class="s"></span>';c.querySelector('b').textContent=ws[i%ws.length];w.append(c);return c});l.append(w);s.append(l);
  vpointer(l,card,(px,py)=>cs.forEach(c=>{c.style.setProperty('--x',px-c.offsetLeft+'px');c.style.setProperty('--y',py-c.offsetTop+'px')}))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx113` rules from `site/fx.css`

_No dedicated `.fx113` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #113
