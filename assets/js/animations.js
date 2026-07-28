/**
 * CONNECT LOGISTICS — ANIMATIONS MODULE (animations.js)
 * Progressive enhancement animation engine with fail-safe visibility guarantees.
 */

function initAnimations() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ─── 1. HERO ENTRANCE ───────────────────────────────────────────────
  const heroElements = document.querySelectorAll('#hero .hero-stagger, .page-hero-section .hero-stagger');
  if (heroElements.length) {
    heroElements.forEach((el, index) => {
      if (reducedMotion) {
        el.style.opacity = '1';
        el.style.transform = 'none';
        return;
      }
      // Apply entrance animation
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = `opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1), transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)`;
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 100 + index * 120);
    });
  }

  // ─── 2. SCROLL REVEAL (PROGRESSIVE ENHANCEMENT) ────────────────────
  const revealTargets = document.querySelectorAll(
    '.reveal-on-scroll, .card-precision, .bento-col-4, .bento-col-6, .bento-col-8, .stat-card'
  );

  if (revealTargets.length && 'IntersectionObserver' in window && !reducedMotion) {
    // Enable JS reveal styling only after verifying browser capability
    document.documentElement.classList.add('js-reveal');

    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.05,
      rootMargin: '0px 0px 50px 0px'
    });

    const windowHeight = window.innerHeight || document.documentElement.clientHeight;

    revealTargets.forEach((el, index) => {
      const rect = el.getBoundingClientRect();
      // If already in or near initial viewport, reveal immediately
      if (rect.top < windowHeight - 20) {
        el.classList.add('is-visible');
      } else {
        // Apply staggered transition delay for stacked elements below fold
        const delay = (index % 4) * 0.08;
        el.style.transitionDelay = `${delay}s`;
        revealObserver.observe(el);
      }
    });

    // Mandatory Fail-Safe: After 1.2s, force reveal on any unobserved target
    setTimeout(() => {
      revealTargets.forEach(el => {
        if (!el.classList.contains('is-visible')) {
          el.classList.add('is-visible');
        }
      });
    }, 1200);

  } else {
    // Fallback: Ensure everything is immediately visible if observer unavailable or reduced-motion
    revealTargets.forEach(el => {
      el.classList.add('is-visible');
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

          let startTime = null;
          const duration = 1600;

          const step = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            // Ease out quad
            const easeProgress = 1 - (1 - progress) * (1 - progress);
            const currentVal = Math.floor(easeProgress * endVal);
            target.textContent = prefix + currentVal.toLocaleString() + suffix;

            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              target.textContent = prefix + endVal.toLocaleString() + suffix;
            }
          };

          window.requestAnimationFrame(step);
          obs.unobserve(target);
        }
      });
    }, { threshold: 0.2 });

    counters.forEach(c => counterObserver.observe(c));
  }
}
