# 293 · Image Filled Text — 圖片填字

Big text is filled with a landscape photo that slowly pans and zooms inside it

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Headline & hero
- Style / keywords: 圖片 填字 鏤空 背景 文字遮罩 Image Text Background Clip Knockout Mask 文字 標題 動態文字
- Tag: background-clip
- Example text: "WILD" (stage background: dark)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Image Filled Text" motion effect: A huge, heavy headline whose letters are filled with a landscape photo (the image isn't visible outside the letters); the photo slowly pans and zooms slightly inside the letters, back and forth about every 9 s, like looking at scenery through a text-shaped window, with a very faint thin outline around the letters. (CSS: color:transparent + background-image + background-clip:text, keyframes changing background-position and background-size)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx293">`, preview text "WILD". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Image Filled Text".

### JavaScript — `FX[293]` from `site/fx.js`

```js
293(s,x){const t=el('div','tx-if');t.style.fontSize=Math.min(19,80/chars(x).length)+'cqw';t.textContent=x;s.append(t);t.style.backgroundImage=`url("data:image/svg+xml,${encodeURIComponent(scene(...MD_P[3]).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '))}")`}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx293` rules from `site/fx.css`

_No dedicated `.fx293` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #293
