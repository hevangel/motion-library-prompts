# 109 · Shine Sweep Button — 光澤掃過按鈕

A diagonal shine sweeps the button; faster and lifted on hover

- Component: Button (`button`)
- Timing: Hover & click, Idle loop
- Tech: CSS
- Uses: UI interaction, Emphasis
- Style / keywords: 按鈕 光澤 反光 掃光 閃光 Shine Sweep Glint Shimmer Button CTA
- Tag: CSS hover
- Example text: "BUY NOW" (stage background: cream)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Shine Sweep Button" motion effect: A diagonal, semi-transparent shine sweeps quickly across a solid button from left to right about every 2.4 s, like a reflection on metal or glass; on hover the shine sweeps faster and the button lifts slightly with a deeper shadow. (CSS: button overflow:hidden, ::after is a skewX(-20deg) gradient band whose left position is animated by keyframes; :hover shortens animation-duration and adds translateY)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx109">`, preview text "BUY NOW". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Shine Sweep Button".

### JavaScript — `FX[109]` from `site/fx.js`

```js
109(s,x){const b=el('button','shb');b.textContent=x;b.style.fontSize=Math.min(5,40/chars(x).length)+'cqw';s.append(b)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx109` rules from `site/fx.css`

_No dedicated `.fx109` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #109
