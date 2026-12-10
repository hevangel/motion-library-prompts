# 023 · Weight Grow — 字重變粗

Thin text grows bold

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Emphasis
- Style / keywords: 質感填色
- Tag: Emphasis · Change
- Example text: "BOLDER" (stage background: cream)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Weight Grow" motion effect: The text slowly goes from the thinnest font weight to the heaviest, holds, then thins back out (requires a variable font). About 3 s per loop, emphasizing change.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx23">`, preview text "BOLDER". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Weight Grow".

### JavaScript — `FX[23]` from `site/fx.js`

```js
23(s,x){s.append(T(x))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx23` rules from `site/fx.css`

```css
.fx23 .t{font-weight:100;animation:wg 3s ease-in-out infinite}
@keyframes wg{0%,12%{font-weight:100}55%,82%{font-weight:900}100%{font-weight:100}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #23
