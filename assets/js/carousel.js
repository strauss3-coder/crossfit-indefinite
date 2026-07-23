/* ============================================================
   carousel.js
   CrossFit Indefinite — review carousel + before/after slider.
   Depends on: utils.js (window.CFI)
   ============================================================ */
(function () {
  'use strict';
  const CFI = window.CFI || {};

  CFI.ready(function () {

    /* -----------------------------------------------------
       Review carousel(s) — [data-carousel] with a .carousel__track
       and prev/next buttons ([data-carousel-prev/next]).
    ----------------------------------------------------- */
    CFI.qsa('[data-carousel]').forEach((carousel) => {
      const track = CFI.qs('.carousel__track', carousel);
      if (!track) return;
      const step = () => {
        const slide = CFI.qs('.carousel__slide', track);
        return slide ? slide.getBoundingClientRect().width + 24 : track.clientWidth;
      };
      CFI.on(CFI.qs('[data-carousel-prev]', carousel), 'click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
      CFI.on(CFI.qs('[data-carousel-next]', carousel), 'click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
    });

    /* -----------------------------------------------------
       Before / After slider(s) — [data-ba-slider]
       Drag the handle (mouse / touch) to reveal the "before".
    ----------------------------------------------------- */
    CFI.qsa('[data-ba-slider]').forEach((slider) => {
      const before = CFI.qs('.ba-slider__before', slider);
      const handle = CFI.qs('.ba-slider__handle', slider);
      if (!before || !handle) return;

      const setPos = (clientX) => {
        const rect = slider.getBoundingClientRect();
        const pct = CFI.clamp(((clientX - rect.left) / rect.width) * 100, 0, 100);
        before.style.width = pct + '%';
        handle.style.left = pct + '%';
      };

      let dragging = false;
      const start = () => { dragging = true; };
      const stop = () => { dragging = false; };
      const move = (e) => {
        if (!dragging) return;
        const x = e.touches ? e.touches[0].clientX : e.clientX;
        setPos(x);
      };

      CFI.on(handle, 'mousedown', start);
      CFI.on(handle, 'touchstart', start, { passive: true });
      CFI.on(window, 'mouseup', stop);
      CFI.on(window, 'touchend', stop);
      CFI.on(window, 'mousemove', move);
      CFI.on(window, 'touchmove', move, { passive: true });
      // Click-to-position anywhere on the slider
      CFI.on(slider, 'click', (e) => { if (e.target !== handle) setPos(e.clientX); });
    });
  });
})();
