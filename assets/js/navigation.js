/**
 * CONNECT LOGISTICS — NAVIGATION & MEGA MENU MODULE (navigation.js)
 */

function initNavigation() {
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        header.classList.add('shadow-md');
      } else {
        header.classList.remove('shadow-md');
      }
    });
  }

  // Active link highlighter based on current URL
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('header nav a, #mobile-menu a');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    const linkPath = href.split('/').pop();
    
    // Check if sub-service page -> Services remains active
    const isServiceSubpage = window.location.pathname.includes('/services/') && linkPath === 'services.html';
    
    if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html') || isServiceSubpage) {
      link.classList.add('font-bold', 'text-primary');
      if (link.classList.contains('font-body-md')) {
        link.classList.add('border-b-2', 'border-primary');
      }
    }
  });

  // Touch / Keyboard Toggle Support for Mega Menu
  const megaMenuParent = document.querySelector('.has-mega-menu');
  if (megaMenuParent) {
    const trigger = megaMenuParent.querySelector('a');
    if (trigger) {
      trigger.addEventListener('click', (e) => {
        if (window.innerWidth < 992 || 'ontouchstart' in window) {
          e.preventDefault();
          megaMenuParent.classList.toggle('is-open');
        }
      });
    }

    document.addEventListener('click', (e) => {
      if (!megaMenuParent.contains(e.target)) {
        megaMenuParent.classList.remove('is-open');
      }
    });
  }

  // Mobile Menu Drawer Toggle
  const mobileBtn = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isExpanded = mobileBtn.getAttribute('aria-expanded') === 'true';
      mobileBtn.setAttribute('aria-expanded', !isExpanded);
      mobileMenu.classList.toggle('hidden');
    });

    document.addEventListener('click', (e) => {
      if (!mobileMenu.contains(e.target) && !mobileBtn.contains(e.target)) {
        mobileMenu.classList.add('hidden');
        mobileBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }
}
