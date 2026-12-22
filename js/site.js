/* ============================================
   HILLSIDE AUTO — Unified site behavior
   (nav / overlay / scroll-top / sticky CTA /
   business-hours dot / fade-in) for subpages
   ============================================ */
(function () {
  'use strict';

  // --- Nav scroll state handled in unified scroll handler below ---
  var nav = document.getElementById('nav');

  // --- Mobile overlay ---
  var menuBtn = document.getElementById('menuBtn');
  var overlay = document.getElementById('navOverlay');
  if (menuBtn && overlay) {
    menuBtn.addEventListener('click', function () {
      menuBtn.classList.toggle('active');
      overlay.classList.toggle('active');
      var open = overlay.classList.contains('active');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    overlay.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        menuBtn.classList.remove('active');
        overlay.classList.remove('active');
        menuBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Business-hours dot (Mon–Sat 9:00–18:00 JST) ---
  var dot = document.querySelector('.stick-cta__dot');
  if (dot) {
    try {
      var jst = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Tokyo' }));
      var open = jst.getDay() >= 1 && jst.getDay() <= 6 && jst.getHours() >= 9 && jst.getHours() < 18;
      // Year-end closure: 27 Dec 2026 to 3 Jan 2027 (Japan time)
      var ymd = jst.getFullYear() * 10000 + (jst.getMonth() + 1) * 100 + jst.getDate();
      if (ymd >= 20261227 && ymd <= 20270103) open = false;
      if (!open) dot.classList.add('stick-cta__dot--closed');
    } catch (e) { /* keep default */ }
  }

  // --- Unified scroll handler (single rAF-throttled passive listener) ---
  var scrollBtn = document.getElementById('scrollTop');
  var stickCta = document.getElementById('stickCta');
  var scrollTick = false;
  var onScrollFrame = function () {
    var y = window.scrollY;
    if (nav) nav.classList.toggle('nav--scrolled', y > 50);
    if (scrollBtn) scrollBtn.classList.toggle('visible', y > 500);
    if (stickCta) {
      var docH = document.documentElement.scrollHeight;
      var winH = window.innerHeight;
      var nearBottom = y + winH > docH - 600;
      stickCta.classList.toggle('visible', y > winH * 0.5 && !nearBottom);
    }
    scrollTick = false;
  };
  window.addEventListener('scroll', function () {
    if (!scrollTick) { scrollTick = true; requestAnimationFrame(onScrollFrame); }
  }, { passive: true });
  onScrollFrame();
  if (scrollBtn) {
    scrollBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- Page-hero entrance (after fonts settle) ---
  (function () {
    var revealed = false;
    var reveal = function () { if (!revealed) { revealed = true; document.body.classList.add('hero-in'); } };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(reveal);
    setTimeout(reveal, 900);
  })();

  // --- Stagger reveals for card/step grids ---
  (function () {
    if (!('IntersectionObserver' in window)) return;
    var groups = ['.grid--3', '.grid--2', '.booking-methods', '.steps', '.accordion-group'];
    var stObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          Array.prototype.forEach.call(e.target.children, function (c) { c.classList.add('visible'); });
          stObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.08 });
    groups.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) {
        el.classList.remove('fade-in');
        el.classList.add('visible');
        Array.prototype.forEach.call(el.children, function (c, i) {
          c.classList.remove('fade-in');
          c.classList.add('st');
          c.style.transitionDelay = (i * 40) + 'ms';
        });
        stObs.observe(el);
      });
    });
  })();

  // --- Scroll-driven color: grayscale lifts at viewport center ---
  (function () {
    if (!('IntersectionObserver' in window)) return;
    var colorObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in-color'); colorObs.unobserve(e.target); }
      });
    }, { rootMargin: '-30% 0px -30% 0px' });
    document.querySelectorAll('main .section img').forEach(function (img) { colorObs.observe(img); });
  })();

  // --- Fade in (.fi) ---
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.fi').forEach(function (el) { obs.observe(el); });
  } else {
    document.querySelectorAll('.fi').forEach(function (el) { el.classList.add('visible'); });
  }
})();
