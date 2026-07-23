/* ============================================================
   gallery.js
   CrossFit Indefinite — masonry gallery filtering + lightbox.
   Works on any [data-gallery] container of [data-category] items.
   Depends on: utils.js (window.CFI)
   ============================================================ */
(function () {
  'use strict';
  const CFI = window.CFI || {};

  CFI.ready(function () {
    const gallery = CFI.qs('[data-gallery]');
    if (!gallery) return;

    /* --- Category filtering --- */
    const filters = CFI.qsa('[data-gallery-filter]');
    const items = CFI.qsa('.masonry__item', gallery);

    filters.forEach((btn) => CFI.on(btn, 'click', () => {
      filters.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const cat = btn.dataset.galleryFilter;
      items.forEach((item) => {
        const show = cat === 'all' || item.dataset.category === cat;
        item.style.display = show ? '' : 'none';
      });
    }));

    /* --- Lightbox --- */
    let lightbox = CFI.qs('#lightbox');
    if (!lightbox) {
      lightbox = document.createElement('div');
      lightbox.id = 'lightbox';
      lightbox.className = 'lightbox';
      lightbox.innerHTML =
        '<button class="lightbox__close" aria-label="Close">&times;</button>' +
        '<div class="lightbox__content"><div class="media-placeholder" data-label=""></div></div>';
      document.body.appendChild(lightbox);
    }
    const stage = CFI.qs('.media-placeholder', lightbox);
    const close = () => lightbox.classList.remove('is-open');

    items.forEach((item) => CFI.on(item, 'click', () => {
      const label = item.dataset.label || (item.querySelector('.media-placeholder') || {}).dataset?.label || 'Photo';
      if (stage) stage.setAttribute('data-label', label);
      lightbox.classList.add('is-open');
    }));

    CFI.on(CFI.qs('.lightbox__close', lightbox), 'click', close);
    CFI.on(lightbox, 'click', (e) => { if (e.target === lightbox) close(); });
    CFI.on(document, 'keydown', (e) => { if (e.key === 'Escape') close(); });
  });
})();
