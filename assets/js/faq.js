/**
 * CONNECT LOGISTICS DUBAI — FAQ ACCORDION MODULE (faq.js)
 * Enhances accordion expand/collapse behaviors.
 */

function initFAQ() {
  const faqToggles = document.querySelectorAll('.faq-toggle');
  
  faqToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
      const content = toggle.nextElementSibling;
      const icon = toggle.querySelector('.faq-icon');
      
      // Close all other open accordions
      faqToggles.forEach(otherToggle => {
        if (otherToggle !== toggle && otherToggle.getAttribute('aria-expanded') === 'true') {
          otherToggle.setAttribute('aria-expanded', 'false');
          otherToggle.nextElementSibling.classList.add('hidden');
          const otherIcon = otherToggle.querySelector('.faq-icon');
          if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
        }
      });
      
      // Toggle current
      if (isExpanded) {
        toggle.setAttribute('aria-expanded', 'false');
        content.classList.add('hidden');
        if (icon) icon.style.transform = 'rotate(0deg)';
      } else {
        toggle.setAttribute('aria-expanded', 'true');
        content.classList.remove('hidden');
        if (icon) icon.style.transform = 'rotate(45deg)';
      }
    });
  });
}
