# 118 · Toast Stack — 通知堆疊

Notifications pop in and stack at the bottom right, then slide away

- Component: Card & group (`card`)
- Timing: Enter, Exit
- Tech: CSS
- Uses: UI interaction, Numbers & data
- Style / keywords: 通知 提示 訊息 吐司 彈出 Toast Notification Snackbar Alert Stack
- Tag: Toast
- Example text: "CHANGES SAVED" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Toast Stack" motion effect: When an action completes, a notification pops up at the bottom right (a round check icon on the left, the message in the middle, “just now” on the right), entering from below with a springy scale; new notifications stack below and push older ones up. Up to 3 show at once; each slides out to the right and fades after about 3.4 s, and the rest move smoothly into place. (CSS + JS: the notification wrapper uses display:grid with grid-template-rows 1fr→0fr to collapse its height so the reflow is smooth; entrance uses translateY + scale keyframes; on exit add an .out class, then remove the element)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx118">`, preview text "CHANGES SAVED". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Toast Stack".

### JavaScript — `FX[118]` from `site/fx.js`

```js
118(s,x,card){const box=el('div','tst');s.append(box);const msgs=[x,TL('上傳完成','Upload complete'),TL('有 3 則新留言','3 new comments'),TL('已加入收藏','Added to favorites')];let k=0;
  const push=()=>{const t=el('div','ti');t.innerHTML=TL('<div><div class="tb"><i>✓</i><b></b><small>剛剛</small></div></div>','<div><div class="tb"><i>✓</i><b></b><small>now</small></div></div>');t.querySelector('b').textContent=msgs[k++%msgs.length];box.append(t);
    const live=[...box.querySelectorAll('.ti:not(.out)')];if(live.length>3)live[0].classList.add('out');setTimeout(()=>t.classList.add('out'),3400);setTimeout(()=>t.remove(),4000)};
  push();card._timers.push(setInterval(push,1100))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx118` rules from `site/fx.css`

_No dedicated `.fx118` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #118
