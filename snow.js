/* Gentle winter snowfall. Remove the <script src="snow.js"> tag to take it away. Add ?nosnow to the URL to test without it. */
(function () {
  'use strict';
  if (location.search.indexOf('nosnow') > -1) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var cv = document.createElement('canvas'), cx = cv.getContext('2d');
  if (!cx) return;
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;z-index:60;pointer-events:none;opacity:0;transition:opacity 2.5s ease';
  document.body.appendChild(cv);

  function sprite(size, stops) {
    var c = document.createElement('canvas'); c.width = c.height = size;
    var x = c.getContext('2d'), g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    stops.forEach(function (s) { g.addColorStop(s[0], s[1]); });
    x.fillStyle = g; x.fillRect(0, 0, size, size); return c;
  }
  var S_FAR = sprite(32, [[0, 'rgba(255,255,255,1)'], [.35, 'rgba(240,247,255,.85)'], [1, 'rgba(235,244,255,0)']]);
  var S_MID = sprite(48, [[0, 'rgba(255,255,255,1)'], [.3, 'rgba(244,249,255,.8)'], [.7, 'rgba(230,242,255,.25)'], [1, 'rgba(225,238,255,0)']]);
  var S_NEAR = sprite(96, [[0, 'rgba(255,255,255,.55)'], [.45, 'rgba(235,245,255,.35)'], [.8, 'rgba(225,238,255,.1)'], [1, 'rgba(220,235,255,0)']]);

  var W = 0, H = 0, D = 1, flakes = [], last = 0, lastScroll = window.pageYOffset || 0, running = false, started = false;
  function make(layer, init) {
    var f = { l: layer, ph: Math.random() * 6.28, fq: .4 + Math.random() * .9, a: 1 };
    if (layer === 0) { f.r = 1.4 + Math.random() * 1.4; f.v = 22 + Math.random() * 24; f.sw = 5 + Math.random() * 8; f.al = .45 + Math.random() * .35; f.sp = S_FAR; f.par = .12; }
    else if (layer === 1) { f.r = 2.6 + Math.random() * 2.4; f.v = 46 + Math.random() * 34; f.sw = 9 + Math.random() * 12; f.al = .6 + Math.random() * .3; f.sp = S_MID; f.par = .3; }
    else { f.r = 11 + Math.random() * 14; f.v = 95 + Math.random() * 60; f.sw = 14 + Math.random() * 16; f.al = .22 + Math.random() * .2; f.sp = S_NEAR; f.par = .6; }
    f.x = Math.random() * (W + 80) - 40;
    f.y = init ? Math.random() * H : -f.r * 2 - Math.random() * 60;
    return f;
  }
  function build() {
    var n = Math.max(95, Math.min(200, Math.round(W * H / 8200)));
    flakes = [];
    for (var i = 0; i < n; i++) flakes.push(make(i < n * .56 ? 0 : i < n * .9 ? 1 : 2, true));
  }
  function size() {
    D = Math.min(window.devicePixelRatio || 1, 1.5);
    W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * D); cv.height = Math.round(H * D);
    cx.setTransform(D, 0, 0, D, 0, 0);
    build();
  }
  function frame(ts) {
    if (!running) return;
    var dt = Math.min(.05, (ts - last) / 1000 || .016); last = ts;
    var t = ts / 1000, wind = Math.sin(t * .15) * 14 + Math.sin(t * .37 + 1.3) * 6;
    var sc = window.pageYOffset || 0, dS = sc - lastScroll; lastScroll = sc;
    cx.clearRect(0, 0, W, H);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.v * dt - dS * f.par;
      f.x += (wind * (.4 + f.l * .35) + Math.sin(t * f.fq + f.ph) * f.sw) * dt;
      if (f.y > H + f.r * 2) { flakes[i] = make(f.l, false); continue; }
      if (f.y < -H * .6) { f.y += H * 1.6; }
      if (f.x > W + 60) f.x = -40; else if (f.x < -60) f.x = W + 40;
      var tw = f.l === 2 ? 1 : .85 + .15 * Math.sin(t * 1.6 + f.ph);
      cx.globalAlpha = f.al * tw;
      var d = f.r * 2;
      cx.drawImage(f.sp, f.x - f.r, f.y - f.r, d, d);
    }
    cx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  function start() { if (running) return; running = true; last = performance.now(); lastScroll = window.pageYOffset || 0; requestAnimationFrame(frame); }
  function go() {
    if (started) return; started = true; size(); start();
    requestAnimationFrame(function () { cv.style.opacity = 1; });
  }
  var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(size, 150); });
  document.addEventListener('visibilitychange', function () { if (!started) return; if (document.hidden) running = false; else start(); });
  /* wait for the opening rain intro to finish */
  setTimeout(go, 4800);
})();
