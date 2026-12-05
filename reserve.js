/* RESERVE module: table reservation + pre-order (demo, not connected to a backend) */
(function(){
  var sec=document.getElementById('reserve'); if(!sec) return;
  var MENU=window.__MENU||[], $=function(s,r){return (r||sec).querySelector(s)};
  var cores=navigator.hardwareConcurrency||4, mem=navigator.deviceMemory||4;
  var fine=window.matchMedia('(pointer:fine)').matches, reduce=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var hi=fine&&cores>=8&&mem>=4&&!reduce;           // strong device: animated border + pointer light
  var box=$('.rs'); if(hi) box.classList.add('hi');
  if(fine&&cores>=4&&!reduce){box.addEventListener('pointermove',function(e){var r=box.getBoundingClientRect();box.style.setProperty('--mx',(e.clientX-r.left)+'px');box.style.setProperty('--my',(e.clientY-r.top)+'px')})}
  var st={mode:'table',party:2,seat:'Any table',slot:'Breakfast',cat:0,cart:{}};
  function money(n){return '$'+n.toFixed(2)}
  function el(t,c,x){var e=document.createElement(t); if(c)e.className=c; if(x!=null)e.textContent=x; return e}
  /* mode switch */
  var modeBtns=sec.querySelectorAll('.rs-mode button');
  modeBtns.forEach(function(b){b.addEventListener('click',function(){st.mode=b.dataset.m;modeBtns.forEach(function(x){x.classList.toggle('on',x===b)});
    $('#rs-go').textContent=st.mode==='table'?'Request my table':'Send my pre-order';$('#rs-seatwrap').style.display=st.mode==='table'?'':'none';$('#rs-dl').textContent=st.mode==='table'?'Add dishes (optional)':'Choose your dishes';})});
  /* party stepper */
  var pv=$('#rs-pv');
  sec.querySelectorAll('.rs-step button').forEach(function(b){b.addEventListener('click',function(){st.party=Math.max(1,Math.min(20,st.party+(b.dataset.d==='+'?1:-1)));pv.textContent=st.party})});
  /* chips */
  function chips(id,key){var w=$(id);w.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;st[key]=b.dataset.v;w.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)})})}
  chips('#rs-seat','seat');chips('#rs-slot','slot');
  /* dishes */
  var tabs=$('#rs-tabs'),list=$('#rs-list');
  var CAT=MENU.filter(function(c){return c.groups&&c.groups.some(function(g){return g.i&&g.i.length})});
  function key(a,b){return a+'|'+b}
  function renderTabs(){tabs.textContent='';CAT.forEach(function(c,i){var b=el('button',i===st.cat?'on':'',c.label);b.type='button';b.addEventListener('click',function(){st.cat=i;renderTabs();renderList()});tabs.appendChild(b)})}
  function renderList(){list.textContent='';var c=CAT[st.cat];if(!c)return;
    c.groups.forEach(function(g){if(!g.i.length)return;list.appendChild(el('div','rs-g',g.t));
      g.i.forEach(function(it){var k=key(it[0],it[1]),q=(st.cart[k]||{}).qty||0,r=el('div','rs-it');
        r.appendChild(el('span','n',it[0]));r.appendChild(el('span','p',money(it[1])));
        var qd=el('div','rs-q'),m=el('button','','−'),n=el('b','',String(q)),p=el('button','','+');m.type=p.type='button';m.setAttribute('aria-label','Remove '+it[0]);p.setAttribute('aria-label','Add '+it[0]);
        function set(v){v=Math.max(0,Math.min(20,v));if(v)st.cart[k]={name:it[0],price:it[1],qty:v};else delete st.cart[k];n.textContent=v;renderSum(sumEl)}
        m.addEventListener('click',function(){set(((st.cart[k]||{}).qty||0)-1)});p.addEventListener('click',function(){set(((st.cart[k]||{}).qty||0)+1)});
        qd.appendChild(m);qd.appendChild(n);qd.appendChild(p);r.appendChild(qd);list.appendChild(r)})})}
  var sumEl=$('#rs-sum');
  function renderSum(t,plain){t.textContent='';var ks=Object.keys(st.cart),tot=0;
    if(!ks.length){t.appendChild(el('div','em','No dishes yet. Pick some from the list.'));return}
    ks.forEach(function(k){var c=st.cart[k],l=el('div','ln');l.appendChild(el('span','',c.qty+' × '+c.name));l.appendChild(el('span','',money(c.price*c.qty)));t.appendChild(l);tot+=c.price*c.qty});
    var o=el('div','tot');o.appendChild(el('span','','Estimated total'));o.appendChild(el('span','',money(tot)));t.appendChild(o)}
  renderTabs();renderList();renderSum(sumEl);
  /* submit */
  var name=$('#rs-name'),phone=$('#rs-phone');
  function bad(inp,on){inp.closest('.rs-f').classList.toggle('bad',on)}
  [name,phone].forEach(function(i){i.addEventListener('input',function(){bad(i,false)})});
  $('#rs-go').addEventListener('click',function(){
    var ok=true;
    if(name.value.trim().length<2){bad(name,true);ok=false}
    if(phone.value.replace(/[^0-9a-z@]/gi,'').length<5){bad(phone,true);ok=false}
    if(st.mode==='order'&&!Object.keys(st.cart).length){var s=$('#rs-sum');s.style.borderColor='#ff8a8a';setTimeout(function(){s.style.borderColor=''},1600);ok=false}
    if(!ok){var f=sec.querySelector('.bad input');if(f){f.focus({preventScroll:false})}return}
    var b=this;b.disabled=true;b.textContent='Sending…';
    setTimeout(function(){
      var code='ACS-'+Math.random().toString(36).slice(2,6).toUpperCase();
      $('#rs-code').textContent=code;
      var first=name.value.trim().split(/\s+/)[0];
      $('#rs-hello').textContent='Thank you, '+first+'!';
      $('#rs-msg').textContent=st.mode==='table'
        ?'Your table request for '+st.party+(st.party>1?' guests':' guest')+' ('+st.seat.toLowerCase()+', '+st.slot.toLowerCase()+') is in. We will confirm by phone or message shortly.'
        :'Your pre-order for '+st.slot.toLowerCase()+' pickup is in. We will confirm it by phone or message and have it hot when you arrive.';
      renderSum($('#rs-sum2'));
      if(!Object.keys(st.cart).length){$('#rs-sum2').style.display='none'}else{$('#rs-sum2').style.display=''}
      box.classList.add('done');b.disabled=false;
      glide(sec.offsetTop-80);
    },900);
  });
  $('#rs-again').addEventListener('click',function(){box.classList.remove('done');st.cart={};name.value='';phone.value='';$('#rs-go').textContent=st.mode==='table'?'Request my table':'Send my pre-order';renderList();renderSum(sumEl)});
  /* smooth glide to the section (works inside the app webview too) */
  function glide(y,cb){y=Math.max(0,y);var lenis=window.__lenis;
    if(lenis&&lenis.scrollTo){lenis.scrollTo(y,{duration:1.4,easing:function(t){return 1-Math.pow(1-t,4)}});return}
    var y0=window.pageYOffset,d=y-y0,t0=null,dur=Math.min(1600,500+Math.abs(d)*.25);
    if(reduce){window.scrollTo(0,y);return}
    (function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,4);window.scrollTo(0,y0+d*e);if(p<1)requestAnimationFrame(f)})(performance.now())}
  document.addEventListener('click',function(e){var a=e.target.closest('[data-reserve]');if(!a)return;e.preventDefault();
    var r=sec.getBoundingClientRect();glide(window.pageYOffset+r.top-70);setTimeout(function(){try{name.focus({preventScroll:true})}catch(x){}},1500)});
})();
