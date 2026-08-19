(function () {
  'use strict';

  /* ── Skip all animations if user prefers reduced motion ── */
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* ── Stagger delay for grid children ── */
  document.querySelectorAll('.stagger-children').forEach(function (parent) {
    Array.from(parent.children).forEach(function (child, i) {
      var delay = Math.min(i * 100, 400);
      child.style.transitionDelay = delay + 'ms';
    });
  });

  /* ── IntersectionObserver scroll reveals ── */
  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
    .forEach(function (el) {
      revealObserver.observe(el);
    });

  /* ── Counter animation for .count-up elements ── */
  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function animateCounter(el) {
    var target   = parseFloat(el.dataset.target) || 0;
    var suffix   = el.dataset.suffix  || '';
    var prefix   = el.dataset.prefix  || '';
    var decimals = el.dataset.decimals ? parseInt(el.dataset.decimals, 10) : 0;
    var duration = 1200;
    var start    = null;

    function step(timestamp) {
      if (!start) start = timestamp;
      var elapsed  = timestamp - start;
      var progress = Math.min(elapsed / duration, 1);
      var eased    = easeOutCubic(progress);
      var value    = target * eased;
      el.textContent = prefix + value.toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  var counterObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll('.count-up').forEach(function (el) {
    counterObserver.observe(el);
  });

  /* ── Hero parallax (desktop only) ── */
  var hero = document.querySelector('.hero');
  if (hero && window.innerWidth > 992) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(function () {
          var offset = window.scrollY;
          hero.style.backgroundPositionY = 'calc(50% + ' + (offset * 0.35) + 'px)';
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ── SVG line draw observer ── */
  var lineObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          lineObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  document.querySelectorAll('.line-draw').forEach(function (el) {
    lineObserver.observe(el);
  });

})();
