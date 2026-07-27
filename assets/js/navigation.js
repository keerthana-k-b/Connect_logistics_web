/**
 * CONNECT LOGISTICS — ONE-PAGE SMOOTH-SCROLL NAVIGATION MODULE (navigation.js)
 */

function initNavigation() {
  const header = document.querySelector('header');
  if (header) {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        header.classList.add('is-shrunk', 'shadow-md');
      } else {
        header.classList.remove('is-shrunk', 'shadow-md');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // Mobile Drawer Toggle
  const mobileBtn = document.getElementById('mobile-menu-toggle');
  const mobileCloseBtn = document.getElementById('mobile-menu-close');
  const mobileMenu = document.getElementById('mobile-menu');

  const openMobileMenu = () => {
    if (!mobileMenu) return;
    mobileMenu.classList.add('is-active');
    if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeMobileMenu = () => {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('is-active');
    if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  if (mobileBtn) mobileBtn.addEventListener('click', (e) => { e.stopPropagation(); openMobileMenu(); });
  if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', (e) => { e.stopPropagation(); closeMobileMenu(); });

  if (mobileMenu) {
    // Mobile accordion toggle for sub-menus
    const accordionToggles = mobileMenu.querySelectorAll('.mobile-accordion-toggle');
    accordionToggles.forEach(toggle => {
      toggle.addEventListener('click', (e) => {
        e.preventDefault();
        toggle.classList.toggle('is-open');
        const submenu = toggle.nextElementSibling;
        if (submenu) {
          submenu.classList.toggle('hidden');
        }
      });
    });

    // Auto-close mobile menu on tapping any nav link
    const mobileLinks = mobileMenu.querySelectorAll('a:not(.mobile-accordion-toggle)');
    mobileLinks.forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('click', (e) => {
      if (mobileMenu.classList.contains('is-active') && !mobileMenu.contains(e.target) && (!mobileBtn || !mobileBtn.contains(e.target))) {
        closeMobileMenu();
      }
    });
  }

  // Scroll Spy Active Link Highlighter (IntersectionObserver)
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('header nav a[href^="#"], #mobile-menu a[href^="#"]');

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
              link.classList.add('font-bold', 'text-primary');
              if (link.classList.contains('font-body-md')) {
                link.classList.add('border-b-2', 'border-primary');
              }
            } else {
              link.classList.remove('font-bold', 'border-b-2', 'border-primary');
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
  }
}
