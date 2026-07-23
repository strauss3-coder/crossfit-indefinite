/* ============================================================
   search.js
   CrossFit Indefinite — class / timetable search box.
   Works together with classes.js (shares CFI.applyClassFilter).
   Depends on: utils.js (window.CFI)
   ============================================================ */
(function () {
  'use strict';
  const CFI = window.CFI || {};

  CFI.ready(function () {
    const input = CFI.qs('#class-search');
    if (!input) return;

    const handle = CFI.debounce(() => {
      CFI.state = CFI.state || {};
      CFI.state.query = input.value;
      if (typeof CFI.applyClassFilter === 'function') {
        CFI.applyClassFilter(CFI.state.category || 'all', CFI.state.query);
      }
    }, 180);

    CFI.on(input, 'input', handle);

    // Prevent Enter from submitting any wrapping form
    CFI.on(input, 'keydown', (e) => {
      if (e.key === 'Enter') e.preventDefault();
    });
  });
})();
