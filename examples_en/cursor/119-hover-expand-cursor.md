# 119 · Hover Expand Cursor — 懸停放大游標

A small dot cursor grows into a labeled circle over work

- Component: Cursor (`cursor`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction
- Style / keywords: 游標 自訂游標 放大 懸停 VIEW 查看 Custom Cursor Hover Expand Portfolio
- Tag: Custom cursor
- Example text: "VIEW" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Hover Expand Cursor" motion effect: The system cursor is hidden and a small dot follows the mouse instead (with a slight lag); when the cursor moves over a portfolio thumbnail, the dot smoothly grows into a circle about 3× larger with hint text such as “VIEW” in the middle, and the work itself scales down slightly in response; leaving the work shrinks it back to a dot and fades the text. The grow takes about 0.35 s, ease-out. (How: cursor:none on the container; the custom cursor is position:fixed and follows mousemove with transform; add a class on hover targets so the inner circle scales 0.16→1 and the text opacity 0→1; disable this on touch devices)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx119">`, preview text "VIEW". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Hover Expand Cursor".

### JavaScript — `FX[119]` from `site/fx.js`

```js
119(s,x,card){const l=el('div','abs gl cz');const row=el('div','czr');const ts=[0,1,2].map(i=>{const t=el('div','czt');t.style.background=`linear-gradient(135deg,${GC[i]},${GC[i+1]})`;row.append(t);return t});
  const c=el('div','cx');const cb=el('div','cb');const lb=el('span');lb.textContent=x;cb.append(lb);c.append(cb);l.append(row,c);s.append(l);
  vpointer(l,card,(px,py)=>{c.style.transform=`translate(${px}px,${py}px)`;let on=false;ts.forEach(t=>{const h=px>=t.offsetLeft&&px<=t.offsetLeft+t.offsetWidth&&py>=t.offsetTop&&py<=t.offsetTop+t.offsetHeight;t.classList.toggle('hv',h);on=on||h});c.classList.toggle('big',on)})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx119` rules from `site/fx.css`

_No dedicated `.fx119` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #119
