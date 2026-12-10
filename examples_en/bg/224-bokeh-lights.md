# 224 · Bokeh Lights — 散景光點

Soft-focus light spots of various sizes drift up and fade in and out

- Component: Background (`bg`)
- Timing: Idle loop
- Tech: CSS
- Uses: Background decor, Headline & hero
- Style / keywords: 散景 光點 柔焦 泡泡 漂浮 上飄 夢幻 Bokeh Lights Bubbles Floating Blur 背景 氛圍
- Tag: CSS blur
- Example text: "Bokeh" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Bokeh Lights" motion effect: A dozen or so round soft-focus light spots of various sizes float in the background, each drifting up from below at its own speed (about 7–14 s), swaying slightly sideways, fading in as it appears and out near the top, each at a different opacity, for a dreamy, warm mood; the title in the middle stays clear. (CSS: each spot sets its size, horizontal position, duration, negative animation-delay and sway via CSS variables, with filter:blur and keyframes for translate and opacity)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx224">`, preview text "Bokeh". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Bokeh Lights".

### JavaScript — `FX[224]` from `site/fx.js`

```js
224(s,x){const w=el('div','abs bga-bk');for(let i=0;i<16;i++){const b=el('i');const z=rnd(5,16);b.style.cssText=`--z:${z}cqw;left:${rnd(-5,95)}%;--d:${rnd(7,14).toFixed(1)}s;--dl:${-rnd(0,14).toFixed(1)}s;--o:${rnd(.25,.7).toFixed(2)};--dx:${rnd(-8,8).toFixed(1)}cqw;background:${i%3?'var(--a)':GC[i%5]}`;w.append(b)}s.append(w,T(x,Math.min(12,56/chars(x).length)))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx224` rules from `site/fx.css`

```css
.fx222 .t,.fx224 .t,.fx226 .t,.fx230 .t{color:#fff;z-index:1;text-shadow:0 .4cqw 2cqw #0006}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #224
