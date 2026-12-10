# 217 · Infinite Card Wall — 無限捲動卡片牆

Two rows of cards move endlessly in opposite directions and pause on hover

- Component: Card & group (`card`)
- Timing: Idle loop, Hover & click
- Tech: CSS
- Uses: Background decor, Numbers & data
- Style / keywords: 跑馬燈 卡片牆 評價 客戶 Logo 牆 無限 Infinite Marquee Testimonials Logo Wall 卡片 群組
- Tag: CSS marquee
- Example text: "DESIGNER ENGINEER MARKETER FOUNDER" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Infinite Card Wall" motion effect: Two rows of testimonial or client cards loop endlessly sideways, the top row left and the bottom row right, at a slow, steady speed; hovering the card wall pauses both rows for easy reading and they resume on leaving. Good for testimonials or partner logo walls. (CSS: duplicate each row's content on one track and animate translateX(0 → -50%) linear infinite for a seamless loop, with animation-direction:reverse for the opposite row; animation-play-state:paused on :hover)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx217">`, preview text "DESIGNER ENGINEER MARKETER FOUNDER". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Infinite Card Wall".

### JavaScript — `FX[217]` from `site/fx.js`

```js
217(s,x){const ws=words(x);const w=el('div','kd-wall');for(let r=0;r<2;r++){const row=el('div','kd-row'+(r?' kd-rv':''));const tr=el('div','kd-tr');const mk=()=>ws.map((v,i)=>{const c=el('div','kd-wc');c.innerHTML='<i></i><span><b></b><em></em><em class="s"></em></span>';c.querySelector('i').style.background=GC[(i+r*2)%5];c.querySelector('b').textContent=v;return c});[...mk(),...mk()].forEach(c=>tr.append(c));row.append(tr);w.append(row)}s.append(w)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx217` rules from `site/fx.css`

_No dedicated `.fx217` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #217
