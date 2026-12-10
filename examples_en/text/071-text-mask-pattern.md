# 071 · Text Mask Pattern — 圖案遮罩

Text becomes a window with stripes flowing inside

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Headline & hero
- Style / keywords: 質感填色
- Tag: Playful · Festival
- Example text: "FESTIVAL" (stage background: cream)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Text Mask Pattern" motion effect: The text acts as a window filled with two-tone diagonal stripes that keep flowing sideways. Bold type, about 1 s per stripe cycle, a playful festival feel.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx71">`, preview text "FESTIVAL". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Text Mask Pattern".

### JavaScript — `FX[71]` from `site/fx.js`

```js
71(s,x){s.append(T(x,22))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx71` rules from `site/fx.css`

```css
.fx71 .t{background:repeating-linear-gradient(45deg,var(--a) 0 1.2cqw,#222 1.2cqw 2.4cqw);background-size:3.394cqw 3.394cqw;-webkit-background-clip:text;background-clip:text;color:transparent;animation:mp 1s linear infinite}
@keyframes mp{to{background-position:3.394cqw 0}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #71
