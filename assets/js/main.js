/**
 * CONNECT LOGISTICS DUBAI — GLOBAL APPLICATION BOOTSTRAP (main.js)
 * Initializes Lucide icons, modals, and shared enterprise components.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons across DOM
  if (typeof lucide !== 'undefined' && lucide.createIcons) {
    lucide.createIcons();
  }

  // 2. Core UI Modules
  try { if (typeof initNavigation === 'function') initNavigation(); } catch (e) { console.error('initNavigation error:', e); }
  try { if (typeof initAnimations === 'function') initAnimations(); } catch (e) { console.error('initAnimations error:', e); }
  try { if (typeof initTracking === 'function') initTracking(); } catch (e) { console.error('initTracking error:', e); }
  try { if (typeof initQuoteForm === 'function') initQuoteForm(); } catch (e) { console.error('initQuoteForm error:', e); }
  try { if (typeof initModals === 'function') initModals(); } catch (e) { console.error('initModals error:', e); }
  try { if (typeof initFAQ === 'function') initFAQ(); } catch (e) { console.error('initFAQ error:', e); }

  console.log('Connect Logistics Dubai Platform Initialized.');
});

/**
 * MODAL MANAGER (Privacy Policy & Terms of Service)
 */
function initModals() {
  const modalBackdrops = document.querySelectorAll('.modal-backdrop');
  const modalTriggers = document.querySelectorAll('[data-modal]');
  const closeBtns = document.querySelectorAll('.modal-close');

  let activeTrigger = null;

  const openModal = (modalId, triggerEl) => {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    activeTrigger = triggerEl || document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    
    // Focus first focusable element inside modal
    const focusable = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    if (focusable) focusable.focus();
  };

  const closeModal = (modal) => {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (activeTrigger && typeof activeTrigger.focus === 'function') {
      activeTrigger.focus();
    }
  };

  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const modalId = trigger.getAttribute('data-modal');
      openModal(modalId, trigger);
    });
  });

  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-backdrop');
      closeModal(modal);
    });
  });

  modalBackdrops.forEach(backdrop => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeModal(backdrop);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const openModalEl = document.querySelector('.modal-backdrop.is-open');
      if (openModalEl) closeModal(openModalEl);
    }
  });
}

