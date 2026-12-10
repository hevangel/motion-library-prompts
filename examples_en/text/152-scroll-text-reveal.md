# 152 · Scroll Text Reveal — 捲動逐字點亮

A paragraph's words go from faint to bright one by one as you scroll

- Component: Text (`text`)
- Timing: On scroll
- Tech: GSAP
- Uses: Headline & hero, Scroll effect
- Style / keywords: 逐字 點亮 段落 文案 Apple 官網 Text Reveal Highlight On Scroll 捲動 滾動 scroll ScrollTrigger scrub 捲動觸發
- Tag: ScrollTrigger scrub
- Example text: "Good motion design lights up word by word as you scroll, guiding your eyes through the whole line." (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Scroll Text Reveal" motion effect: A paragraph of large copy is pinned in the middle of the screen with every word faint at first; as the user scrolls down, the words sharpen one after another from the first, with scroll progress equal to the portion lit, and dim again in order when scrolling back, like copy on Apple's website. (GSAP: SplitText into words or chars, fromTo opacity 0.15→1, stagger 0.1, ease none, bound to ScrollTrigger scrub:true; pin the section or use position:sticky, with an outer height of about 3–4 viewports)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx152">`, preview text "Good motion design lights up word by word as you scroll, guiding your eyes through the whole line.". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Scroll Text Reveal".

### JavaScript — `FX[152]` from `site/fx.js`

```js
152(s,x){const{sc,wrap,view}=scrollBox(s);view.classList.add('cen');const p=el('div','sfill');p.textContent=x;view.append(p);const sp=SplitText.create(p,{type:'chars'});
  gsap.fromTo(sp.chars,{opacity:.15},{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:true}});autoScroll(sc)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx152` rules from `site/fx.css`

_No dedicated `.fx152` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #152
