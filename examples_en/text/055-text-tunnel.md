# 055 · Text Tunnel — 文字隧道

Fly through the middle of the text

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Transition, Headline & hero
- Style / keywords: 3D 空間旋轉
- Tag: Opening · Sci-fi
- Example text: "WARP" (stage background: dark)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Text Tunnel" motion effect: Many copies of the same word keep growing from a tiny point at the center, bigger and bigger until they rush past the screen edge and fade, layer after layer, like flying through a tunnel of text; neighboring layers alternate between two tones. About 3.6 s per layer.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx55">`, preview text "WARP". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Text Tunnel".

### JavaScript — `FX[55]` from `site/fx.js`

```js
55(s,x){for(let i=0;i<7;i++){const l=el('div','tl');l.innerHTML=`<span>${x}</span>`;l.style.animationDelay=(-i*3.6/7)+'s';s.append(l)}}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx55` rules from `site/fx.css`

```css
.fx55 .tl,.fx58 .tl{position:absolute;left:50%;top:50%;width:0;height:0;display:grid;place-items:center;animation:tun 3.6s linear infinite}
.fx55 .tl span{font-weight:900;font-size:11cqw;white-space:nowrap;color:#fff}
.fx55 .tl:nth-child(even) span{color:var(--a)}
@keyframes tun{0%{transform:scale(.04);opacity:0}25%{opacity:1}100%{transform:scale(9);opacity:0}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #55
