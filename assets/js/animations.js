/**
 * CONNECT LOGISTICS DUBAI — ANIMATIONS MODULE (animations.js)
 * Intersection Observer for scroll-triggered reveal effects.
 */

function initAnimations() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll, section > div');
  if (!revealElements.length) return;

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries, observerInstance) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('opacity-0', 'translate-y-10');
        entry.target.classList.add('opacity-100', 'translate-y-0', 'is-visible');
        observerInstance.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => {
    el.classList.add('transition-all', 'duration-700', 'ease-out');
    observer.observe(el);
  });
}
