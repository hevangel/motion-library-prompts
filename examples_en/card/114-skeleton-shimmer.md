# 114 · Skeleton Shimmer — 骨架載入

A skeleton shows while loading, then shimmers into real content

- Component: Card & group (`card`)
- Timing: Idle loop, Enter
- Tech: CSS
- Uses: UI interaction, Numbers & data
- Style / keywords: 骨架 載入 讀取 佔位 Skeleton Loading Shimmer Placeholder Loader
- Tag: Skeleton
- Example text: "LET'S DESIGN MOTION" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Skeleton Shimmer" motion effect: While data loads, the card shows a low-contrast skeleton first: a round avatar, two text bars of different lengths and a large image block, with a soft shine sweeping continuously across from left to right. When loading finishes, the skeleton fades out and the real avatar, title, time and image fade in, sliding up slightly into place. (CSS: skeleton elements use a linear-gradient shine with background-size:300% and keyframes moving background-position; on load switch a class so the skeleton goes to opacity 0 and the content to opacity 1 with a translateY transition)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx114">`, preview text "LET'S DESIGN MOTION". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Skeleton Shimmer".

### JavaScript — `FX[114]` from `site/fx.js`

```js
114(s,x,card){const c=el('div','skc');c.innerHTML=TL('<div class="sk"><i class="av"></i><i class="l1"></i><i class="l2"></i><i class="im"></i></div><div class="rl"><i class="av"></i><b></b><span>剛剛 · 3 分鐘閱讀</span><i class="im"></i></div>','<div class="sk"><i class="av"></i><i class="l1"></i><i class="l2"></i><i class="im"></i></div><div class="rl"><i class="av"></i><b></b><span>Just now · 3 min read</span><i class="im"></i></div>');c.querySelector('.rl b').textContent=x;s.append(c);card._timers.push(setInterval(()=>c.classList.toggle('ld'),2200))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx114` rules from `site/fx.css`

_No dedicated `.fx114` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #114
