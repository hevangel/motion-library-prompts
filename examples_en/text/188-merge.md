# 188 · Merge — 合併

Top and bottom halves of the text slide in from opposite sides and merge

- Component: Text (`text`)
- Timing: Enter
- Tech: CSS
- Uses: Headline & hero, Transition
- Style / keywords: 合併 拼合 上下 切半 左右 滑入 Merge Split Halves Join Canva 風格 Canva Merge 合併 簡報 社群貼文 動畫
- Tag: clip-path
- Example text: "MERGE" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Merge" motion effect: The headline is split horizontally into top and bottom halves: the top half slides in from the left and the bottom half from the right at the same time while fading in, lining up precisely in the middle to form the complete text (about 0.9 s, strong ease-out); after a pause it fades out. (CSS: two copies of the text, one showing only the top half with clip-path:inset(0 0 50% 0) and the other the bottom half with inset(50% 0 0 0), each with translateX(∓35%) → 0 keyframes)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx188">`, preview text "MERGE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Merge".

### JavaScript — `FX[188]` from `site/fx.js`

```js
188(s,x){const w=el('div','mg');const sz=Math.min(13,60/chars(x).length);const a=T(x,sz),b=T(x,sz);a.classList.add('a');b.classList.add('b');w.append(a,b);s.append(w)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx188` rules from `site/fx.css`

_No dedicated `.fx188` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #188
