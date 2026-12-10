# 287 · Holographic Card — 全息閃卡

A collectible card tilts in 3D with the cursor as holographic foil and glare shift with the angle

- Component: Card & group (`card`)
- Timing: Hover & click
- Tech: CSS
- Uses: Headline & hero, UI interaction
- Style / keywords: 全息 閃卡 炫彩 箔 卡牌 寶可夢 傾斜 反光 Holographic Foil Card Tilt Glare Shiny Trading Card hover 懸停 滑過
- Tag: mix-blend-mode
- Example text: "HOLO" (stage background: dark)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Holographic Card" motion effect: A collectible card (image on top, title and number below) tilts in 3D space with the cursor (up to about 13°); its surface has a layer of iridescent holographic foil whose position follows the cursor and gets more visible the more it tilts, plus a soft glare following the cursor; when the cursor leaves the card straightens and the foil fades. (CSS + JS: on mousemove compute the cursor's relative position on the card from 0 to 1, set rotateX/rotateY and CSS variables --px, --py; the foil layer is iridescent repeating-linear-gradient stripes with mix-blend-mode:color-dodge and background-position from --px/--py; the glare is a radial-gradient with overlay; perspective on the parent)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx287">`, preview text "HOLO". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Holographic Card".

### JavaScript — `FX[287]` from `site/fx.js`

```js
287(s,x,card){const l=el('div','abs gl ho-hw');const c=el('div','ho-ho');c.innerHTML='<div class="ho-hi">'+mdImg(2)+'</div><b></b><small>No. 287 · HOLO</small><i class="ho-foil"></i><i class="ho-gl"></i>';c.querySelector('b').textContent=x;l.append(c);s.append(l);
  vpointer(l,card,(px,py)=>{const r=c.getBoundingClientRect(),q=l.getBoundingClientRect(),cx=(px-(r.left-q.left))/r.width,cy=(py-(r.top-q.top))/r.height,X=Math.max(0,Math.min(1,cx)),Y=Math.max(0,Math.min(1,cy));
    c.style.transform=`rotateY(${(X-.5)*26}deg) rotateX(${(.5-Y)*26}deg)`;c.style.setProperty('--px',X*100+'%');c.style.setProperty('--py',Y*100+'%');c.style.setProperty('--d',Math.hypot(X-.5,Y-.5)*1.6)})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx287` rules from `site/fx.css`

_No dedicated `.fx287` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #287
