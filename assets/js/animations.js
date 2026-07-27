/**
 * CONNECT LOGISTICS — ANIMATIONS MODULE (animations.js)
 * Features:
 * - Hero entrance: staggered fade+slide for .hero-stagger elements
 * - Scroll-reveal: cards AND section headings/text (.reveal-on-scroll)
 * - Stat counters: count-up animation when scrolled into view
 * - All animations use transform/opacity (GPU-accelerated, no layout jank)
 * - Respects prefers-reduced-motion (CSS handles it; JS checks too for counter)
 */

function initAnimations() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ─── 1. HERO ENTRANCE — staggered fade+slide ───────────────────────
  // Elements with class .hero-stagger inside #hero animate in on load.
  const heroElements = document.querySelectorAll('#hero .hero-stagger, .page-hero-section .hero-stagger');
  if (heroElements.length) {
    heroElements.forEach((el, index) => {
      if (reducedMotion) {
        // Instant for reduced-motion users
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
        return;
      }
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = `opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1), transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)`;
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 120 + index * 130);
    });
  }

  // ─── 2. SCROLL-REVEAL — cards + section headings ───────────────────
  // Observed elements: .card-enterprise, .stat-card, .reveal-on-scroll
  // Stagger is applied modulo 4 (so rows of up to 4 stagger properly).
  const revealTargets = document.querySelectorAll(
    '.card-enterprise, .stat-card, .reveal-on-scroll'
  );

  if (revealTargets.length && 'IntersectionObserver' in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.10,
      rootMargin: '0px 0px -30px 0px'
    });

    revealTargets.forEach((el, index) => {
      // Initial hidden state — use inline styles so it works even without
      // the .reveal-on-scroll CSS class being present
      el.style.opacity = '0';
      el.style.transform = 'translateY(22px)';
      // Stagger delay: each item in a row of 3-4 is offset by 0.1s
      const delay = (index % 4) * 0.10;
      el.style.transition = [
        `opacity 0.60s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
        `transform 0.60s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
        `box-shadow 0.3s ease`,
        `border-color 0.3s ease`,
        `border-top-color 0.3s ease`
      ].join(', ');
      revealObserver.observe(el);
    });

    // When is-visible is added, reset to natural state
    const style = document.createElement('style');
    style.textContent = `.is-visible { opacity: 1 !important; transform: translateY(0) !important; }`;
    document.head.appendChild(style);
  } else if (reducedMotion) {
    // Instant visibility for reduced-motion
    revealTargets.forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
  }

  // ─── 3. STAT COUNTER COUNT-UP ──────────────────────────────────────
  const counters = document.querySelectorAll('.counter-val');
  if (counters.length && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const endVal = parseInt(target.getAttribute('data-target') || '0', 10);
          const suffix = target.getAttribute('data-suffix') || '';
          const prefix = target.getAttribute('data-prefix') || '';

          if (reducedMotion) {
            target.textContent = prefix + endVal.toLocaleString() + suffix;
            obs.unobserve(target);
            return;
          }

          let current = 0;
          const duration = 1400; // ms
          const steps = 40;
          const stepTime = Math.floor(duration / steps);
          const increment = Math.max(1, Math.ceil(endVal / steps));

          const timer = setInterval(() => {
            current += increment;
            if (current >= endVal) {
              current = endVal;
              clearInterval(timer);
            }
            target.textContent = prefix + current.toLocaleString() + suffix;
          }, stepTime);

          obs.unobserve(target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));
  }

  // ─── 4. SECTION HEADING REVEALS ────────────────────────────────────
  // Elements with .reveal-section-heading get a gentle upward slide reveal
  const sectionHeadings = document.querySelectorAll('.reveal-section-heading');
  if (sectionHeadings.length && 'IntersectionObserver' in window && !reducedMotion) {
    const headingObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    sectionHeadings.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(16px)';
      el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
      headingObserver.observe(el);
    });
  }
}
