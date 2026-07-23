/* ============================================================
   main.js
   CrossFit Indefinite — general initialisation / orchestration.
   Loads LAST. Wires up cross-cutting behaviours that don't
   belong to a specific feature module.
   Depends on: utils.js (window.CFI)
   ============================================================ */
(function () {
  'use strict';
  const CFI = window.CFI || {};
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  CFI.ready(function () {
    /* --- Lucide icons (loaded via CDN, attribute-based) --- */
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    /* --- Preloader: hide once everything has loaded --- */
    const preloader = CFI.qs('#preloader');
    if (preloader) {
      const hide = () => preloader.classList.add('is-hidden');
      if (document.readyState === 'complete') setTimeout(hide, 350);
      else window.addEventListener('load', () => setTimeout(hide, 350));
      // Safety net so it can never trap the page
      setTimeout(hide, 2500);
    }

    /* --- Soft page-transition on internal navigation --- */
    if (!reduceMotion) {
      CFI.qsa('a[href]').forEach((link) => {
        const href = link.getAttribute('href');
        const sameTab = !link.target || link.target === '_self';
        const internal = href && /\.html($|#|\?)/.test(href) && !href.startsWith('http');
        if (internal && sameTab && !href.startsWith('#')) {
          CFI.on(link, 'click', (e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey) return; // let new-tab work
            e.preventDefault();
            document.body.classList.add('is-leaving');
            setTimeout(() => { window.location.href = href; }, 220);
          });
        }
      });
    }

    /* --- Hero particle field --- */
    const field = CFI.qs('.particles');
    if (field && !reduceMotion) {
      const count = window.innerWidth < 768 ? 14 : 28;
      const frag = document.createDocumentFragment();
      for (let i = 0; i < count; i++) {
        const p = document.createElement('span');
        p.className = 'particle';
        const size = 3 + Math.random() * 5;
        p.style.left = Math.random() * 100 + '%';
        p.style.width = p.style.height = size + 'px';
        p.style.animationDuration = 8 + Math.random() * 12 + 's';
        p.style.animationDelay = -(Math.random() * 12) + 's';
        p.style.opacity = (0.15 + Math.random() * 0.35).toFixed(2);
        frag.appendChild(p);
      }
      field.appendChild(frag);
    }

    /* --- Dynamic copyright year --- */
    CFI.qsa('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

    /* --- Wire config-driven links (social / whatsapp / call / email / map) --- */
    CFI.qsa('[data-social="facebook"]').forEach((a) => { a.href = CFI.config.facebookUrl; });
    CFI.qsa('[data-social="instagram"]').forEach((a) => { a.href = CFI.config.instagramUrl; });
    CFI.qsa('[data-action="whatsapp"]').forEach((a) => { a.href = CFI.buildWhatsAppUrl('Hi CrossFit Indefinite, I have an enquiry.'); a.target = '_blank'; a.rel = 'noopener'; });
    CFI.qsa('[data-action="call"]').forEach((a) => { a.href = CFI.buildTelUrl(); });
    CFI.qsa('[data-action="email"]').forEach((a) => { a.href = CFI.buildMailtoUrl('Enquiry — CrossFit Indefinite', ''); });

    // Activate live map if a Google embed URL is configured
    if (CFI.config.mapEmbedUrl) {
      CFI.qsa('[data-map]').forEach((holder) => {
        holder.innerHTML = `<iframe src="${CFI.config.mapEmbedUrl}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="CrossFit Indefinite location"></iframe>`;
      });
    }

    /* --- Smooth-scroll for in-page anchors --- */
    CFI.qsa('a[href^="#"]').forEach((link) => {
      const id = link.getAttribute('href');
      if (id.length <= 1) return;
      CFI.on(link, 'click', (e) => {
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', id);
      });
    });

    /* --- Lazy-load images marked data-src (progressive enhancement) --- */
    const lazy = CFI.qsa('img[data-src]');
    if (lazy.length && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            obs.unobserve(img);
          }
        });
      }, { rootMargin: '200px' });
      lazy.forEach((img) => io.observe(img));
    }

    document.documentElement.classList.add('js-ready');
  });
})();
