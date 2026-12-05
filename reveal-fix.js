/* Safety net: makes sure every "data-reveal" block (like Hours and Find us) shows up even if the page height changed after the scroll triggers were measured. */
(function () {
  'use strict';
  var els = [].slice.call(document.querySelectorAll('[data-reveal]'));
  function refresh() { if (window.ScrollTrigger) ScrollTrigger.refresh(); }
  window.addEventListener('load', function () { [1500, 3500, 6500].forEach(function (t) { setTimeout(refresh, t); }); });
  function force(el) {
    if (parseFloat(getComputedStyle(el).opacity) >= 0.99) return;
    if (window.gsap) window.gsap.to(el, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', overwrite: 'auto', clearProps: 'transform' });
    else { el.style.opacity = 1; el.style.transform = 'none'; }
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target; io.unobserve(el);
        setTimeout(function () { force(el); }, 700);
      });
    }, { threshold: 0.05 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    setTimeout(function () { els.forEach(force); }, 4000);
  }
})();
