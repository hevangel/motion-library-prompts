# 006 · Heartbeat Zoom — 心跳放大

Pulses like a heartbeat with ripples

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Emphasis
- Style / keywords: 衝擊登場
- Tag: Emotion · Drama
- Example text: "PULSE" (stage background: acc)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Heartbeat Zoom" motion effect: Like a heartbeat, the text scales up twice in a quick “ba-dum” and returns to size; each beat sends out two circular ripples from the center that fade away. About 1.3 s per beat.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage acc fx6">`, preview text "PULSE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Heartbeat Zoom".

### JavaScript — `FX[6]` from `site/fx.js`

```js
6(s,x){s.append(el('div','ring'),el('div','ring b'),T(x,18))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx6` rules from `site/fx.css`

```css
.fx6 .t{animation:beat 1.3s infinite}
.fx6 .ring{position:absolute;left:50%;top:50%;width:30cqw;height:30cqw;margin:-15cqw 0 0 -15cqw;border:2px solid #111;border-radius:50%;animation:rng 1.3s infinite ease-out;opacity:0}
.fx6 .ring.b{animation-delay:.18s}
@keyframes beat{0%{transform:scale(1)}12%{transform:scale(1.2)}24%{transform:scale(1)}36%{transform:scale(1.12)}60%,100%{transform:scale(1)}}
@keyframes rng{0%{transform:scale(.4);opacity:.7}100%{transform:scale(2.6);opacity:0}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #6
