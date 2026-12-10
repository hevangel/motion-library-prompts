# 252 · Sticky Cursor — 黏性游標

The cursor snaps to a button and wraps around it while gently pulling the button

- Component: Cursor (`cursor`)
- Timing: Hover & click
- Tech: GSAP
- Uses: UI interaction, Emphasis
- Style / keywords: 黏性 吸附 磁吸 變形 包覆 導覽 Sticky Cursor Magnetic Morph Nav 游標 滑鼠
- Tag: GSAP
- Example text: "WORK ABOUT CONTACT" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Sticky Cursor" motion effect: A row of buttons in a nav bar with a small round cursor: when the cursor approaches a button, the dot is “pulled” onto it and morphs into a rounded rectangle wrapping the whole button, still shifting slightly with the mouse inside the button; the button itself is gently pulled toward the mouse and its text and background invert; moving off the button shrinks the dot back and the button springs into place. (GSAP: on mousemove check whether the cursor is within a button (with a little padding); if so tween the cursor's x/y/width/height to the button's center and size + offset × 0.12, otherwise tween back to a dot; button x/y = offset × 0.15, power3.out)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx252">`, preview text "WORK ABOUT CONTACT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Sticky Cursor".

### JavaScript — `FX[252]` from `site/fx.js`

```js
252(s,x,card){const l=el('div','abs gl cr-st');const row=el('div','cr-sr');const ws=words(x).slice(0,3);const bs=ws.map(t=>{const b=el('button','cr-sb');b.textContent=t;row.append(b);return b});const c=el('i','cr-sc');l.append(row,c);s.append(l);
  const st={x:0,y:0,w:16,h:16,r:8};let tg=st;
  vpointer(l,card,(px,py)=>{const r=l.getBoundingClientRect();let hit=null;bs.forEach(b=>{const q=b.getBoundingClientRect();const on=px>q.left-r.left-6&&px<q.right-r.left+6&&py>q.top-r.top-6&&py<q.bottom-r.top+6;b.classList.toggle('on',on);if(on)hit=q});
    if(hit){const bx=hit.left-r.left+hit.width/2,by=hit.top-r.top+hit.height/2;gsap.to(c,{x:bx+(px-bx)*.12,y:by+(py-by)*.12,width:hit.width+10,height:hit.height+10,borderRadius:99,duration:.35,ease:'power3.out',overwrite:'auto'});
      bs.forEach(b=>{if(b.classList.contains('on'))gsap.to(b,{x:(px-bx)*.15,y:(py-by)*.2,duration:.35,overwrite:'auto'});else gsap.to(b,{x:0,y:0,duration:.5,overwrite:'auto'})})}
    else{gsap.to(c,{x:px,y:py,width:16,height:16,borderRadius:99,duration:.25,ease:'power3.out',overwrite:'auto'});bs.forEach(b=>gsap.to(b,{x:0,y:0,duration:.5,overwrite:'auto'}))}});gsap.set(c,{xPercent:-50,yPercent:-50})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx252` rules from `site/fx.css`

_No dedicated `.fx252` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #252
