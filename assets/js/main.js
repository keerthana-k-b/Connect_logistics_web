/**
 * CONNECT LOGISTICS DUBAI — GLOBAL APPLICATION BOOTSTRAP (main.js)
 * Initializes shared enterprise components and behaviors upon DOM ready.
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('Connect Logistics Dubai Platform Initialized.');

  try { if (typeof initNavigation === 'function') initNavigation(); } catch (e) { console.error('initNavigation error:', e); }
  try { if (typeof initAnimations === 'function') initAnimations(); } catch (e) { console.error('initAnimations error:', e); }
  try { if (typeof initTracking === 'function') initTracking(); } catch (e) { console.error('initTracking error:', e); }
  try { if (typeof initQuoteForm === 'function') initQuoteForm(); } catch (e) { console.error('initQuoteForm error:', e); }
  try { if (typeof initFAQ === 'function') initFAQ(); } catch (e) { console.error('initFAQ error:', e); }
});
