# 185 · Tumble — 翻滾

Each letter tumbles in from a shrunken, spinning state

- Component: Text (`text`)
- Timing: Enter
- Tech: CSS
- Uses: Headline & hero, Emphasis
- Style / keywords: 翻滾 旋轉 登場 逐字 俏皮 Tumble Spin Rotate In Canva 風格 Canva Tumble 翻滾 簡報 社群貼文 動畫
- Tag: CSS keyframes
- Example text: "TUMBLE" (stage background: acc)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Tumble" motion effect: Each letter enters from about 0.2× size rotated 200° counterclockwise, straightening and growing as it comes in, overshooting slightly (10° too far, up to 1.08×) before settling, with about 0.08 s delay between letters; playful and lively. (CSS: each letter inline-block, keyframes rotate(-200deg) scale(.2) → rotate(10deg) scale(1.08) → none, animation-delay increasing by index)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage acc fx185">`, preview text "TUMBLE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Tumble".

### JavaScript — `FX[185]` from `site/fx.js`

```js
185(s,x){s.append(split(x.replace(/ /g,' '),Math.min(14,64/chars(x).length)))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx185` rules from `site/fx.css`

```css
.fx185 .c{animation:tumble 3.6s cubic-bezier(.2,.8,.3,1.1) infinite;animation-delay:calc(var(--i) * .08s)}
@keyframes tumble{0%{transform:rotate(-200deg) scale(.2);opacity:0}24%{transform:rotate(10deg) scale(1.08);opacity:1}32%,80%{transform:none;opacity:1}92%,100%{transform:none;opacity:0}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #185
