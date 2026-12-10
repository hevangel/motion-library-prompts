# 296 · Chat Message Pop — 聊天訊息出現

The other side shows typing dots, which turn into a message, then your reply pops in

- Component: Text (`text`)
- Timing: Enter, Idle loop
- Tech: GSAP
- Uses: App UI, UI interaction
- Style / keywords: 聊天 訊息 對話框 泡泡 輸入中 打字中 客服 Chat Bubble Typing Indicator Message Pop 文字 標題 動態文字
- Tag: GSAP timeline
- Example text: "Yes! Ask away 😊" (stage background: dark)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Chat Message Pop" motion effect: A simulated chat interface: on the left the other person's bubble appears first with three dots bouncing in turn (typing…); after about 1.4 s the bubble turns into a message (e.g. “Hi, quick question~”) with a small bounce; then your reply bubble pops in on the right in the accent color (growing from its bottom-right corner); after a pause they slide up and fade together, then start over. (GSAP timeline: bubbles scale 0 → 1 with transform-origin at the bubble's tail corner, ease back.out; the three dots use CSS keyframes staggered by animation-delay)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx296">`, preview text "Yes! Ask away 😊". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Chat Message Pop".

### JavaScript — `FX[296]` from `site/fx.js`

```js
296(s,x){const w=el('div','tx-ch');w.innerHTML='<div class="tx-b them"></div><div class="tx-b me"></div>';const me=w.querySelector('.me'),ty=w.querySelector('.them');me.textContent=x;s.append(w);
  const reset=()=>{ty.classList.remove('msg');ty.innerHTML='<i></i><i></i><i></i>';gsap.set([ty,me],{y:0,opacity:1});gsap.set(me,{scale:0,opacity:0})};reset();
  gsap.timeline({repeat:-1,repeatDelay:.6}).call(reset).fromTo(ty,{scale:0},{scale:1,transformOrigin:'0% 100%',duration:.35,ease:'back.out(2)'})
    .call(()=>{ty.classList.add('msg');ty.textContent=TL('在嗎？想問一下～','Hi, quick question~')},null,'+=1.4').fromTo(ty,{scale:.85},{scale:1,duration:.3,ease:'back.out(3)'})
    .fromTo(me,{scale:0,opacity:0},{scale:1,opacity:1,transformOrigin:'100% 100%',duration:.4,ease:'back.out(2)',immediateRender:false},'+=.7')
    .to([ty,me],{opacity:0,y:-10,duration:.4,stagger:.08},'+=1.8')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx296` rules from `site/fx.css`

_No dedicated `.fx296` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #296
