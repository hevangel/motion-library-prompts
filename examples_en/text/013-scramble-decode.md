# 013 · Scramble Decode — 亂碼解讀

Scrambled characters decode into the text

- Component: Text (`text`)
- Timing: Enter
- Tech: CSS
- Uses: Headline & hero, Numbers & data
- Style / keywords: 文字切換
- Tag: Hacker · Sci-fi
- Example text: "DECODED" (stage background: dark)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Scramble Decode" motion effect: The text starts as constantly changing gibberish (katakana, symbols, numbers), then decodes letter by letter from left to right into the real text in the accent color; it holds, then starts over. Pixel bitmap font, a hacker sci-fi feel.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx13">`, preview text "DECODED". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Scramble Decode".

### JavaScript — `FX[13]` from `site/fx.js`

```js
13(s,x,card){const t=T(x);s.append(t);const tgt=chars(x),pool=TL('甲乙丙丁戊己庚辛壬癸#$%&@01XZ密碼解讀完成','ABCDEFGHJKLMNPQRSTUVWXYZ#$%&@01');let f=0;
  card._timers.push(setInterval(()=>{f++;const cyc=f%(tgt.length*7+40);t.innerHTML=tgt.map((c,i)=>cyc>8+i*7?`<span class="r">${c}</span>`:pool[Math.floor(Math.random()*pool.length)]).join('')},55))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx13` rules from `site/fx.css`

```css
.fx13 .t{font-family:"DotGothic16",monospace;font-weight:400;color:#fff}
.fx13 .t .r{color:var(--a)}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #13
