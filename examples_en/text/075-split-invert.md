# 075 · Split Invert — 斜線反轉

A diagonal sweep swaps two zones

- Component: Text (`text`)
- Timing: Switch
- Tech: CSS
- Uses: Transition
- Style / keywords: 文字切換 Canva 風格 Canva Block 區塊
- Tag: Switch · Headline
- Example text: "INVERT" (stage background: cream)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Split Invert" motion effect: A diagonal line splits the screen into two zones with inverted background and text colors; the line sweeps across from left to right so the text's two color schemes swap. About 3.4 s per sweep, a switching headline.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx75">`, preview text "INVERT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Split Invert".

### JavaScript — `FX[75]` from `site/fx.js`

```js
75(s,x){const a=el('div','lay');a.append(T(x,24));const b=el('div','lay b');b.append(T(x,24));s.append(a,b)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx75` rules from `site/fx.css`

```css
.fx75 .lay{position:absolute;inset:0;display:grid;place-items:center;background:#fff;color:#111}
.fx75 .lay.b{background:#2b2b2b;color:var(--a);animation:si 3.4s infinite cubic-bezier(.7,0,.3,1)}
@keyframes si{0%{clip-path:polygon(0 0,0% 0,-25% 100%,0 100%)}40%,60%{clip-path:polygon(0 0,62% 0,38% 100%,0 100%)}100%{clip-path:polygon(0 0,130% 0,105% 100%,0 100%)}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #75
