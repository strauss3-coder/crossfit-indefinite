/* ============================================================
   navigation.js
   CrossFit Indefinite — header & navigation behaviour.
   · Mobile off-canvas toggle
   · Sticky-header scroll state
   · Active-link highlighting
   Depends on: utils.js (window.CFI)
   ============================================================ */
(function () {
  'use strict';
  const CFI = window.CFI || {};

  CFI.ready(function () {
    const header = CFI.qs('#site-header');
    const toggle = CFI.qs('.nav__toggle');
    const menu   = CFI.qs('.nav__menu');

    /* --- Mobile menu toggle --- */
    if (toggle && menu) {
      const closeMenu = () => {
        menu.classList.remove('is-open');
        toggle.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('no-scroll');
      };

      CFI.on(toggle, 'click', () => {
        const open = menu.classList.toggle('is-open');
        toggle.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        document.body.classList.toggle('no-scroll', open);
      });

      // Close on link tap
      CFI.qsa('.nav__link', menu).forEach((link) =>
        CFI.on(link, 'click', closeMenu));

      // Close on Escape
      CFI.on(document, 'keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
      });
    }

    /* --- Sticky header scroll state --- */
    if (header) {
      const onScroll = CFI.throttle(() => {
        header.classList.toggle('is-scrolled', window.scrollY > 20);
      }, 100);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    /* --- Active link based on current path --- */
    const path = window.location.pathname.split('/').pop() || 'index.html';
    CFI.qsa('.nav__link').forEach((link) => {
      const href = link.getAttribute('href');
      if (!href) return;
      const target = href.split('/').pop();
      if (target === path || (path === 'index.html' && (href === '/' || href === 'index.html'))) {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'page');
      }
    });
  });
})();
