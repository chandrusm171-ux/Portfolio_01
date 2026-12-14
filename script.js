/* Progressive enhancement: native links and content work without JavaScript. */
(() => {
  'use strict';
  const root = document.documentElement;
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.mobile-menu');
  const mobile = window.matchMedia('(max-width: 760px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (toggle && menu) {
    const setMenu = (open, restoreFocus = false) => {
      menu.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      if (restoreFocus) toggle.focus();
    };
    toggle.addEventListener('click', () => setMenu(menu.hidden));
    menu.addEventListener('click', event => {
      if (event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !menu.hidden) setMenu(false, true);
    });
    document.addEventListener('pointerdown', event => {
      if (!menu.hidden && !menu.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
    });
    document.addEventListener('focusin', event => {
      if (!menu.hidden && !menu.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
    });
    mobile.addEventListener('change', event => {
      if (!event.matches) {
        const focusedInMenu = menu.contains(document.activeElement) || document.activeElement === toggle;
        setMenu(false);
        if (focusedInMenu) document.querySelector('.logo')?.focus();
      }
    });
    root.classList.add('js');
  }

  // Do not hide content while awaiting JavaScript or an observer.
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const items = document.querySelectorAll('.project-card, .project-row, .service-card, .skill-group, .exp-item, .edu-item, .about-grid, .home-cta');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (!reducedMotion.matches) entry.target.classList.add('reveal-in');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    items.forEach((item, index) => {
      item.style.setProperty('--reveal-delay', `${(index % 3) * 60}ms`);
      observer.observe(item);
    });
    reducedMotion.addEventListener('change', event => {
      if (event.matches) {
        observer.disconnect();
        items.forEach(item => item.classList.remove('reveal-in'));
      }
    });
  }

})();
