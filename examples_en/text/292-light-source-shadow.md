# 292 · Light Source Shadow — 光源投影字

The cursor is a lamp, and the text's long shadow always points away from it

- Component: Text (`text`)
- Timing: Hover & click
- Tech: CSS
- Uses: Headline & hero, Emphasis
- Style / keywords: 光源 投影 陰影 長陰影 立體 游標 Light Source Long Shadow Cursor 3D Text 文字 標題 動態文字
- Tag: text-shadow
- Example text: "SHADOW" (stage background: dark)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Light Source Shadow" motion effect: A big headline in the area with a small glowing light source at the cursor: behind the text, a long shadow made of many layers always extends away from the cursor, with farther layers fainter; as the cursor moves, the shadow's direction turns instantly, as if a light were circling the text. (JS: on mousemove compute the direction vector from the text center to the cursor and generate 18 text-shadow layers, each offset = direction × layer number, with color fading by layer)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx292">`, preview text "SHADOW". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Light Source Shadow".

### JavaScript — `FX[292]` from `site/fx.js`

```js
292(s,x,card){const l=el('div','abs gl tx-ls');const t=T(x,Math.min(15,64/chars(x).length));const sun=el('i','tx-sun');l.append(t,sun);s.append(l);
  vpointer(l,card,(px,py)=>{const W=l.offsetWidth,H=l.offsetHeight,dx=(W/2-px)/W,dy=(H/2-py)/H,n=18,sh=[];for(let i=1;i<=n;i++)sh.push(`${(dx*i*1.4).toFixed(1)}px ${(dy*i*1.4).toFixed(1)}px 0 color-mix(in srgb,var(--a) ${Math.round(100-i/n*85)}%,#15161a)`);t.style.textShadow=sh.join(',');sun.style.transform=`translate(${px}px,${py}px)`})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx292` rules from `site/fx.css`

_No dedicated `.fx292` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #292
