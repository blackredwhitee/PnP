/* ============================================================
   PnP Consulting — site chrome, reveals, metrics, nav, forms
   ============================================================ */
(function () {
  'use strict';

  /* ---- nav: shadow on scroll ---- */
  var nav = document.querySelector('.nav');
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle('scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---- mobile menu ---- */
  var burger = document.querySelector('.nav__burger');
  var menu = document.querySelector('.mobile-menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        menu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---- scroll reveal ---- */
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealEls = document.querySelectorAll('.reveal, .metric, .fw');
  if ('IntersectionObserver' in window && !prefersReduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          if (e.target.classList.contains('metric')) countUp(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('in');
      if (el.classList.contains('metric')) countUp(el);
    });
  }

  /* ---- metric count-up ---- */
  function countUp(metric) {
    var numEl = metric.querySelector('[data-count]');
    if (!numEl) return;
    var target = parseFloat(numEl.getAttribute('data-count'));
    var dec = (numEl.getAttribute('data-dec') | 0);
    if (prefersReduced) { numEl.textContent = target.toFixed(dec); return; }
    var dur = 1300, t0 = null;
    function tick(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      numEl.textContent = (target * eased).toFixed(dec);
      if (p < 1) requestAnimationFrame(tick);
      else numEl.textContent = target.toFixed(dec);
    }
    requestAnimationFrame(tick);
  }

  /* ---- contact form (demo) ---- */
  document.querySelectorAll('form[data-demo]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (form.querySelector('[name="name"]') || {}).value || 'вас';
      var wrap = form.parentElement;
      var ok = document.createElement('div');
      ok.className = 'form--ok';
      ok.innerHTML =
        '<div class="ok-mark">✓</div>' +
        '<div style="font-size:19px;font-weight:600;color:#fff;letter-spacing:-.01em">Заявка принята</div>' +
        '<p style="color:var(--d-soft);font-size:15px;margin-top:12px;line-height:1.5">' +
        'Спасибо, ' + name.split(' ')[0] + '. Свяжемся в течение рабочего дня,<br>чтобы согласовать время диагностики.</p>';
      form.style.transition = 'opacity .3s';
      form.style.opacity = '0';
      setTimeout(function () { form.replaceWith(ok); }, 300);
    });
  });

  /* ---- active nav link by filename ---- */
  var here = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.nav__links a, .mobile-menu a').forEach(function (a) {
    var href = a.getAttribute('href') || '';
    if (href === here || (here === 'index.html' && href === 'index.html')) a.classList.add('active');
  });
})();
