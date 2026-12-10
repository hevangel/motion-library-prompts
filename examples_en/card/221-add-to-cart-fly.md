# 221 · Add to Cart Fly — 加入購物車飛入

Add to cart sends the product thumbnail flying in an arc into the cart

- Component: Card & group (`card`)
- Timing: Hover & click
- Tech: GSAP
- Uses: UI interaction, App UI, Emphasis
- Style / keywords: 購物車 加入 電商 飛入 拋物線 回饋 Add To Cart Fly Ecommerce Shop Feedback 卡片 群組
- Tag: GSAP arc
- Example text: "HANDMADE MUG" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Add to Cart Fly" motion effect: When “Add to cart” is pressed on a product card, the button gives press feedback, and a copy of the product thumbnail flies along a parabolic arc to the cart icon at the top right, shrinking as it goes; on arrival the cart bounces up and its count badge +1 pops. About 0.75 s, giving clear “added” feedback. (GSAP: tween the flying element's x with power1.in and y with back.in separately to form the arc, with scale 1→0.15; remove it when done and update the badge, whose scale uses back.out(3))
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx221">`, preview text "HANDMADE MUG". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Add to Cart Fly".

### JavaScript — `FX[221]` from `site/fx.js`

```js
221(s,x,card){const w=el('div','kd-shop');w.innerHTML=TL('<div class="kd-cart"><svg viewBox="0 0 24 24"><path d="M3 4h2l2.4 11h10.8L21 7H7"/><circle cx="9.5" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/></svg><em>0</em></div><div class="kd-prd"><i class="kd-img"></i><b></b><span>NT$ 1,280</span><button>加入購物車</button></div>','<div class="kd-cart"><svg viewBox="0 0 24 24"><path d="M3 4h2l2.4 11h10.8L21 7H7"/><circle cx="9.5" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/></svg><em>0</em></div><div class="kd-prd"><i class="kd-img"></i><b></b><span>$42</span><button>Add to cart</button></div>');w.querySelector('.kd-prd b').textContent=x;s.append(w);
  const cart=w.querySelector('.kd-cart'),badge=cart.querySelector('em'),img=w.querySelector('.kd-img'),bt=w.querySelector('button');let n=0,real=0;
  const add=()=>{const wr=w.getBoundingClientRect(),ir=img.getBoundingClientRect(),cr=cart.getBoundingClientRect();const d=el('i','kd-fly');d.style.background=getComputedStyle(img).background;w.append(d);const sx=ir.left-wr.left+ir.width/2,sy=ir.top-wr.top+ir.height/2,ex=cr.left-wr.left+cr.width/2,ey=cr.top-wr.top+cr.height/2;
    gsap.set(d,{x:sx,y:sy,xPercent:-50,yPercent:-50,scale:1});gsap.to(d,{x:ex,duration:.75,ease:'power1.in'});gsap.to(d,{y:ey,duration:.75,ease:'back.in(2.2)'});gsap.to(d,{scale:.15,duration:.75,ease:'power2.in',onComplete:()=>{d.remove();badge.textContent=++n;gsap.fromTo(cart,{scale:1},{scale:1.25,duration:.15,yoyo:true,repeat:1});gsap.fromTo(badge,{scale:.4},{scale:1,duration:.4,ease:'back.out(3)'})}});
    gsap.fromTo(bt,{scale:1},{scale:.92,duration:.1,yoyo:true,repeat:1})};
  bt.onclick=()=>{real=Date.now();add()};card._timers.push(setInterval(()=>{if(Date.now()-real>4000)add()},2400))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx221` rules from `site/fx.css`

_No dedicated `.fx221` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #221
