# 009 · Wave Letters — 波浪文字

Letters rise and fall like waves

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Headline & hero
- Style / keywords: 逐字律動
- Tag: Fun · Summer
- Example text: "WAVES" (stage background: dark)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Wave Letters" motion effect: Letters rise and fall in sequence with a slight side-to-side sway, forming a continuous flowing wave; letters can alternate between two tones. About 1.4 s per wave, relaxed and summery.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx9">`, preview text "WAVES". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Wave Letters".

### JavaScript — `FX[9]` from `site/fx.js`

```js
9(s,x){s.append(split(x))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx9` rules from `site/fx.css`

```css
.fx9 .c{animation:wv 1.4s calc(var(--i)*-.18s) ease-in-out infinite}
.fx9 .c:nth-child(even){color:var(--a)}
@keyframes wv{0%,100%{transform:translateY(14%) rotate(-4deg)}50%{transform:translateY(-14%) rotate(4deg)}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #9
