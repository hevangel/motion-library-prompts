# 077 · Scramble Reveal — 亂碼揭示

Scrambled characters gradually resolve

- Component: Text (`text`)
- Timing: Enter
- Tech: GSAP
- Uses: Headline & hero, Numbers & data
- Style / keywords: 
- Tag: ScrambleText
- Example text: "DECODED" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Scramble Reveal" motion effect: The text starts as a string of constantly changing gibberish (katakana, symbols, numbers) and resolves into the real text from left to right; scrambled and resolved characters use different colors. It holds, then scrambles again. Bitmap font. (GSAP: ScrambleTextPlugin, revealDelay, speed, newClass)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx77">`, preview text "DECODED". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Scramble Reveal".

### JavaScript — `FX[77]` from `site/fx.js`

```js
77(s,x){const t=T(x);t.style.fontFamily='"DotGothic16",monospace';t.style.fontWeight=400;t.style.minHeight='1.15em';t.textContent='';s.append(t);const o={chars:TL('甲乙丙丁戊己庚辛#%&01XZ','ABCDEFGHJKMNPQRX#%&01'),speed:.5,newClass:'r'};
  gsap.timeline({repeat:-1,repeatDelay:.3}).to(t,{duration:1.8,scrambleText:{...o,text:x,revealDelay:.4}}).to(t,{duration:.8,scrambleText:{...o,text:' '}},'+=1.4')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx77` rules from `site/fx.css`

```css
.fx77 .t{color:var(--a)}
.fx77 .t .r{color:#fff}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #77
