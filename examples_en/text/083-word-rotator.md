# 083 · Word Rotator — 遮罩換詞

A fixed prefix with rotating words after it

- Component: Text (`text`)
- Timing: Switch
- Tech: GSAP
- Uses: Headline & hero, Transition
- Style / keywords: 
- Tag: SplitText mask
- Example text: "DESIGN MOTION INTERACTION EXPERIENCE" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Word Rotator" motion effect: A fixed prefix such as “We make” is followed by a word inside a mask that rotates: the new word slides up letter by letter from below, holds, slides out upward, then the next word comes in; the rotating words use the accent color. (GSAP: SplitText chars + mask, a timeline chaining each word in turn)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx83">`, preview text "DESIGN MOTION INTERACTION EXPERIENCE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Word Rotator".

### JavaScript — `FX[83]` from `site/fx.js`

```js
83(s,x){const ws=words(x);const w=el('div','wm');const pre=el('span');pre.textContent=TL('我們做','We make');const box=el('span','box');w.append(pre,box);w.style.fontSize=Math.min(11,62/(3+Math.max(...ws.map(v=>chars(v).length))))+'cqw';s.append(w);
  const tl=gsap.timeline({repeat:-1});ws.forEach(v=>{const e=el('span','it');e.textContent=v;box.append(e);const sp=SplitText.create(e,{type:'chars',mask:'chars'});tl.fromTo(sp.chars,{yPercent:110},{yPercent:0,duration:.6,ease:'power3.out',stagger:.04}).to(sp.chars,{yPercent:-110,duration:.45,ease:'power3.in',stagger:.03},'+=1')})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx83` rules from `site/fx.css`

_No dedicated `.fx83` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #83
