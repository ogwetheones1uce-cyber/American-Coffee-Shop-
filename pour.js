/* Café con Leche pour transition for "Explore Menu". Remove the <script src="pour.js"> tag to fall back to a plain glide. */
(function () {
  'use strict';
  var cv, gl, pr, U = {}, txt, busy = false;
  function init() {
    if (cv) return !!gl;
    cv = document.createElement('canvas');
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;z-index:9998;pointer-events:none;display:none';
    gl = cv.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true });
    if (!gl) { cv = null; return false; }
    var VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    var FS = 'precision mediump float;uniform vec2 R;uniform float T,P,M;' +
      'float h(vec2 c){return fract(sin(dot(c,vec2(127.1,311.7)))*43758.5453);}' +
      'void main(){vec2 uv=gl_FragCoord.xy/R;float a=R.x/R.y;' +
      'float inc=-0.2+0.2*(sin(((T*0.5+uv.x)*0.4)*20.)*0.5+0.5);' +
      'float v=uv.y+uv.x*inc;' +
      'float e=(M<.5)?mix(inc,1.,P):mix(inc,1.,P);' +
      'float aa=1.5/R.y;' +
      'float m=(M<.5)?(1.-smoothstep(e-aa,e+aa,v)):smoothstep(e-aa,e+aa,v);' +
      'if(m<.002)discard;' +
      'float d=(M<.5)?(e-v):(v-e);' +
      'vec3 deep=vec3(.36,.18,.07),mid=vec3(.79,.54,.30),cr=vec3(.96,.88,.74);' +
      'vec3 c=mix(mid,deep,smoothstep(.05,.9,clamp(d*1.2+(1.-uv.y)*.25,0.,1.)));' +
      'vec2 g=vec2(uv.x*a,uv.y-T*.06)*11.;vec2 id=floor(g);vec2 f=fract(g)-.5;float hh=h(id);' +
      'vec2 o=vec2(h(id+3.1)-.5,h(id+7.7)-.5)*.5;' +
      'float rr=.08+.14*hh;float dist=length(f-o);' +
      'float bub=(hh>.55)?smoothstep(rr,rr-.05,dist)-smoothstep(rr-.05,rr-.1,dist):0.;' +
      'float hi=(hh>.55)?smoothstep(.06,.0,length(f-o-vec2(-.04,.05)))*.6:0.;' +
      'c=mix(c,cr,bub*.35+hi*.25);' +
      'float rim=smoothstep(.014,0.,d)*step(0.,d);' +
      'c=mix(c,cr,rim*.9);' +
      'gl_FragColor=vec4(c*m,m);}';
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }
    pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { cv = null; gl = null; return false; }
        gl.useProgram(pr);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var a = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    ['R', 'T', 'P', 'M'].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    txt = document.createElement('div');
    txt.setAttribute('aria-hidden', 'true');
    txt.style.cssText = 'position:fixed;left:0;right:0;top:50%;transform:translateY(-50%) scale(.96);z-index:9999;pointer-events:none;text-align:center;opacity:0;transition:opacity .35s ease,transform .6s cubic-bezier(.22,1,.36,1);color:#fff1dc;text-shadow:0 2px 24px rgba(40,15,5,.55);font-family:Galada,cursive;font-size:clamp(2.4rem,9vw,5rem);line-height:1;display:none';
    txt.innerHTML = 'Café con Leche<small style="display:block;margin-top:.7rem;font-family:Manrope,sans-serif;font-weight:800;font-size:.8rem;letter-spacing:.3em;text-transform:uppercase;opacity:.75">Opening the menu</small>';
    document.body.appendChild(cv); document.body.appendChild(txt);
    return true;
  }
  function ease(p) { return p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }
  function size() {
    var d = Math.min(window.devicePixelRatio || 1, 1.25), w = Math.max(1, Math.round(innerWidth * d)), h = Math.max(1, Math.round(innerHeight * d));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U.R, cv.width, cv.height);
  }
  function draw(phase, p, now) {
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(U.T, (now / 1000) % 100); gl.uniform1f(U.P, p); gl.uniform1f(U.M, phase);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  /* returns true when the pour starts; scrollFn(y) must jump instantly while the screen is covered */
  window.__pourTo = function (y, done) {
    if (busy) return true;
    if (!init()) return false;
    busy = true;
    var IN = 900, HOLD = 380, OUT = 1000, t0 = null, jumped = false, shown = false;
    cv.style.display = 'block'; cv.style.pointerEvents = 'auto'; txt.style.display = 'block'; size();
    function jump() {
      if (window.__lenis && window.__lenis.scrollTo) { window.__lenis.scrollTo(y, { immediate: true, force: true }); }
      window.scrollTo(0, y);
    }
    function finish() {
      cv.style.display = 'none'; cv.style.pointerEvents = 'none'; txt.style.display = 'none'; txt.style.opacity = 0; busy = false;
      if (done) done();
    }
    function step(ts) {
      if (t0 === null) t0 = ts;
      var el = ts - t0;
      if (el < IN) { draw(0, ease(el / IN), ts); }
      else if (el < IN + HOLD) {
        draw(0, 1.02, ts);
        if (!jumped) { jumped = true; jump(); }
        if (!shown) { shown = true; txt.style.opacity = 1; txt.style.transform = 'translateY(-50%) scale(1)'; }
      } else if (el < IN + HOLD + OUT) {
        if (shown) { shown = false; txt.style.opacity = 0; txt.style.transform = 'translateY(-50%) scale(1.03)'; }
        draw(1, ease((el - IN - HOLD) / OUT), ts);
      } else { finish(); return; }
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    return true;
  };
})();
