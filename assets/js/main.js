/**
 * CONNECT LOGISTICS DUBAI — GLOBAL APPLICATION BOOTSTRAP (main.js)
 * Initializes shared enterprise components and behaviors upon DOM ready.
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('Connect Logistics Dubai Platform Initialized.');

  // Initialize modules safely
  if (typeof initNavigation === 'function') initNavigation();
  if (typeof initAnimations === 'function') initAnimations();
  if (typeof initTracking === 'function') initTracking();
  if (typeof initQuoteForm === 'function') initQuoteForm();
  if (typeof initFAQ === 'function') initFAQ();
});
