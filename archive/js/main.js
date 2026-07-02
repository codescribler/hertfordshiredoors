// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function() {
      navLinks.classList.toggle('active');
      this.textContent = navLinks.classList.contains('active') ? '\u2715' : '\u2630';
    });
  }

  // Modal
  const modal = document.querySelector('.modal-overlay');
  const openBtns = document.querySelectorAll('[data-modal="contact"]');
  const closeBtn = document.querySelector('.modal-close');

  openBtns.forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      if (modal) modal.classList.add('active');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', function() {
      modal.classList.remove('active');
    });
  }

  if (modal) {
    modal.addEventListener('click', function(e) {
      if (e.target === modal) modal.classList.remove('active');
    });
  }

  // Cookie banner
  var cookieBanner = document.querySelector('.cookie-banner');
  if (cookieBanner && !localStorage.getItem('cookies-accepted')) {
    cookieBanner.classList.add('active');
  }

  var acceptBtn = document.querySelector('.cookie-accept');
  if (acceptBtn) {
    acceptBtn.addEventListener('click', function() {
      localStorage.setItem('cookies-accepted', 'true');
      cookieBanner.classList.remove('active');
    });
  }

  // Character count for textareas
  document.querySelectorAll('textarea[maxlength]').forEach(function(textarea) {
    var counter = textarea.parentElement.querySelector('.char-count');
    if (counter) {
      textarea.addEventListener('input', function() {
        counter.textContent = this.value.length + ' of ' + this.maxLength;
      });
    }
  });

  // Contact form submission
  document.querySelectorAll('form').forEach(function(form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      window.location.href = pg('thank-you');
    });
  });

  // Scroll animations for .fade-up elements
  var fadeEls = document.querySelectorAll('.fade-up');
  if (fadeEls.length && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    fadeEls.forEach(function(el) { observer.observe(el); });
  } else {
    fadeEls.forEach(function(el) { el.classList.add('visible'); });
  }
});
