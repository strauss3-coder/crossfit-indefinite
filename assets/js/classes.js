/* ============================================================
   classes.js
   CrossFit Indefinite — class & membership rendering + filtering.
   (Architecturally the "card grid" module: renders cards,
    handles category chip filters, exposes data to search.js.)
   Depends on: utils.js (window.CFI)
   ============================================================ */
(function () {
  'use strict';
  const CFI = window.CFI || {};

  /* -----------------------------------------------------
     Placeholder class timetable data.
     Replace with a CMS / JSON feed in production.
  ----------------------------------------------------- */
  const CLASSES = [
    { id: 1, name: 'CrossFit',            category: 'crossfit',    coach: 'CFI Coaches', time: 'Mon–Fri · 5:00 AM',  level: 'All levels', img: 'CrossFit Class' },
    { id: 2, name: 'HIIT',                category: 'hiit',        coach: 'Coach Deborah', time: 'Mon–Fri · 6:00 AM', level: 'All levels', img: 'HIIT Class' },
    { id: 3, name: 'CrossFit',            category: 'crossfit',    coach: 'CFI Coaches', time: 'Mon–Fri · 6:00 AM',  level: 'All levels', img: 'CrossFit Class' },
    { id: 4, name: 'HIIT',                category: 'hiit',        coach: 'Coach Deborah', time: 'Mon–Fri · 8:00 AM', level: 'All levels', img: 'HIIT Class' },
    { id: 5, name: 'Hyrox',              category: 'hyrox',       coach: 'CFI Coaches', time: 'Mon–Fri · 4:00 PM',  level: 'All levels', img: 'Hyrox Training' },
    { id: 6, name: 'CrossFit',            category: 'crossfit',    coach: 'CFI Coaches', time: 'Mon–Thu · 5:00 PM',  level: 'All levels', img: 'CrossFit Class' },
    { id: 7, name: 'Competition Training', category: 'competition', coach: 'CFI Coaches', time: 'Mon–Thu · 6:00 PM', level: 'Advanced',   img: 'Competition Training' },
    { id: 8, name: 'CrossFit',            category: 'crossfit',    coach: 'CFI Coaches', time: 'Sat · 8:00 AM',      level: 'All levels', img: 'CrossFit Class' }
  ];

  // Expose for search.js
  CFI.classesData = CLASSES;

  const cardTemplate = (c) => `
    <article class="card hover-zoom" data-category="${CFI.escapeHtml(c.category)}"
             data-name="${CFI.escapeHtml(c.name.toLowerCase())}">
      <div class="card__media">
        <div class="media-placeholder" data-label="${CFI.escapeHtml(c.img)}"></div>
        <span class="card__badge">${CFI.escapeHtml(c.level)}</span>
      </div>
      <div class="card__body">
        <h3 class="card__title">${CFI.escapeHtml(c.name)}</h3>
        <div class="card__meta">
          <span>${CFI.escapeHtml(c.time)}</span>
          <span>· ${CFI.escapeHtml(c.coach)}</span>
        </div>
      </div>
    </article>`;

  CFI.ready(function () {
    const grid = CFI.qs('#class-grid');
    if (!grid) return;

    // Initial render
    grid.innerHTML = CLASSES.map(cardTemplate).join('');

    /* --- Category chip filtering --- */
    const chips = CFI.qsa('[data-filter]');
    CFI.applyClassFilter = (category = 'all', query = '') => {
      const q = query.trim().toLowerCase();
      CFI.qsa('.card', grid).forEach((card) => {
        const matchCat = category === 'all' || card.dataset.category === category;
        const matchText = !q || card.dataset.name.includes(q);
        card.style.display = matchCat && matchText ? '' : 'none';
      });
      const anyVisible = CFI.qsa('.card', grid).some((c) => c.style.display !== 'none');
      const empty = CFI.qs('#class-empty');
      if (empty) empty.classList.toggle('hidden', anyVisible);
    };

    chips.forEach((chip) => {
      CFI.on(chip, 'click', () => {
        chips.forEach((c) => c.classList.remove('is-active'));
        chip.classList.add('is-active');
        CFI.state = CFI.state || {};
        CFI.state.category = chip.dataset.filter;
        CFI.applyClassFilter(CFI.state.category, (CFI.state.query || ''));
      });
    });
  });
})();
