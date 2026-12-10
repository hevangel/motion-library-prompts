# 047 · Text Squeeze — 擠壓彈跳

Squashed like rubber, then swaps words

- Component: Text (`text`)
- Timing: Switch
- Tech: CSS
- Uses: Emphasis, Transition
- Style / keywords: 逐字律動
- Tag: Elastic · Switch
- Example text: "BOUNCE SPRING" (stage background: dark)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Text Squeeze" motion effect: The text is squashed flat into a line like rubber, springs up tall and settles back; after holding it squashes again and, at its flattest, switches to the next word. About 1.5 s per loop, an elastic switch.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx47">`, preview text "BOUNCE SPRING". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Text Squeeze".

### JavaScript — `FX[47]` from `site/fx.js`

```js
47(s,x){const ws=words(x);let i=0;const e=el('div','sq');e.textContent=ws[0];e.addEventListener('animationiteration',()=>{i++;e.textContent=ws[i%ws.length];e.style.color=i%2?'var(--a)':'#fff'});s.append(e)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx47` rules from `site/fx.css`

```css
.fx47 .sq{font-weight:900;font-size:17cqw;color:#fff;transform-origin:50% 90%;animation:sq 1.5s infinite}
@keyframes sq{0%{transform:scale(1.45,.12)}18%{transform:scale(.82,1.28)}32%{transform:scale(1.1,.9)}44%,80%{transform:none}100%{transform:scale(1.45,.12)}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #47
