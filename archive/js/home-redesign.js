/* Hertfordshire Doors — cinematic homepage interactions */
(function () {
  'use strict';

  /* ---- Nav: solid on scroll ---- */
  var nav = document.getElementById('nav');
  function onScroll() {
    if (window.scrollY > 40) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Mobile menu ---- */
  var burger = document.getElementById('navBurger');
  if (burger) {
    burger.addEventListener('click', function () { nav.classList.toggle('is-open'); });
    document.querySelectorAll('#navLinks a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('is-open'); });
    });
  }

  /* ---- Scroll reveals ---- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
    // Hero reveals fire immediately on load
    document.querySelectorAll('.hero .reveal').forEach(function (el) { el.classList.add('in'); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---- Door rail: drag-to-scroll + progress bar ---- */
  var rail = document.getElementById('rail');
  var bar = document.getElementById('railBar');
  if (rail) {
    var down = false, startX = 0, startScroll = 0, moved = 0;

    rail.addEventListener('pointerdown', function (e) {
      down = true; moved = 0; startX = e.clientX; startScroll = rail.scrollLeft;
      rail.setPointerCapture(e.pointerId);
    });
    rail.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) { rail.classList.add('is-drag'); moved = Math.abs(dx); }
      rail.scrollLeft = startScroll - dx;
    });
    function release(e) {
      down = false;
      rail.classList.remove('is-drag');
      if (e && e.pointerId != null && rail.hasPointerCapture && rail.hasPointerCapture(e.pointerId)) {
        rail.releasePointerCapture(e.pointerId);
      }
    }
    rail.addEventListener('pointerup', release);
    rail.addEventListener('pointercancel', release);
    // Suppress click navigation right after a drag
    rail.addEventListener('click', function (e) {
      if (moved > 6) { e.preventDefault(); }
    }, true);

    function updateBar() {
      if (!bar) return;
      var max = rail.scrollWidth - rail.clientWidth;
      var pct = max > 0 ? rail.scrollLeft / max : 0;
      var track = 100 - 18; // bar is 18% wide
      bar.style.transform = 'translateX(' + (pct * track) + '%)';
    }
    rail.addEventListener('scroll', updateBar, { passive: true });
    window.addEventListener('resize', updateBar);
    updateBar();
  }
})();
