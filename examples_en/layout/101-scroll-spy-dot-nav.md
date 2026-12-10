# 101 · Scroll Spy Dot Nav — 捲動導覽點

Side dots light up as you scroll; tap to jump to a section

- Component: Layout & page (`layout`)
- Timing: On scroll, Hover & click
- Tech: GSAP
- Uses: UI interaction, Scroll effect
- Style / keywords: 捲動導覽 側邊導覽點 錨點導覽 頁面進度導覽 Scroll Spy Navigation Dot Navigation
- Tag: ScrollTrigger
- Example text: "ABOUT WORK SERVICES CONTACT" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Scroll Spy Dot Nav" motion effect: Scroll spy / dot navigation (also called anchor navigation or page progress nav): a column of small dots is fixed on the right side of the page, one per section; as you scroll into a section its dot grows and fills with the accent color, and a pill label with the section name pops out beside it. A thin track runs between the dots with a progress bar growing down it with overall scroll. Clicking a dot smoothly scrolls to that section, and hovering a dot also shows its name. Sections alternate between darker and lighter backgrounds. (GSAP: one ScrollTrigger per section, start "top center", end "bottom center", onToggle to switch active; progress bar scaleY with scrub:true; clicks use gsap.to(scroller,{scrollTop}) or ScrollToPlugin)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx101">`, preview text "ABOUT WORK SERVICES CONTACT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Scroll Spy Dot Nav".

### JavaScript — `FX[101]` from `site/fx.js`

```js
101(s,x){const sc=el('div','scr nopad');const nav=el('nav','dnav');const fill=el('i');const track=el('div','dtrack');track.append(fill);nav.append(track);s.append(sc,nav);
  const dots=[];words(x).slice(0,6).forEach((n,i)=>{const sec=el('section','dsec');sec.innerHTML=`<small>0${i+1}</small><b></b>`;sec.querySelector('b').textContent=n;sc.append(sec);
    const d=el('button','dd');d.setAttribute('aria-label',n);const lab=el('span');lab.textContent=n;d.append(lab);nav.append(d);dots.push(d);
    d.onclick=()=>gsap.to(sc,{scrollTop:sec.offsetTop,duration:.8,ease:'power3.inOut',overwrite:true});
    ScrollTrigger.create({trigger:sec,scroller:sc,start:'top center',end:'bottom center',onToggle:t=>{if(t.isActive)dots.forEach((o,k)=>o.classList.toggle('on',k===i))}})});
  gsap.fromTo(fill,{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{scroller:sc,start:0,end:'max',scrub:true}});autoScroll(sc,nav)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx101` rules from `site/fx.css`

_No dedicated `.fx101` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #101
