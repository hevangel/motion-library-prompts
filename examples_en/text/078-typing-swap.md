# 078 · Typing Swap — 打字換句

Type, delete, next line

- Component: Text (`text`)
- Timing: Switch
- Tech: GSAP
- Uses: Headline & hero
- Style / keywords: Canva 風格 Canva Typewriter 打字機
- Tag: TextPlugin
- Example text: "TYPED WITH GSAP" (stage background: cream)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Typing Swap" motion effect: A sentence is typed out letter by letter like a typewriter with a blinking cursor; after about 1 s it is deleted letter by letter from the end and the next sentence is typed, rotating through three sentences. (GSAP: TextPlugin for typing + a timeline chaining the deletes)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx78">`, preview text "TYPED WITH GSAP". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Typing Swap".

### JavaScript — `FX[78]` from `site/fx.js`

```js
78(s,x){const ph=[x,TL('讓介面動起來','Bring UI to life'),TL('換一句再打','Type the next line')];const w=el('div','tw2');const t=el('span');w.append(t,el('span','cur2'));w.style.fontSize=Math.min(9,64/Math.max(...ph.map(v=>chars(v).length)))+'cqw';s.append(w);
  const tl=gsap.timeline({repeat:-1});ph.forEach(v=>{const n=chars(v).length,o={n};tl.to(t,{duration:n*.1,text:{value:v},ease:'none'}).to(o,{n:0,duration:n*.05,ease:'none',onUpdate:()=>t.textContent=chars(v).slice(0,Math.round(o.n)).join('')},'+=1.1').set(o,{n})})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx78` rules from `site/fx.css`

_No dedicated `.fx78` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #78
