/* BURST module: snow + rose petals shower when the intro curtain lifts. Remove the BURST-INCLUDE line to delete. */
(function(){
  var ie=document.getElementById('intro');
  if(!ie||(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)||/[?&]nosnow\b/.test(location.search))return;
  var cv=document.createElement('canvas');
  cv.setAttribute('aria-hidden','true');
  cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:70;opacity:1;transition:opacity 1.2s ease';
  var cores=navigator.hardwareConcurrency||4, strong=cores>=8;
  var NP=strong?14:10, NS=strong?20:13, dpr=1, W=0,H=0,ctx=cv.getContext('2d'),P=[],t0=0,run=false;
  function size(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
  function mk(i,kind){
    var petal=kind==='p', d=i/(petal?NP:NS);
    return {k:petal, x:Math.random()*W, y:-20-Math.random()*H*.25, d:d*1100*Math.random()+Math.random()*600,
      vx:(Math.random()-.5)*1.6, vy:petal?1.4+Math.random()*1.4:.8+Math.random()*1.6,
      s:petal?7+Math.random()*7:4+Math.random()*5, r:Math.random()*6.28, vr:(Math.random()-.5)*.05,
      ph:Math.random()*6.28, sw:petal?.9+Math.random()*1.1:.4+Math.random()*.6, hue:Math.random()}
  }
  function petal(c,p,a){
    c.save();c.translate(p.x,p.y);c.rotate(p.r);c.scale(Math.cos(p.ph*1.3)*.55+.55,1);
    var s=p.s,g=c.createLinearGradient(0,-s,0,s);
    g.addColorStop(0,'rgba(255,214,232,'+a+')');g.addColorStop(1,p.hue>.5?'rgba(255,120,176,'+a+')':'rgba(244,92,150,'+a+')');
    c.fillStyle=g;c.beginPath();c.moveTo(0,-s);c.bezierCurveTo(s*.95,-s*.7,s*.8,s*.7,0,s);c.bezierCurveTo(-s*.8,s*.7,-s*.95,-s*.7,0,-s);c.fill();
    c.restore();
  }
  function flake(c,p,a){
    var s=p.s;
    c.save();c.translate(p.x,p.y);c.rotate(p.r*.6);
    c.shadowColor='rgba(70,170,255,.95)';c.shadowBlur=s*1.8;
    c.strokeStyle='rgba(165,222,255,'+a+')';c.lineWidth=Math.max(.8,s*.13);c.lineCap='round';
    c.beginPath();
    for(var k=0;k<6;k++){
      c.save();c.rotate(k*1.0472);
      c.moveTo(0,0);c.lineTo(s,0);
      c.moveTo(s*.55,0);c.lineTo(s*.8,s*.28);c.moveTo(s*.55,0);c.lineTo(s*.8,-s*.28);
      c.moveTo(s*.3,0);c.lineTo(s*.45,s*.14);c.moveTo(s*.3,0);c.lineTo(s*.45,-s*.14);
      c.restore();
    }
    c.stroke();
    c.beginPath();c.arc(0,0,s*.12,0,6.2832);c.fillStyle='rgba(230,247,255,'+a+')';c.fill();
    c.restore();
  }
  function frame(now){
    if(!run)return;
    var age=now-t0; ctx.clearRect(0,0,W,H);
    for(var i=0;i<P.length;i++){
      var p=P[i], life=age-p.d; if(life<0)continue;
      p.ph+=.045; p.r+=p.vr; p.x+=p.vx+Math.sin(p.ph*p.sw)*.9; p.y+=p.vy*(life<500?1.9-life/550:1);
      var a=Math.min(1,life/500)*(age>3800?Math.max(0,1-(age-3800)/1400):1);
      if(a<=0||p.y>H+30)continue;
      p.k?petal(ctx,p,a):flake(ctx,p,a*.9);
    }
    if(age<5200)requestAnimationFrame(frame);else{run=false;cv.remove()}
  }
  function go(){
    if(run)return; run=true; size(); document.body.appendChild(cv);
    for(var i=0;i<NP;i++)P.push(mk(i,'p')); for(var j=0;j<NS;j++)P.push(mk(j,'s'));
    t0=performance.now(); requestAnimationFrame(frame);
  }
  ie.addEventListener('animationstart',function(e){if(e.animationName==='introOut')setTimeout(go,420)});
  setTimeout(go,4600);
})();
