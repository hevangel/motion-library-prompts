# 042 · Letter Sequence — 逐字敲擊

Letters slam down one at a time

- Component: Text (`text`)
- Timing: Enter
- Tech: CSS
- Uses: Headline & hero
- Style / keywords: 衝擊登場
- Tag: Rhythm · Lyrics
- Example text: "BAM BAM" (stage background: acc)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Letter Sequence" motion effect: Letters slam down one at a time from a large size above into place, each squashing slightly and bouncing back on landing, about 0.2 s apart; once all are in, they fade out together. About 3 s per loop.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage acc fx42">`, preview text "BAM BAM". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Letter Sequence".

### JavaScript — `FX[42]` from `site/fx.js`

```js
42(s,x){s.append(split(x))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx42` rules from `site/fx.css`

```css
.fx42 .c{animation:seq 3s calc(var(--i)*.22s) infinite both}
.fx42 .c:nth-child(odd){color:#fff}
@keyframes seq{0%{opacity:0;transform:scale(2.6) translateY(-20%)}7%{opacity:1;transform:scale(.88)}11%{transform:scale(1.06)}14%,78%{transform:none;opacity:1}90%,100%{opacity:0}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #42
