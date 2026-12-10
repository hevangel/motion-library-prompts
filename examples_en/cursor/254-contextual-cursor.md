# 254 · Contextual Cursor — 情境標籤游標

Over different content the cursor becomes a big labeled circle for that action, like Play, View or Drag

- Component: Cursor (`cursor`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, Headline & hero
- Style / keywords: 情境 標籤 游標 播放 查看 拖曳 作品集 Contextual Label Cursor View Play Drag Portfolio 游標 滑鼠
- Tag: JS + CSS
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Contextual Cursor" motion effect: A portfolio card area where the cursor is normally a small dot; over different types of content it springs up into a large solid circle with a matching icon in the middle and an action label floating below, e.g. “▶ Play” on videos, “↗ View” on work, “⇆ Drag” on carousels; leaving the content shrinks it back to a dot. (JS: each block sets its text and icon with a data-cursor attribute, mousemove detects the current block and updates the cursor; CSS: the big circle scales 0 → 1 with cubic-bezier(.3,1.5,.5,1), the label fades in moving up)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx254">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Contextual Cursor".

### JavaScript — `FX[254]` from `site/fx.js`

```js
254(s,x,card){const l=el('div','abs gl cr-ct');const g=el('div','cr-cg');const K=[[TL('播放','Play'),'▶'],[TL('查看','View'),'↗'],[TL('拖曳','Drag'),'⇆']];const it=K.map(([lb,ic],i)=>{const d=el('div','cr-ci');d.dataset.lb=lb;d.dataset.ic=ic;d.style.background=`linear-gradient(135deg,${GC[i]},${GC[(i+2)%5]})`;g.append(d);return d});
  const c=el('div','cr-cc');c.innerHTML='<b></b><span></span>';l.append(g,c);s.append(l);const [ib,sp]=[c.querySelector('b'),c.querySelector('span')];
  vpointer(l,card,(px,py)=>{const r=l.getBoundingClientRect();c.style.transform=`translate(${px}px,${py}px)`;let hit=null;it.forEach(d=>{const q=d.getBoundingClientRect();if(px>q.left-r.left&&px<q.right-r.left&&py>q.top-r.top&&py<q.bottom-r.top)hit=d});
    c.classList.toggle('on',!!hit);if(hit&&sp.textContent!==hit.dataset.lb){sp.textContent=hit.dataset.lb;ib.textContent=hit.dataset.ic}})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx254` rules from `site/fx.css`

_No dedicated `.fx254` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #254
