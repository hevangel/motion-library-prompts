# 085 · Magnetic Letters — 磁力文字

Letters are pushed away as the cursor nears

- Component: Text (`text`)
- Timing: Hover & click
- Tech: GSAP
- Uses: UI interaction, Logo & brand
- Style / keywords: 
- Tag: quickTo
- Example text: "COME CLOSER" (stage background: cream)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Magnetic Letters" motion effect: When the cursor approaches the text, nearby letters are pushed outward and switch to the accent color, the closer the cursor the farther they move; when the cursor leaves they glide smoothly back. (GSAP: SplitText chars, each letter's x/y driven by gsap.quickTo, push force based on cursor distance)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx85">`, preview text "COME CLOSER". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Magnetic Letters".

### JavaScript — `FX[85]` from `site/fx.js`

```js
85(s,x){const l=layer(s);const t=T(x);l.append(t);const sp=SplitText.create(t,{type:'chars'});
  const qs=sp.chars.map(c=>({c,x:gsap.quickTo(c,'x',{duration:.5,ease:'power3.out'}),y:gsap.quickTo(c,'y',{duration:.5,ease:'power3.out'})}));
  pointer(l,(px,py)=>{const r=l.getBoundingClientRect();const R=r.width*.22;qs.forEach(q=>{const b=q.c.getBoundingClientRect();const cx=b.left+b.width/2-r.left-gsap.getProperty(q.c,'x'),cy=b.top+b.height/2-r.top-gsap.getProperty(q.c,'y');const dx=cx-px,dy=cy-py,d=Math.hypot(dx,dy)||1,f=Math.max(0,1-d/R);q.x(dx/d*f*R*.7);q.y(dy/d*f*R*.7);q.c.style.color=f>.15?'var(--a)':''})})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx85` rules from `site/fx.css`

_No dedicated `.fx85` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #85
