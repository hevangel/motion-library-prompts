# 214 · Stack Fan Out — 疊卡散開

A slightly messy stack of cards fans out into a row on hover

- Component: Card & group (`card`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, Headline & hero
- Style / keywords: 疊卡 散開 扇形 展開 作品集 Stack Spread Fan Cards Hover 卡片 群組
- Tag: CSS hover
- Example text: "PLAN DESIGN BUILD TEST LAUNCH" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Stack Fan Out" motion effect: Five cards in a stack, each tilted at a slightly different angle; when the mouse moves over the stack, the cards fan out left and right from the middle card into a row (outer cards at bigger angles and drooping slightly) with a springy bounce; leaving gathers them back into a stack. About 0.6 s. (CSS: each card uses a CSS variable --i (-2 to 2) to compute translateX, rotate and translateY, with bigger factors on hover, transition cubic-bezier(.3,1.3,.5,1))
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx214">`, preview text "PLAN DESIGN BUILD TEST LAUNCH". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Stack Fan Out".

### JavaScript — `FX[214]` from `site/fx.js`

```js
214(s,x,card){const ws=words(x);const w=el('div','kd-st');const cs=[...Array(5)].map((_,i)=>{const c=el('div','kd-sk');c.style.setProperty('--i',i-2);c.style.background=`linear-gradient(160deg,${GC[i%5]},${GC[(i+2)%5]})`;c.innerHTML='<b></b>';c.querySelector('b').textContent=ws[i%ws.length];w.append(c);return c});s.append(w);autoHover(w,[w],card,1500)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx214` rules from `site/fx.css`

_No dedicated `.fx214` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #214
