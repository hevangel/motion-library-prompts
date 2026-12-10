# 036 · Ink Bleed — 墨水暈開

Ink bleeds into shape

- Component: Text (`text`)
- Timing: Enter
- Tech: CSS
- Uses: Headline & hero
- Style / keywords: 質感填色
- Tag: Japanese · Handwritten
- Example text: "INK" (stage background: dark)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Ink Bleed" motion effect: Like ink dropped on paper, each letter starts as a blurry, spreading blot and gradually tightens into a sharp, clear shape, holds, then bleeds out and disappears, with letters staggered. About 3.4 s per loop, a Japanese brush-written feel.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx36">`, preview text "INK". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Ink Bleed".

### JavaScript — `FX[36]` from `site/fx.js`

```js
36(s,x){const g=el('div','goo');g.append(split(x));s.append(g)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx36` rules from `site/fx.css`

```css
.fx36{background:#000!important}
.fx36 .goo{filter:contrast(16);background:#000;padding:4cqw 6cqw}
.fx36 .c{color:#fff;animation:ink 3.4s calc(var(--i)*.22s) infinite}
@keyframes ink{0%{filter:blur(16px);opacity:0;transform:scale(1.3)}15%{opacity:1}55%,80%{filter:blur(0);transform:none;opacity:1}100%{filter:blur(16px);opacity:0;transform:scale(1.2)}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #36
