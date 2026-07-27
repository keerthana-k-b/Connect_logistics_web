/**
 * CONNECT LOGISTICS DUBAI — 2026 ENTERPRISE ANIMATIONS MODULE (animations.js)
 * Intersection Observer for staggered scroll reveals and stat counters.
 */

function initAnimations() {
  // 1. Hero entrance stagger sequence on page load
  const heroElements = document.querySelectorAll('#hero .hero-stagger');
  if (heroElements.length) {
    heroElements.forEach((el, index) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 100 + index * 120);
    });
  }

  // 2. Scroll-reveal with staggered grid cards
  const revealCards = document.querySelectorAll('.card-enterprise, .stat-card, section[id] .reveal-on-scroll');
  if (revealCards.length && 'IntersectionObserver' in window) {
    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    };

    const observer = new IntersectionObserver((entries, observerInstance) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observerInstance.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealCards.forEach((el, index) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${(index % 3) * 0.12}s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${(index % 3) * 0.12}s, box-shadow 0.3s ease, border-color 0.3s ease`;
      observer.observe(el);
    });
  }

  // 3. Stat Counter Count-up Animation
  const counters = document.querySelectorAll('.counter-val');
  if (counters.length && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const endVal = parseInt(target.getAttribute('data-target') || '0', 10);
          const suffix = target.getAttribute('data-suffix') || '';
          let current = 0;
          const step = Math.max(1, Math.floor(endVal / 35));
          const timer = setInterval(() => {
            current += step;
            if (current >= endVal) {
              current = endVal;
              clearInterval(timer);
            }
            target.textContent = current.toLocaleString() + suffix;
          }, 30);
          obs.unobserve(target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));
  }
}
