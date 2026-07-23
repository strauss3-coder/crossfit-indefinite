/* ============================================================
   utils.js
   CrossFit Indefinite — shared helper functions.
   Exposes a lightweight global namespace: window.CFI
   Load FIRST (before other modules).
   ============================================================ */
(function (window, document) {
  'use strict';

  const CFI = window.CFI || {};

  /* -----------------------------------------------------
     Business configuration — update for production.
     Forms & buttons read from here (WhatsApp / call / email).
  ----------------------------------------------------- */
  CFI.config = {
    businessName: 'CrossFit Indefinite',
    shortName: 'CFI',
    tagline: 'Constantly varied, functional movements, high intensity.',
    established: 2017,
    location: 'eMalahleni (Witbank), Mpumalanga, South Africa',
    address: '7 Corridor Hill Crossing, Langa Crescent, Ben Fleur, eMalahleni, 1035',
    currency: 'ZAR',
    locale: 'en-ZA',
    dropInPrice: 'R50',
    // International format, digits only (no +, spaces or dashes):
    phoneNumber: '27828349200',      // 082 834 9200 → used by Call button
    whatsappNumber: '27828349200',   // 082 834 9200 → used by WhatsApp button/form
    enquiryEmail: 'info@crossfitindefinite.co.za',   // update to the real inbox
    facebookUrl: 'https://www.facebook.com/CrossFitIndefinite',   // confirm exact page URL
    instagramUrl: 'https://www.instagram.com/_cfi__/',
    // Paste a Google Maps embed URL to activate the live map (else a placeholder shows):
    mapEmbedUrl: '',
    // Opening hours (for reference / future use)
    hours: {
      'Mon–Thu': '05:00–09:00 · 16:00–19:00',
      'Friday': '05:00–09:00',
      'Saturday': '08:00–09:00',
      'Sunday': 'Closed'
    }
  };

  /* -----------------------------------------------------
     DOM helpers
  ----------------------------------------------------- */
  CFI.qs  = (sel, ctx = document) => ctx.querySelector(sel);
  CFI.qsa = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  CFI.on = (el, evt, handler, opts) => {
    if (el) el.addEventListener(evt, handler, opts);
  };

  CFI.ready = (fn) => {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  };

  /* -----------------------------------------------------
     Rate limiters
  ----------------------------------------------------- */
  CFI.debounce = (fn, wait = 200) => {
    let t;
    return function (...args) {
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, args), wait);
    };
  };

  CFI.throttle = (fn, limit = 100) => {
    let inThrottle;
    return function (...args) {
      if (!inThrottle) {
        fn.apply(this, args);
        inThrottle = true;
        setTimeout(() => (inThrottle = false), limit);
      }
    };
  };

  CFI.clamp = (n, min, max) => Math.min(Math.max(n, min), max);

  /* -----------------------------------------------------
     Formatting
  ----------------------------------------------------- */
  CFI.formatCurrency = (value) =>
    new Intl.NumberFormat(CFI.config.locale, { style: 'currency', currency: CFI.config.currency, maximumFractionDigits: 0 }).format(value);

  CFI.escapeHtml = (str = '') =>
    String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));

  /* -----------------------------------------------------
     Safe localStorage wrapper
  ----------------------------------------------------- */
  CFI.storage = {
    get(key, fallback = null) {
      try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
      catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
    },
    remove(key) { try { localStorage.removeItem(key); } catch (e) { /* ignore */ } }
  };

  /* -----------------------------------------------------
     Toast notifications
  ----------------------------------------------------- */
  CFI.toast = (message, type = 'info', timeout = 3500) => {
    const el = document.createElement('div');
    el.className = `toast toast--${type}`;
    el.setAttribute('role', 'status');
    el.textContent = message;
    document.body.appendChild(el);
    el.style.animation = 'fadeInUp 250ms ease both';
    setTimeout(() => {
      el.style.animation = 'fadeIn 250ms ease reverse both';
      setTimeout(() => el.remove(), 250);
    }, timeout);
  };

  /* -----------------------------------------------------
     Outbound contact builders (WhatsApp / email / tel)
  ----------------------------------------------------- */
  CFI.buildWhatsAppUrl = (message) => {
    const num = (CFI.config.whatsappNumber || '').replace(/\D/g, '');
    const text = encodeURIComponent(message || '');
    return num ? `https://wa.me/${num}?text=${text}` : `https://wa.me/?text=${text}`;
  };

  CFI.buildMailtoUrl = (subject, body, to = CFI.config.enquiryEmail) =>
    `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  CFI.buildTelUrl = () => `tel:+${(CFI.config.phoneNumber || '').replace(/\D/g, '')}`;

  window.CFI = CFI;
})(window, document);
