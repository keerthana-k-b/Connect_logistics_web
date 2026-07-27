/**
 * CONNECT LOGISTICS DUBAI — FAQ ACCORDION MODULE (faq.js)
 * Enhances accordion expand/collapse behaviors.
 */

function initFAQ() {
  const accordions = document.querySelectorAll('.faq-accordion');
  accordions.forEach(accordion => {
    accordion.addEventListener('toggle', () => {
      if (accordion.open) {
        accordions.forEach(other => {
          if (other !== accordion && other.open) {
            other.removeAttribute('open');
          }
        });
      }
    });
  });
}
