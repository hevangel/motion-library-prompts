# 011 · Letter Rain — 文字雨

Letters fall like rain

- Component: Background (`bg`)
- Timing: Idle loop
- Tech: CSS
- Uses: Background decor
- Style / keywords: 流動背景
- Tag: Fantasy · Background
- Example text: "天地玄黃宇宙洪荒日月盈昃辰宿列張寒來暑往秋收冬藏閏餘成歲律呂調陽雲騰致雨露結為霜" (stage background: cream — fixed text)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Letter Rain" motion effect: The whole block's background is filled with vertical columns of kana characters falling continuously like rain, each column at its own speed (about 3–5 s to fall); a few columns use the accent color and the rest a low-contrast tone. A fantasy background.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx11">`, preview text "天地玄黃宇宙洪荒日月盈昃辰宿列張寒來暑往秋收冬藏閏餘成歲律呂調陽雲騰致雨露結為霜". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Letter Rain".

### JavaScript — `FX[11]` from `site/fx.js`

```js
11(s,x){s.classList.add('fx11');const pool=chars(x);for(let i=0;i<13;i++){const c=el('div','col'+(Math.random()<.25?' a':''));let str='';for(let j=0;j<12;j++)str+=pool[Math.floor(Math.random()*pool.length)];c.textContent=str;c.style.left=(i*7.8+1)+'%';const d=rnd(2.8,5.5);c.style.animationDuration=d+'s';c.style.animationDelay=-rnd(0,d)+'s';s.append(c)}}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx11` rules from `site/fx.css`

```css
.fx11 .col{position:absolute;top:0;writing-mode:vertical-rl;font-weight:700;font-size:5.4cqw;line-height:1.1;letter-spacing:.1em;animation:rain linear infinite;color:#222}
.fx11 .col.a{color:var(--a)}
.fx11{container-type:size}
@keyframes rain{from{transform:translateY(-100%)}to{transform:translateY(110cqh)}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #11
