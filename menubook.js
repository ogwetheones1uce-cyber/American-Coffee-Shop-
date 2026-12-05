(function () {
  'use strict';
  var root = document.getElementById('mb'); if (!root) return;
  var $ = function (s) { return root.querySelector(s); };
  var stage = $('.mb-stage'), wrap = $('.mb-wrap'), shift = $('.mb-shift'), book = $('.mb-book'), cv = $('.mb-fx'),
      tabsEl = $('.mb-tabs'), dotsEl = $('.mb-dots'), prevB = $('.mb-prev'), nextB = $('.mb-next'), hint = $('.mb-hint');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mq = matchMedia('(max-width: 820px)');
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  /* same key rule the site's cart uses, so the + buttons feed the same order */
  var key = function (n, p) { return n.toLowerCase().replace(/[^a-z0-9]+/g, '-') + Math.round(p * 100); };

  /* ---------- content: [name, price, description, display name] ---------- */
  var D = {
    bf: [['Two Eggs, Your Way', 6.99, 'Prepared the way you like'], ['Two Eggs with Bacon, Ham or Sausage', 9.99], ['One Egg, Pancake and Meat', 8.99, 'Bacon, sausage or ham'],
      ['Eggs Benedict', 11.99, 'Poached eggs, Canadian bacon, English muffin, hollandaise'], ['Biscuits and Gravy', 7.99], ['Breakfast Bowl', 11.99, 'Home fries, veggies, scrambled eggs, cheddar, bacon'], ['NY Steak and Eggs', 13.99]],
    om: [['Denver Omelet', 9.99, 'Tomato and onion'], ['Western Omelet', 10.99, 'Ham, onion and green pepper'], ['Greek Omelet', 10.99, 'Tomato, onion and feta'], ['Veggie Omelet', 10.99, 'Spinach, onion, peppers, tomato, mushroom'],
      ["Meat Lover's Omelet", 11.99, 'Bacon, ham and sausage'], ['Short Stack', 6.49, 'Two pancakes'], ['Waffle', 5.99], ['French Toast', 8.99]],
    sp: [['Cuban Eggs Benedict', 13.99, 'Shredded pork on Cuban bread with ham, Swiss, pickles and mustard, topped with poached eggs and hollandaise'], ['Spanish Omelet', 9.99, 'Ham, tomatoes, onions and green peppers'],
      ['Perico', 9.99, 'Scrambled eggs, ham, peppers, onions and tomatoes'], ['Huevos Rancheros', 10.99], ['Breakfast Burrito', 9.99, 'Ham, tomatoes, onions, green peppers and American cheese'],
      ['Sweet Plantains Omelet', 10.99], ['Cuban Toast with Cream Cheese', 5.29]],
    sb: [['Cuban Sandwich', 11.99, 'Ham, roast pork, Swiss cheese, pickles and mustard'], ['Pan con Lechón', 10.99, 'Shredded pork with grilled onions and provolone'], ['Cheeseburger', 10.99],
      ['Bacon Cheeseburger', 11.99], ['Patty Melt', 10.99], ['Turkey Club', 10.99]],
    lp: [['Steak Palomilla', 12.99, 'Grilled pounded steak'], ['NY Steak', 14.99], ['Pollo a la Plancha', 12.99, 'Grilled chicken breast'], ['Lechón Asado', 11.99, 'Shredded roast pork'],
      ['Chuleta de Puerco', 11.99, 'Grilled pork chop'], ['Masas de Puerco', 11.99, 'Pork chunks']],
    dr: [['Café con Leche, small', 3.25, 'The house specialty. Decaf available', 'Café con Leche, small'], ['Café con Leche, large', 4.25], ['Cappuccino', 4.99], ['Cortadito', 2.75, 'Dark espresso with a shot of milk'],
      ['Espresso', 2.75], ['Spanish Iced Coffee', 4.99, 'Sweet espresso with half & half'], ['Hot Chocolate', 2.99], ['Lemonade', 3.29]],
    ks: [['Kids Shaped Pancake', 4.49], ['Chicken Tenders with Fries', 7.99], ['Wacky Waffle', 10.99, 'Strawberries, Nutella and whipped cream'], ['Grilled Cheese Sandwich with Fries', 7.99],
      ['Home Fries or Grits', 3.99], ['Sweet Plantains', 3.59], ['French Fries', 3.25]]
  };
  var TABS = [['Breakfast', 2], ['Omelets', 3], ['Spanish', 4], ['Sandwiches', 5], ['Lunch', 6], ['Drinks', 7], ['Kids', 8]];
  var TOC = [['Breakfast', 2], ['Omelets & Griddle', 3], ['Spanish Corner', 4], ['Sandwiches & Burgers', 5], ['Lunch Plates', 6], ['Coffee & Drinks', 7], ['Kids & Sides', 8]];

  function rows(items) {
    return '<div class="mb-rows">' + items.map(function (it) {
      return '<div><div class="mb-rt"><span class="mb-rn">' + esc(it[3] || it[0]) + '</span><i class="mb-rdots"></i><span class="mb-rp">' + it[1].toFixed(2) + '</span>' +
        '<button class="mb-add" type="button" data-add="' + key(it[0], it[1]) + '" aria-label="Add ' + esc(it[0]) + ' to order">+</button></div>' +
        (it[2] ? '<div class="mb-rd">' + esc(it[2]) + '</div>' : '') + '</div>';
    }).join('') + '</div>';
  }
  function head(sub, title) {
    var c = title.length > 18 ? 'sm' : title.length > 13 ? 'md' : '';
    return '<div class="mb-h"><small>' + esc(sub) + '</small><h3 class="mb-gold ' + c + '">' + esc(title) + '</h3><i class="mb-orn"></i></div>';
  }
  var foot = function (n) { return '<div class="mb-pf">' + (n < 10 ? '0' : '') + n + '</div>'; };
  var photo = function (src, pos) { return '<figure class="mb-ph"><img src="' + src + '" alt="" loading="lazy" style="object-position:' + (pos || '50% 50%') + '"></figure>'; };
  var note = function (t) { return '<p class="mb-note">' + esc(t) + '</p>'; };
  function menuPage(n, sub, title, nt, items, ph) { return '<div class="mb-pg">' + head(sub, title) + (nt ? note(nt) : '') + (ph || '') + rows(items) + foot(n) + '</div>'; }

  function page(n) {
    switch (n) {
      case 0: return '<div class="mb-cv"><i class="mb-hinge"></i><i class="mb-cc a"></i><i class="mb-cc b"></i><i class="mb-cc c"></i><i class="mb-cc d"></i>' +
        '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 26h30v12a14 14 0 0 1-14 14h-2a14 14 0 0 1-14-14z"/><path d="M44 29h4a5 5 0 0 1 0 10h-5"/><path d="M10 56h38"/><path d="M22 8c-3 3 3 5 0 9M30 6c-3 3 3 5 0 9M38 8c-3 3 3 5 0 9"/></svg>' +
        '<div class="t1 mb-gold">AMERICAN</div><div class="t2 mb-gold">COFFEE SHOP</div><div class="t3">OAKLAND PARK · FLORIDA</div>' +
        '<div class="t4 mb-gold">MENU</div><div class="t5">BREAKFAST · LUNCH · CAFÉ CON LECHE</div></div>';
      case 1: return '<div class="mb-pg"><div class="mb-h"><small>Welcome</small><h3 class="mb-gold md">Café con Leche</h3><i class="mb-orn"></i></div>' + photo('img/coffee-book.jpg', '50% 62%') +
        '<p class="mb-p">Diner breakfasts, Cuban sandwiches and Latin lunch plates, served fresh in Oakland Park.</p><div class="mb-toc">' +
        TOC.map(function (t) { return '<button type="button" data-goto="' + t[1] + '"><span class="mb-rn">' + esc(t[0]) + '</span><i class="mb-rdots"></i><span class="mb-rp">0' + t[1] + '</span></button>'; }).join('') + '</div></div>';
      case 2: return menuPage(2, 'Morning', 'Breakfast', 'Served with home fries or grits and toast.', D.bf);
      case 3: return menuPage(3, 'Omelets · Griddle', 'Omelets & Griddle', 'Omelets come with home fries or grits and toast.', D.om);
      case 4: return menuPage(4, 'Cuban · Spanish', 'Spanish Corner', 'Served with home fries, except the Cuban toast.', D.sp);
      case 5: return menuPage(5, 'Lunch', 'Sandwiches & Burgers', 'Burgers with fries. Sandwiches with potato salad or home fries.', D.sb, photo('img/burger.jpg', '50% 55%'));
      case 6: return menuPage(6, 'Lunch', 'Lunch Plates', 'With white rice, black beans, and sweet plantains or tostones.', D.lp, photo('img/steak.jpg', '50% 50%'));
      case 7: return menuPage(7, 'Coffee bar', 'Coffee & Drinks', 'Regular or almond milk. Add caramel, vanilla, French vanilla or hazelnut.', D.dr);
      case 8: return menuPage(8, 'Little ones · Extras', 'Kids & Sides', '', D.ks);
      case 9: return '<div class="mb-pg"><div class="mb-h"><small>Visit</small><h3 class="mb-gold">Come In</h3><i class="mb-orn"></i></div>' + photo('img/coffee-window.jpg', '12% 82%') +
        '<div class="mb-info"><div><b>Find us</b>41 Prospect Rd<br>Oakland Park, FL 33334</div><div><b>Hours</b>Mon to Sat 6:30 AM to 3:00 PM<br>Sunday 7:00 AM to 2:00 PM</div><div><b>Call</b>954-772-8850</div></div>' +
        '<div class="mb-btns"><a class="mb-btn" href="https://www.google.com/maps/dir/?api=1&destination=41+Prospect+Rd+Oakland+Park+FL+33334" target="_blank" rel="noopener">Get directions</a></div>' + foot(9) + '</div>';
      default: return '<div class="mb-pg" style="justify-content:center;text-align:center"><div class="mb-h"><small>Thank you</small><h3 class="mb-gold md">See You Soon</h3><i class="mb-orn"></i></div>' +
        '<p class="mb-p">Build your order from any page, then send it in for pickup.</p><div class="mb-btns"><button class="mb-btn fill" type="button" data-cart="1">Open your order</button><button class="mb-btn" type="button" data-goto="1">Back to the start</button></div></div>';
    }
  }

  /* ---------- state ---------- */
  var single = false, N = 0, MAX = 0, state = 0, leaves = [], ang = [], tok = [], moving = {};
  var tgt = function (n) { return single ? n : Math.ceil(n / 2); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  function face(cls, html) { var f = document.createElement('div'); f.className = 'mb-face ' + cls; f.innerHTML = html + '<i class="mb-shade"></i>'; return f; }
  function build() {
    book.innerHTML = ''; leaves = []; ang = []; tok = []; moving = {};
    single = mq.matches; wrap.classList.toggle('mb-single', single);
    var i, lf;
    if (single) { N = 11; MAX = 10; } else { N = 5; MAX = 5; }
    if (!single) { var b = document.createElement('div'); b.className = 'mb-board'; b.innerHTML = '<div class="mb-r" style="position:absolute;inset:0">' + page(10) + '</div>'; book.appendChild(b); }
    for (i = 0; i < N; i++) {
      lf = document.createElement('div'); lf.className = 'mb-leaf';
      if (single) { lf.appendChild(face(i === 0 ? 'mb-cover' : 'mb-r', page(i))); var bk = face('mb-back mb-paper', ''); lf.appendChild(bk); }
      else { lf.appendChild(face(i === 0 ? 'mb-cover' : 'mb-r', page(2 * i))); lf.appendChild(face('mb-back mb-l', page(2 * i + 1))); }
      book.appendChild(lf); leaves.push(lf); ang.push(0); tok.push(0);
    }
    for (i = 0; i < N; i++) if (i < state) ang[i] = -180;
    for (i = 0; i < N; i++) paint(i);
    shiftBook(); ui();
  }
  function paint(k) {
    var a = ang[k], lf = leaves[k]; if (!lf) return;
    lf.style.transform = 'rotateY(' + a + 'deg)';
    lf.style.zIndex = a < -90 ? (k + 1) : (100 - k);
    var sh = lf.querySelectorAll('.mb-shade'), m = Math.abs(a);
    sh[0].style.opacity = m <= 90 ? (m / 90) * 0.6 : 0;
    sh[1].style.opacity = m > 90 ? ((180 - m) / 90) * 0.6 : 0;
    if (k === 0) shiftBook();
  }
  function f0() { return clamp(-ang[0] / 180, 0, 1); }
  function shiftBook() {
    if (single || !ang.length) { shift.style.transform = 'none'; return; }
    var e = f0(); e = e * e * (3 - 2 * e);
    shift.style.transform = 'translateX(' + (-25 * (1 - e)) + '%)';
  }

  /* ---------- animation ---------- */
  function tween(k, to, dur, delay) {
    var from = ang[k], my = ++tok[k];
    if (reduce) { ang[k] = to; paint(k); return; }
    moving[k] = 1; fxStart();
    setTimeout(function () {
      if (tok[k] !== my) return;
      var t0 = null;
      (function step(ts) {
        if (tok[k] !== my) return;
        if (t0 === null) t0 = ts;
        var p = Math.min(1, (ts - t0) / dur), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        ang[k] = from + (to - from) * e; paint(k);
        if (p < 1) requestAnimationFrame(step); else delete moving[k];
      })(performance.now());
    }, delay);
  }
  function go(t) {
    t = clamp(t, 0, MAX); if (t === state) return;
    var i, dur = single ? 650 : 950;
    if (t > state) for (i = state; i < t; i++) tween(i, -180, dur, Math.min((i - state) * (single ? 70 : 150), 700));
    else for (i = state - 1; i >= t; i--) tween(i, 0, dur, Math.min((state - 1 - i) * (single ? 70 : 150), 700));
    state = t; ui(); gone();
  }
  function gone() { hint.classList.add('gone'); }
  function ui() {
    var vis = single ? [state] : (state === 0 ? [0] : [2 * state - 1, 2 * state]);
    Array.prototype.forEach.call(tabsEl.children, function (b) { b.classList.toggle('on', vis.indexOf(+b.getAttribute('data-n')) > -1); });
    var dots = dotsEl.children; if (dots.length !== MAX + 1) { dotsEl.innerHTML = ''; for (var i = 0; i <= MAX; i++) { var d = document.createElement('button'); d.type = 'button'; d.className = 'mb-dot'; d.setAttribute('data-s', i); d.setAttribute('aria-label', 'Go to page ' + (i + 1)); dotsEl.appendChild(d); } dots = dotsEl.children; }
    Array.prototype.forEach.call(dots, function (d, i) { d.classList.toggle('on', i === state); });
    prevB.disabled = state <= 0; nextB.disabled = state >= MAX;
  }
  tabsEl.innerHTML = TABS.map(function (t) { return '<button class="mb-tab" type="button" role="tab" data-n="' + t[1] + '">' + t[0] + '</button>'; }).join('');
  root.addEventListener('click', function (e) {
    var t = e.target.closest('.mb-tab'); if (t) { go(tgt(+t.getAttribute('data-n'))); return; }
    var d = e.target.closest('.mb-dot'); if (d) { go(+d.getAttribute('data-s')); return; }
    var g = e.target.closest('[data-goto]'); if (g) { go(tgt(+g.getAttribute('data-goto'))); return; }
    if (e.target.closest('[data-cart]')) { var c = document.getElementById('cart-btn'); if (c) c.click(); }
  });
  prevB.addEventListener('click', function () { go(state - 1); });
  nextB.addEventListener('click', function () { go(state + 1); });
  stage.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { go(state + 1); e.preventDefault(); } else if (e.key === 'ArrowLeft') { go(state - 1); e.preventDefault(); } });

  /* ---------- drag to turn ---------- */
  var dr = null;
  book.addEventListener('pointerdown', function (e) {
    if (e.button > 0 || e.target.closest('button,a')) return;
    dr = { x: e.clientX, y: e.clientY, t: performance.now(), dir: 0, k: -1, id: e.pointerId, on: false };
  });
  book.addEventListener('pointermove', function (e) {
    if (!dr || e.pointerId !== dr.id) return;
    var dx = e.clientX - dr.x;
    if (!dr.dir) {
      if (Math.abs(dx) < 8) return;
      if (Math.abs(e.clientY - dr.y) > Math.abs(dx) * 1.4) { dr = null; return; }
      var dir = dx < 0 ? 1 : -1, k = dir > 0 ? state : state - 1;
      if ((dir > 0 && state >= MAX) || (dir < 0 && state <= 0)) { dr = null; return; }
      dr.dir = dir; dr.k = k; dr.on = true; tok[k]++; moving[k] = 1; fxStart(); gone();
      try { book.setPointerCapture(e.pointerId); } catch (er) {}
    }
    var w = stage.getBoundingClientRect().width * (single ? 0.8 : 0.45);
    dr.p = clamp(Math.abs(dx) / w, 0, 1);
    ang[dr.k] = dr.dir > 0 ? -180 * dr.p : -180 * (1 - dr.p); paint(dr.k);
  });
  function endDrag(e) {
    if (!dr || e.pointerId !== dr.id) return;
    var d = dr; dr = null;
    if (d.on) {
      var v = Math.abs(e.clientX - d.x) / Math.max(1, performance.now() - d.t);
      if (d.p > 0.28 || v > 0.6) { state += d.dir; tween(d.k, d.dir > 0 ? -180 : 0, 520, 0); } else tween(d.k, d.dir > 0 ? 0 : -180, 420, 0);
      ui();
    } else if (e.type === 'pointerup') {
      var r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
      if (single) { if (x > 0.62) go(state + 1); else if (x < 0.38) go(state - 1); }
      else { if (x > 0.8) go(state + 1); else if (x < 0.2) go(state - 1); }
    }
  }
  book.addEventListener('pointerup', endDrag);
  book.addEventListener('pointercancel', endDrag);

  /* ---------- gold dust + glowing fold ---------- */
  var ctx = cv.getContext('2d'), parts = [], fxOn = false, CW = 0, CH = 0, lastT = 0;
  function sizeFx() { var r = stage.getBoundingClientRect(), dp = Math.min(window.devicePixelRatio || 1, 2); CW = r.width; CH = r.height; cv.width = CW * dp; cv.height = CH * dp; ctx.setTransform(dp, 0, 0, dp, 0, 0); }
  function fxStart() { if (reduce || fxOn) return; fxOn = true; lastT = performance.now(); requestAnimationFrame(fxFrame); }
  function fxFrame(now) {
    var dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
    ctx.clearRect(0, 0, CW, CH); ctx.globalCompositeOperation = 'lighter';
    var any = false;
    Object.keys(moving).forEach(function (k) {
      var th = Math.abs(ang[k]) * Math.PI / 180, s = Math.sin(th); if (s < 0.05) return; any = true;
      var w = single ? CW : CW / 2, x0 = single ? 0 : CW / 2 + (-0.25 * (1 - (function () { var e = f0(); return e * e * (3 - 2 * e); })())) * CW, ex = x0 + w * Math.cos(th);
      var g = ctx.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, 'rgba(255,205,120,0)'); g.addColorStop(.5, 'rgba(255,214,130,' + (.6 * s) + ')'); g.addColorStop(1, 'rgba(255,180,80,0)');
      ctx.strokeStyle = g; ctx.lineWidth = 2.2; ctx.shadowColor = 'rgba(255,190,90,.9)'; ctx.shadowBlur = 16 * s;
      ctx.beginPath(); ctx.moveTo(ex, CH * .03); ctx.quadraticCurveTo(ex + w * .05 * s, CH * .52, ex, CH * .97); ctx.stroke(); ctx.shadowBlur = 0;
      for (var i = 0, n = Math.ceil(5 * s); i < n; i++) parts.push({ x: ex + (Math.random() - .5) * 8, y: CH * (.12 + Math.random() * .8), vx: (Math.random() - .5) * 34, vy: -(10 + Math.random() * 55), l: 0, m: .7 + Math.random() * .8, r: .8 + Math.random() * 2.2 });
    });
    parts = parts.filter(function (p) { p.l += dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.l >= p.m) return false; var a = (1 - p.l / p.m) * .9;
      ctx.fillStyle = 'rgba(255,206,120,' + (a * .2) + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 3, 0, 6.283); ctx.fill();
      ctx.fillStyle = 'rgba(255,232,170,' + a + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); return true; });
    if (any || parts.length || Object.keys(moving).length) requestAnimationFrame(fxFrame); else { fxOn = false; ctx.clearRect(0, 0, CW, CH); }
  }

  /* ---------- setup ---------- */
  function onMode() { var s = state; if (mq.matches) state = s === 0 ? 0 : 2 * s - 1; else state = Math.ceil(s / 2); build(); sizeFx(); }
  if (mq.addEventListener) mq.addEventListener('change', onMode); else mq.addListener(onMode);
  if ('ResizeObserver' in window) new ResizeObserver(sizeFx).observe(stage);
  build(); sizeFx();
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); setTimeout(function () { if (state === 0) go(1); }, 900); } }, { threshold: 0.5 });
    io.observe(stage);
  }
})();
