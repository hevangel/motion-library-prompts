# 171 · Border Draw Button — 邊框描繪按鈕

Hovering the button draws its four borders in sequence

- Component: Button (`button`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, Emphasis
- Style / keywords: 按鈕 邊框 描邊 線條 畫出 border draw outline button hover hover 懸停 滑鼠移入 滑過 互動
- Tag: CSS transition
- Example text: "LEARN MORE" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Border Draw Button" motion effect: A button with only a very faint thin border at rest; on mouse enter, an accent-colored border draws in sequence from the top-left corner: top edge rightward → right edge downward → bottom edge leftward → left edge upward, about 0.18 s per segment, enclosing the button, after which the text also turns the accent color; on leave it retracts in reverse order. (CSS: four absolutely positioned line elements, each using scaleX / scaleY with different transform-origins; transition-delay sets the order, with opposite delays for hover and non-hover states)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx171">`, preview text "LEARN MORE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Border Draw Button".

### JavaScript — `FX[171]` from `site/fx.js`

```js
171(s,x,card){const b=el('button','bdr');b.innerHTML='<i class="t"></i><i class="r"></i><i class="b"></i><i class="l"></i><span></span>';b.querySelector('span').textContent=x;s.append(b);autoHover(b,[b],card,1600)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx171` rules from `site/fx.css`

_No dedicated `.fx171` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #171
