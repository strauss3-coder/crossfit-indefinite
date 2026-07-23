/* ============================================================
   animations.js
   CrossFit Indefinite — scroll animations & motion.
   · IntersectionObserver reveal / stagger
   · Parallax on [data-parallax]
   · Animated counters on [data-count]
   Depends on: utils.js (window.CFI), animations.css
   ============================================================ */
(function () {
  'use strict';
  const CFI = window.CFI || {};
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  CFI.ready(function () {

    /* -----------------------------------------------------
       Reveal on scroll (also handles [data-reveal-stagger])
    ----------------------------------------------------- */
    const revealEls = CFI.qsa('[data-reveal], [data-reveal-stagger]');

    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else if (revealEls.length) {
      const io = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

      revealEls.forEach((el) => io.observe(el));
    }

    /* -----------------------------------------------------
       Animated counters
    ----------------------------------------------------- */
    const counters = CFI.qsa('[data-count]');
    if (counters.length && 'IntersectionObserver' in window) {
      const runCounter = (el) => {
        const target = parseFloat(el.dataset.count) || 0;
        const suffix = el.dataset.suffix || '';
        const duration = 1400;
        if (reduceMotion) { el.textContent = target + suffix; return; }
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased).toLocaleString() + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      };
      const cio = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) { runCounter(entry.target); obs.unobserve(entry.target); }
        });
      }, { threshold: 0.6 });
      counters.forEach((el) => cio.observe(el));
    }

    /* -----------------------------------------------------
       Parallax
    ----------------------------------------------------- */
    const parallaxEls = CFI.qsa('[data-parallax]');
    if (parallaxEls.length && !reduceMotion) {
      const onScroll = CFI.throttle(() => {
        const y = window.scrollY;
        parallaxEls.forEach((el) => {
          const speed = parseFloat(el.dataset.parallax) || 0.2;
          el.style.transform = `translate3d(0, ${y * speed}px, 0)`;
        });
      }, 16);
      window.addEventListener('scroll', onScroll, { passive: true });
    }
  });
})();
