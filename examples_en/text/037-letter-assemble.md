# 037 · Letter Assemble — 文字聚集

Scattered letters come together

- Component: Text (`text`)
- Timing: Enter
- Tech: CSS
- Uses: Headline & hero, Logo & brand
- Style / keywords: 衝擊登場
- Tag: Headline · Intro
- Example text: "ASSEMBLE" (stage background: dark)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Letter Assemble" motion effect: Each letter flies in from around the screen, spinning, blurred and enlarged, and one by one settles into place and sharpens; after a pause they scatter again. About 3.2 s per loop, a headline intro.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx37">`, preview text "ASSEMBLE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Letter Assemble".

### JavaScript — `FX[37]` from `site/fx.js`

```js
37(s,x){const t=split(x);t.querySelectorAll('.c').forEach(c=>{c.style.setProperty('--dx',rnd(-35,35)+'cqw');c.style.setProperty('--dy',rnd(-22,22)+'cqw');c.style.setProperty('--r',rnd(-180,180)+'deg')});s.append(t)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx37` rules from `site/fx.css`

```css
.fx37 .c{animation:asm 3.2s calc(var(--i)*.12s) infinite cubic-bezier(.2,.9,.3,1.1)}
.fx37 .c:nth-child(odd){color:var(--a)}
@keyframes asm{0%{transform:translate(var(--dx),var(--dy)) rotate(var(--r)) scale(1.6);opacity:0;filter:blur(6px)}12%{opacity:.6}50%,82%{transform:none;opacity:1;filter:none}100%{transform:translate(var(--dx),var(--dy)) rotate(var(--r)) scale(1.6);opacity:0;filter:blur(6px)}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #37
