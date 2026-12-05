/* THANKS module: "Bon appétit" overlay after an order or reservation. Remove the THANKS-INCLUDE line to delete. */
(function(){
  var css='#thx{position:fixed;inset:0;z-index:1100;display:grid;place-items:center;padding:1.5rem;background:radial-gradient(ellipse at 50% 55%,rgba(40,12,30,.88),rgba(6,2,6,.94));opacity:0;visibility:hidden;transition:opacity .6s ease,visibility .6s;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);cursor:pointer;overflow:hidden}'
  +'#thx.on{opacity:1;visibility:visible}'
  +'#thx .tbx{position:relative;z-index:2;text-align:center;transform:translateY(16px) scale(.96);transition:transform .9s cubic-bezier(.2,.8,.2,1)}'
  +'#thx.on .tbx{transform:none}'
  +'#thx h2{font-family:"Yellowtail","Galada",cursive;font-weight:400;font-size:clamp(3.6rem,19vw,7.2rem);line-height:1.05;color:#fff2f8;margin:0;text-shadow:0 0 4px #fff,0 0 12px #ff8cc6,0 0 26px #ff3fa0,0 0 54px #ff2d95,0 0 90px rgba(255,45,149,.7);animation:thxHue 2.6s ease-in-out infinite alternate}'
  +'@keyframes thxHue{to{text-shadow:0 0 4px #fff,0 0 12px #8fd8ff,0 0 26px #2aa8ff,0 0 54px #1d7bff,0 0 90px rgba(29,123,255,.7);color:#f2faff}}'
  +'#thx .sw{display:block;width:clamp(200px,60vw,340px);margin:.2rem auto 0;overflow:visible;filter:drop-shadow(0 0 5px #ff3fa0) drop-shadow(0 0 12px rgba(255,45,149,.8))}'
  +'#thx .sw path{fill:none;stroke:#ffe3f1;stroke-width:2.4;stroke-linecap:round;stroke-dasharray:180;stroke-dashoffset:180}'
  +'#thx.on .sw path{animation:thxDraw 1.2s .5s cubic-bezier(.65,0,.35,1) forwards}'
  +'@keyframes thxDraw{to{stroke-dashoffset:0}}'
  +'#thx p{font-family:Manrope,Inter,sans-serif;color:rgba(255,255,255,.82);font-size:clamp(1.05rem,4.4vw,1.4rem);letter-spacing:.04em;margin:1.2rem 0 0}'
  +'#thx small{display:block;margin-top:.9rem;font-family:Manrope,Inter,sans-serif;font-size:.8rem;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.5)}'
  +'#thx .pt{position:absolute;top:-6%;width:var(--s);height:calc(var(--s)*1.35);background:linear-gradient(160deg,#ffd6e8,#ff78b0);border-radius:80% 0 80% 0;opacity:0;pointer-events:none;will-change:transform}'
  +'#thx.on .pt{animation:thxFall var(--d) var(--w) linear forwards}'
  +'#thx .ic{position:absolute;top:-8%;width:var(--s);height:var(--s);background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%27-12 -12 24 24%27 fill=%27none%27 stroke=%27%23a8deff%27 stroke-width=%271.3%27 stroke-linecap=%27round%27%3E%3Cpath d=%27M0 -11V11M-9.5 -5.5L9.5 5.5M-9.5 5.5L9.5 -5.5M-2.8 -8.2L0 -5.8L2.8 -8.2M-2.8 8.2L0 5.8L2.8 8.2M-8.6 -1.6L-5.8 -2.6L-6.6 -5.6M8.6 1.6L5.8 2.6L6.6 5.6M-8.6 1.6L-5.8 2.6L-6.6 5.6M8.6 -1.6L5.8 -2.6L6.6 -5.6%27/%3E%3C/svg%3E") center/contain no-repeat;filter:drop-shadow(0 0 4px #3fa8ff) drop-shadow(0 0 9px rgba(63,168,255,.7));opacity:0;pointer-events:none;will-change:transform}'
  +'#thx.on .ic{animation:thxFall var(--d) var(--w) linear forwards}'
  +'@keyframes thxFall{0%{opacity:0;transform:translate3d(0,0,0) rotate(0)}10%{opacity:.9}100%{opacity:0;transform:translate3d(var(--x),112vh,0) rotate(var(--r))}}'
  +'@media (prefers-reduced-motion:reduce){#thx .pt,#thx .ic{display:none}#thx h2{animation:none}#thx .sw path{stroke-dashoffset:0;animation:none!important}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var o=document.createElement('div');o.id='thx';o.setAttribute('role','status');o.setAttribute('aria-live','polite');
  var n=document.documentElement.clientWidth<600?12:20,pt='';
  for(var i=0;i<n;i++){pt+='<i class="pt" style="left:'+(Math.random()*100)+'%;--s:'+(9+Math.random()*9)+'px;--d:'+(3.2+Math.random()*2.4)+'s;--w:'+(Math.random()*1.4)+'s;--x:'+((Math.random()-.5)*160)+'px;--r:'+(Math.random()*540-270)+'deg"></i>'}
  var ic='',m=document.documentElement.clientWidth<600?9:14;
  for(var k=0;k<m;k++){ic+='<i class="ic" style="left:'+(Math.random()*100)+'%;--s:'+(16+Math.random()*16)+'px;--d:'+(3.8+Math.random()*2.6)+'s;--w:'+(Math.random()*1.6)+'s;--x:'+((Math.random()-.5)*120)+'px;--r:'+(Math.random()*360-180)+'deg"></i>'}
  o.innerHTML=pt+ic+'<div class="tbx"><h2>Bon appétit</h2><svg class="sw" viewBox="0 0 150 18" aria-hidden="true"><path d="M4 11C38 2 92 17 146 5"/></svg><p id="thx-m">Enjoy your meal</p><small id="thx-s"></small></div>';
  document.body.appendChild(o);
  var tm=0;
  function hide(){o.classList.remove('on');clearTimeout(tm)}
  o.addEventListener('click',hide);
  function show(sub){document.getElementById('thx-s').textContent=sub||'';o.classList.remove('on');void o.offsetWidth;o.classList.add('on');clearTimeout(tm);tm=setTimeout(hide,5200)}
  document.addEventListener('click',function(e){
    if(e.target.closest&&e.target.closest('#place')){setTimeout(function(){show('Your order is in. We will have it hot and ready.')},350)}
  },true);
  function watch(){var b=document.querySelector('.rs');if(!b)return;
    new MutationObserver(function(){if(b.classList.contains('done'))show('Your request is in. See you very soon.')}).observe(b,{attributes:true,attributeFilter:['class']})}
  if(document.readyState!=='loading')watch();else document.addEventListener('DOMContentLoaded',watch);
})();
