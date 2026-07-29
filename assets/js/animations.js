/**
 * CONNECT LOGISTICS — ANIMATIONS MODULE (animations.js)
 * Progressive enhancement animation engine with fail-safe visibility guarantees.
 */

window.addEventListener('load', () => {
  const preloader = document.getElementById('enterprise-preloader');
  const progressBar = document.getElementById('preloader-bar');
  if (preloader && progressBar) {
    // Animate progress bar
    setTimeout(() => { progressBar.style.width = '100%'; }, 100);
    
    // Fade out preloader
    setTimeout(() => {
      preloader.style.opacity = '0';
      setTimeout(() => {
        preloader.style.display = 'none';
        document.body.classList.remove('overflow-hidden');
      }, 700);
    }, 800);
  } else {
    document.body.classList.remove('overflow-hidden');
  }
});

function initAnimations() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ─── 1. HERO ENTRANCE ───────────────────────────────────────────────
  const heroElements = document.querySelectorAll('#hero .hero-stagger, .page-hero-section .hero-stagger');
  if (heroElements.length) {
    heroElements.forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
  }

  // ─── 2. SCROLL REVEAL (PROGRESSIVE ENHANCEMENT) ────────────────────
  const revealTargets = document.querySelectorAll(
    '.reveal-on-scroll, .card-precision, .bento-col-4, .bento-col-6, .bento-col-8, .stat-card'
  );

  // Timeline Progress Bar
  const timelineProgress = document.querySelector('.timeline-progress');

  revealTargets.forEach(el => {
    el.style.opacity = '1';
    el.style.visibility = 'visible';
  });

  if (revealTargets.length && 'IntersectionObserver' in window && !reducedMotion) {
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

    revealTargets.forEach(el => revealObserver.observe(el));

    if (timelineProgress) {
      const timelineObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setTimeout(() => { timelineProgress.style.width = '100%'; }, 500);
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      timelineObserver.observe(timelineProgress.parentElement);
    }
  } else {
    revealTargets.forEach(el => el.classList.add('is-visible'));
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
