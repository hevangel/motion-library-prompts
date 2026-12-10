# 339 · Hamburger Icon Morphs — 漢堡圖示變形

Four ways the three lines can morph: spin into an X, fold into a back arrow, slide out for an X, or collapse into one line; click to toggle

- Component: Button (`button`)
- Timing: Switch, Hover & click
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 漢堡選單 漢堡圖示 選單按鈕 三條線 變形 叉叉 關閉 返回箭頭 微互動 Hamburger Menu Icon Morph Toggle Close X Back Arrow Micro Interaction
- Tag: Hamburger · Icon
- Example text: "Menu Icons" (stage background: dark)
- Added: 2026-11-23

**AI prompt (site copy format):**

```text
"Hamburger Icon Morphs" motion effect: A row of four round hamburger menu buttons, each with a small caption below; click to toggle open (the button fill switches to the accent color and the lines turn dark), click again to go back to three lines. Four morphs: ① Spin to X: the whole icon turns half a circle with overshoot while the top and bottom lines meet in the middle as an × and the middle line shrinks away; ② Back arrow: the top and bottom lines pivot on their left ends, fold toward the middle and shrink to half length, forming a ← with the middle line, while the whole icon spins once; ③ Slide swap: the three lines slide out to the right one after another, then two diagonal lines slide in from the left in turn to form an ×, reversing on close; ④ Collapse: the top and bottom lines spring into the middle and the three merge into one slightly shorter line. Hovering a closed button shortens the middle line. When idle, each button demonstrates in turn. (CSS: each line is position:absolute and morphs with translateY + rotate; transitions use cubic-bezier(.68,−.55,.27,1.55) for overshoot; ③ uses overflow:hidden and a different transition-delay per line)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx339">`, preview text "Menu Icons". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Hamburger Icon Morphs".

### JavaScript — `FX[339]` from `site/fx.js`

```js
339(s,x,card){const V=[['a',TL('旋轉叉叉','Spin to X')],['b',TL('返回箭頭','Back arrow')],['c',TL('滑出換線','Slide swap')],['d',TL('收成一線','Collapse')]];
  const w=el('div','hm'),h=el('div','hm-h'),row=el('div','hm-r');h.textContent=x;
  const B=V.map(([k,n])=>{const c=el('div','hm-c'),b=el('button','hm-b hv-'+k,'<span class="hm-i"><i class="l1"></i><i class="l2"></i><i class="l3"></i>'+(k==='c'?'<i class="x1"></i><i class="x2"></i>':'')+'</span>'),lb=el('small');
    lb.textContent=n;b.setAttribute('aria-label',n);c.append(b,lb);row.append(c);return b});
  w.append(h,row);s.append(w);let act=-1e9,nx=performance.now()/1000+1,k=0;
  B.forEach(b=>b.addEventListener('click',()=>{act=performance.now();b.classList.toggle('on')}));
  ticks.set(card,t=>{if(performance.now()-act<3000||t<nx)return;B[k%4].classList.toggle('on');k++;nx=t+(k%4?.7:1.6)})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx339` rules from `site/fx.css`

```css
.fx339 .hm{display:flex;flex-direction:column;align-items:center;gap:3cqw;margin-top:4cqw}
.fx339 .hm-h{font-size:1.4cqw;letter-spacing:.3em;text-transform:uppercase;opacity:.5}
.fx339 .hm-r{display:flex;gap:4cqw}
.fx339 .hm-c{display:flex;flex-direction:column;align-items:center;gap:1.6cqw}
.fx339 .hm-c small{font-size:1.25cqw;opacity:.6;white-space:nowrap}
.fx339 .hm-b{width:12cqw;height:12cqw;border-radius:50%;border:0;padding:0;cursor:pointer;display:grid;place-items:center;color:#fff;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 .12cqw rgba(255,255,255,.12);transition:background .35s,color .35s,transform .2s}
.fx339 .hm-b:hover{background:rgba(255,255,255,.13)}
.fx339 .hm-b:active{transform:scale(.94)}
.fx339 .hm-b.on{background:var(--a);color:#111}
.fx339 .hm-i{position:relative;display:block;width:5cqw;height:3.6cqw;transition:transform .6s cubic-bezier(.68,-.55,.27,1.55)}
.fx339 .hm-i i{position:absolute;left:0;width:100%;height:.5cqw;border-radius:99px;background:currentColor;transition:transform .45s cubic-bezier(.6,0,.2,1),opacity .3s}
.fx339 .l1{top:0}
.fx339 .l2{top:1.55cqw}
.fx339 .l3{top:3.1cqw}
.fx339 .hm-b:not(.on):hover .l2{transform:scaleX(.6)}
.fx339 .hv-a.on .hm-i{transform:rotate(180deg)}
.fx339 .hv-a.on .l1{transform:translateY(1.55cqw) rotate(45deg)}
.fx339 .hv-a.on .l2{transform:scaleX(0);opacity:0}
.fx339 .hv-a.on .l3{transform:translateY(-1.55cqw) rotate(-45deg)}
.fx339 .hv-b .hm-i i{transform-origin:0 50%}
.fx339 .hv-b.on .hm-i{transform:rotate(360deg)}
.fx339 .hv-b.on .l1{transform:translateY(1.55cqw) rotate(-40deg) scaleX(.55)}
.fx339 .hv-b.on .l3{transform:translateY(-1.55cqw) rotate(40deg) scaleX(.55)}
.fx339 .hv-c .hm-i{overflow:hidden}
.fx339 .hv-c .x1,.fx339 .hv-c .x2{top:1.55cqw}
.fx339 .hv-c .x1{transform:translateX(-170%) rotate(45deg)}
.fx339 .hv-c .x2{transform:translateX(-170%) rotate(-45deg)}
.fx339 .hv-c .l1{transition-delay:.2s}
.fx339 .hv-c .l2{transition-delay:.26s}
.fx339 .hv-c .l3{transition-delay:.32s}
.fx339 .hv-c .x2{transition-delay:.06s}
.fx339 .hv-c.on .l1,.fx339 .hv-c.on .l2,.fx339 .hv-c.on .l3{transform:translateX(170%)}
.fx339 .hv-c.on .l1{transition-delay:0s}
.fx339 .hv-c.on .l2{transition-delay:.06s}
.fx339 .hv-c.on .l3{transition-delay:.12s}
.fx339 .hv-c.on .x1{transform:translateX(0) rotate(45deg);transition-delay:.24s}
.fx339 .hv-c.on .x2{transform:translateX(0) rotate(-45deg);transition-delay:.3s}
.fx339 .hv-d .hm-i i{transition:transform .55s cubic-bezier(.68,-.55,.27,1.55)}
.fx339 .hv-d.on .l1{transform:translateY(1.55cqw) scaleX(.7)}
.fx339 .hv-d.on .l2{transform:scaleX(.7)}
.fx339 .hv-d.on .l3{transform:translateY(-1.55cqw) scaleX(.7)}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #339
