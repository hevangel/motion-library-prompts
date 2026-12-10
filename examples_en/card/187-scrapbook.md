# 187 · Scrapbook — 剪貼簿

Photos, tape, stickers and a title are stuck on one by one at an angle

- Component: Card & group (`card`)
- Timing: Enter
- Tech: CSS
- Uses: Headline & hero, Emphasis
- Style / keywords: 剪貼簿 拼貼 手帳 照片 貼紙 膠帶 Scrapbook Collage Sticker Photo Journal Canva 風格 Canva Scrapbook 剪貼簿 簡報 社群貼文 動畫
- Tag: CSS keyframes
- Example text: "MY SUMMER" (stage background: cream)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Scrapbook" motion effect: A scrapbook-style layout: two instant photos, a strip of washi tape, a round sticker and a handwritten-style title are “stuck on” one at a time; each drops quickly from slightly larger and higher, each tilted at its own small angle, with a small bounce when it lands (about 0.5 s, about 0.28 s apart); after a pause they fade out together. Warm and handmade. (CSS: each element sets its own rotation and delay with CSS variables, keyframes translateY(-30%) scale(1.25) → scale(.95) → 1 while keeping rotate(var(--r)))
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx187">`, preview text "MY SUMMER". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Scrapbook".

### JavaScript — `FX[187]` from `site/fx.js`

```js
187(s,x){const w=el('div','scb');w.innerHTML=`<div class="pc ph1" style="--r:-7deg;--d:0s">${scene('#9fd3ff','#ffe1b0','#4f7a6a','#264a3f','#fff6d8')}</div><div class="pc ph2" style="--r:6deg;--d:.28s">${scene('#ffd9c2','#c9b6ff','#7b6ca8','#3f3566','#fff6e6')}</div><i class="pc tape" style="--r:-14deg;--d:.56s"></i><i class="pc stk" style="--r:8deg;--d:.76s">★</i><b class="pc ttl" style="--r:-3deg;--d:.96s"></b>`;w.querySelector('.ttl').textContent=x;s.append(w)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx187` rules from `site/fx.css`

_No dedicated `.fx187` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #187
