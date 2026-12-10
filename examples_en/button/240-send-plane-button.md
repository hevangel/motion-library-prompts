# 240 · Send Plane Button — 紙飛機送出

Press send and a paper plane flies off as the text changes to “Sent”, then restores

- Component: Button (`button`)
- Timing: Hover & click, Switch
- Tech: GSAP
- Uses: UI interaction, App UI
- Style / keywords: 送出 紙飛機 寄出 訊息 表單 成功 Send Paper Plane Submit Button Success 按鈕
- Tag: GSAP timeline
- Example text: "SEND" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Send Plane Button" motion effect: A send button with a paper-plane icon on the left: when pressed, the button squishes and springs back, the text fades out to the right, and the plane pulls back before accelerating off to the upper right and out of the button; then the text changes to “Sent” and slides in from the left; after about 1 s the text returns to the original and the plane flies back into place from the lower left. (GSAP timeline: button scale 0.94→1, text x and opacity, the plane's keyframes up-right in x/y/rotation accelerating with power2.in, then add() to swap the text; button overflow:hidden so the plane is clipped as it leaves)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx240">`, preview text "SEND". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Send Plane Button".

### JavaScript — `FX[240]` from `site/fx.js`

```js
240(s,x,card){const b=bxBtn('bx-sd',x);b.insertAdjacentHTML('afterbegin','<svg class="bx-pl" viewBox="0 0 24 24"><path d="M3 11l18-8-7 18-3-7z M11 14l10-11"/></svg>');s.append(b);const lb=b.querySelector('span'),pl=b.querySelector('.bx-pl');let busy=false;
  const go=()=>{if(busy)return;busy=true;const tl=gsap.timeline({onComplete:()=>busy=false});
    tl.to(b,{scale:.94,duration:.1}).to(b,{scale:1,duration:.3,ease:'back.out(3)'}).to(lb,{x:'1.2em',opacity:0,duration:.25},'<')
      .to(pl,{x:'-.3em',rotation:-15,duration:.2},'<').to(pl,{keyframes:[{x:'4em',y:'-1.4em',rotation:20,duration:.35,ease:'power2.in'},{opacity:0,duration:.05}]})
      .add(()=>lb.textContent=TL('已送出','Sent')).fromTo(lb,{x:'-1em',opacity:0},{x:0,opacity:1,duration:.3,ease:'back.out(2)'}).set(pl,{x:'-3em',y:'1em',rotation:0,opacity:0})
      .add(()=>{},'+=1.1').to(lb,{opacity:0,duration:.2}).add(()=>lb.textContent=x).to(lb,{opacity:1,duration:.2}).to(pl,{x:0,y:0,opacity:1,duration:.4,ease:'power3.out'},'<')};
  b.addEventListener('click',go);bxDemo(b,card,go,3600)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx240` rules from `site/fx.css`

_No dedicated `.fx240` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #240
