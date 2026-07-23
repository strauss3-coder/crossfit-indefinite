/* ============================================================
   forms.js
   CrossFit Indefinite — membership enquiry & contact forms.
   · Multi-step flow (details → preferences → review → submit)
   · Client-side validation
   · Review screen
   · Submit via WhatsApp or Email (built from CFI.config)
   Depends on: utils.js (window.CFI)
   ============================================================ */
(function () {
  'use strict';
  const CFI = window.CFI || {};

  /* Human-readable labels for the review screen / message body */
  const FIELD_LABELS = {
    fullName: 'Full Name',
    phone: 'Phone Number',
    email: 'Email',
    age: 'Age',
    goal: 'Fitness Goal',
    level: 'Current Fitness Level',
    membership: 'Preferred Membership',
    trainingTime: 'Preferred Training Time',
    medical: 'Medical Conditions',
    notes: 'Additional Notes'
  };

  CFI.ready(function () {
    const form = CFI.qs('#enquiry-form');
    if (!form) return initSimpleForms();

    const steps    = CFI.qsa('.form-step', form);
    const progress = CFI.qsa('.form-steps__item', form);
    const reviewEl = CFI.qs('#form-review', form);
    let current = 0;

    const showStep = (index) => {
      steps.forEach((s, i) => s.classList.toggle('is-active', i === index));
      progress.forEach((p, i) => p.classList.toggle('is-active', i <= index));
      current = index;
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    /* --- Validate the fields inside the current step --- */
    const validateStep = (index) => {
      let valid = true;
      CFI.qsa('[required]', steps[index]).forEach((field) => {
        const group = field.closest('.form__group');
        const error = group ? CFI.qs('.form__error', group) : null;
        let msg = '';
        if (!field.value.trim()) msg = 'This field is required.';
        else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) msg = 'Enter a valid email.';
        else if (field.type === 'tel' && field.value.replace(/\D/g, '').length < 7) msg = 'Enter a valid phone number.';

        field.classList.toggle('is-invalid', !!msg);
        if (error) error.textContent = msg;
        if (msg) valid = false;
      });
      return valid;
    };

    /* --- Collect all values --- */
    const collect = () => {
      const data = {};
      Object.keys(FIELD_LABELS).forEach((key) => {
        const el = form.elements[key];
        if (el) data[key] = el.value.trim();
      });
      return data;
    };

    /* --- Build the review screen --- */
    const buildReview = () => {
      if (!reviewEl) return;
      const data = collect();
      reviewEl.innerHTML = '<dl>' + Object.keys(FIELD_LABELS).map((key) => {
        const val = data[key] || '—';
        return `<dt>${FIELD_LABELS[key]}</dt><dd>${CFI.escapeHtml(val)}</dd>`;
      }).join('') + '</dl>';
    };

    /* --- Compose the outbound message --- */
    const buildMessage = () => {
      const data = collect();
      const lines = [`New membership enquiry — ${CFI.config.businessName}`, ''];
      Object.keys(FIELD_LABELS).forEach((key) => {
        if (data[key]) lines.push(`${FIELD_LABELS[key]}: ${data[key]}`);
      });
      return lines.join('\n');
    };

    /* --- Step navigation --- */
    CFI.qsa('[data-next]', form).forEach((btn) =>
      CFI.on(btn, 'click', () => {
        if (!validateStep(current)) { CFI.toast('Please complete the highlighted fields.', 'error'); return; }
        const next = current + 1;
        if (steps[next] && steps[next].dataset.step === 'review') buildReview();
        showStep(next);
      }));

    CFI.qsa('[data-prev]', form).forEach((btn) =>
      CFI.on(btn, 'click', () => showStep(Math.max(0, current - 1))));

    /* --- Submit: offer WhatsApp + Email --- */
    CFI.on(form, 'submit', (e) => {
      e.preventDefault();
      if (!validateStep(current)) return;
      const message = buildMessage();
      const method = (form.elements['submitMethod'] || {}).value || 'whatsapp';

      if (method === 'email') {
        window.location.href = CFI.buildMailtoUrl(`Membership Enquiry — ${CFI.config.businessName}`, message);
      } else {
        window.open(CFI.buildWhatsAppUrl(message), '_blank', 'noopener');
      }
      CFI.toast('Thanks! Your enquiry is ready to send.', 'success');
      form.reset();
      showStep(0);
    });

    showStep(0);
  });

  /* -----------------------------------------------------
     Fallback: basic single-step forms (e.g. contact)
  ----------------------------------------------------- */
  function initSimpleForms() {
    CFI.qsa('form[data-simple]').forEach((form) => {
      CFI.on(form, 'submit', (e) => {
        e.preventDefault();
        let valid = true;
        CFI.qsa('[required]', form).forEach((f) => {
          const bad = !f.value.trim();
          f.classList.toggle('is-invalid', bad);
          if (bad) valid = false;
        });
        if (!valid) { CFI.toast('Please complete all required fields.', 'error'); return; }
        CFI.toast('Message ready to send.', 'success');
        form.reset();
      });
    });
  }
})();
