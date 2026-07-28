/**
 * CONNECT LOGISTICS — NAVIGATION MODULE (navigation.js)
 * Features:
 * - Sticky navbar shrink + dark charcoal → blur-glass state on scroll
 * - Mobile drawer: slide-in from right, staggered link entrance
 * - Accordion: smooth max-height transition (no jump-cut)
 * - Outside-tap closes drawer
 * - Back-to-top button activation
 */

function initNavigation() {
  // ─── NAVBAR SCROLL SHRINK ───────────────────────────────────────────
  const header = document.querySelector('header.header-sticky');
  if (header) {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        header.classList.add('is-shrunk');
      } else {
        header.classList.remove('is-shrunk');
      }

      // Back to top button visibility
      const btt = document.getElementById('back-to-top');
      if (btt) {
        if (window.scrollY > 400) {
          btt.classList.add('is-active');
        } else {
          btt.classList.remove('is-active');
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Run once to set initial state
  }

  // ─── BACK TO TOP ────────────────────────────────────────────────────
  const bttBtn = document.getElementById('back-to-top');
  if (bttBtn) {
    bttBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ─── MOBILE DRAWER ──────────────────────────────────────────────────
  const mobileBtn = document.getElementById('mobile-menu-toggle');
  const mobileCloseBtn = document.getElementById('mobile-menu-close');
  const mobileMenu = document.getElementById('mobile-menu');

  /** Stagger link entrance: each .drawer-nav-item gets is-entering class
   *  with an increasing setTimeout delay after the panel animates in. */
  const staggerDrawerLinks = () => {
    if (!mobileMenu) return;
    const items = mobileMenu.querySelectorAll('.drawer-nav-item');
    items.forEach(item => item.classList.remove('is-entering'));
    // Panel slide takes ~380ms; start stagger after 280ms so items appear
    // as the panel is still settling — gives a fluid sequential feel.
    items.forEach((item, index) => {
      setTimeout(() => {
        item.classList.add('is-entering');
      }, 280 + index * 60);
    });
  };

  const openMobileMenu = () => {
    if (!mobileMenu) return;
    mobileMenu.classList.add('is-active');
    if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';

    // Highlight active page link inside drawer
    const currentPath = window.location.pathname.toLowerCase();
    const links = mobileMenu.querySelectorAll('a.drawer-link, a.drawer-sub-link');
    links.forEach(l => {
      const href = l.getAttribute('href');
      if (href) {
        const cleanHref = href.replace('../', '').toLowerCase();
        if (cleanHref !== '#' && cleanHref !== '' && currentPath.endsWith(cleanHref)) {
          l.classList.add('is-active');
        }
      }
    });

    staggerDrawerLinks();
  };

  const closeMobileMenu = () => {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('is-active');
    if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    // Reset stagger state so re-open feels fresh
    const items = mobileMenu.querySelectorAll('.drawer-nav-item');
    items.forEach(item => item.classList.remove('is-entering'));
  };

  if (mobileBtn) {
    mobileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openMobileMenu();
    });
  }

  if (mobileCloseBtn) {
    mobileCloseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeMobileMenu();
    });
  }

  if (mobileMenu) {
    // ─── ACCORDION — smooth max-height transition ────────────────────
    // Instead of toggling .hidden (which produces instant jump-cut),
    // we set max-height to el.scrollHeight (open) or 0 (closed).
    const accordionToggles = mobileMenu.querySelectorAll('.mobile-accordion-toggle');
    accordionToggles.forEach(toggle => {
      toggle.addEventListener('click', (e) => {
        e.preventDefault();
        const isOpen = toggle.classList.contains('is-open');
        const content = toggle.nextElementSibling;
        if (!content) return;

        if (isOpen) {
          // Closing: animate from current height to 0
          content.style.maxHeight = content.scrollHeight + 'px';
          // Force reflow so transition fires from the set value
          content.offsetHeight; // eslint-disable-line no-unused-expressions
          content.style.maxHeight = '0';
          content.classList.remove('is-open');
          toggle.classList.remove('is-open');
        } else {
          // Opening: animate from 0 to scrollHeight
          content.style.maxHeight = content.scrollHeight + 'px';
          content.classList.add('is-open');
          toggle.classList.add('is-open');
          // After transition, set to 'none' so content isn't clipped if
          // sub-items are added dynamically. Reset after 380ms.
          setTimeout(() => {
            if (content.classList.contains('is-open')) {
              content.style.maxHeight = '500px';
            }
          }, 380);
        }
      });
    });

    // Auto-close drawer when any nav link inside is clicked
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        // Small delay so the link navigation doesn't get blocked
        setTimeout(closeMobileMenu, 80);
      });
    });

    // Tap outside the drawer to close
    document.addEventListener('click', (e) => {
      if (
        mobileMenu.classList.contains('is-active') &&
        !mobileMenu.contains(e.target) &&
        (!mobileBtn || !mobileBtn.contains(e.target))
      ) {
        closeMobileMenu();
      }
    });

    // Escape key closes drawer
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-active')) {
        closeMobileMenu();
        if (mobileBtn) mobileBtn.focus();
      }
    });
  }

  // ─── SCROLL SPY — Active Link Highlighter ───────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll(
    'header nav a.nav-link[href^="#"], #mobile-menu a[href^="#"]'
  );

  if (sections.length > 0 && 'IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${id}`) {
              link.classList.add('is-active');
            } else {
              link.classList.remove('is-active');
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
  }
}
