# 264 · Hover to Play Video — 滑過預覽影片

A still video thumbnail plays on hover as the play button shrinks away and a progress bar moves

- Component: Image & media (`media`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction
- Style / keywords: 影片 預覽 自動播放 縮圖 播放鍵 YouTube Video Preview Hover Play Thumbnail 圖片 媒體
- Tag: CSS hover
- Example text: "TRAVEL LOG" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Hover to Play Video" motion effect: A video thumbnail card: normally slightly dark and still, with a round play button in the middle and the duration at the bottom right; on hover the play button shrinks and fades, the picture brightens and starts playing (shown here with a slow push-in), and a progress bar appears at the bottom and starts moving; leaving pauses it and returns to the still state. (Implementation: call video.play() on hover and pause() on leave, resetting currentTime to 0; the play button transitions scale and opacity; the video needs muted and playsinline to autoplay)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx264">`, preview text "TRAVEL LOG". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Hover to Play Video".

### JavaScript — `FX[264]` from `site/fx.js`

```js
264(s,x,card){const f=el('div','md-vd');f.innerHTML=mdImg(3,'kb')+'<div class="md-pl"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div><div class="md-vb"><i></i></div><span class="md-du">0:42</span><b class="md-vt"></b>';f.querySelector('.md-vt').textContent=x;s.append(f);autoHover(f,[f],card,2400)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx264` rules from `site/fx.css`

_No dedicated `.fx264` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #264
