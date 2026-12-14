document.addEventListener('DOMContentLoaded', () => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  if (menu && nav) {
    const closeMenu = () => {
      menu.setAttribute('aria-expanded', 'false');
      nav.dataset.open = 'false';
    };
    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') !== 'true';
      menu.setAttribute('aria-expanded', String(open));
      nav.dataset.open = String(open);
    });
    nav.addEventListener('click', event => {
      if (event.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  const top = document.querySelector('.back-to-top');
  if (top) {
    const updateTop = () => {
      const threshold = Math.min(800, Math.max(500, Math.round(window.innerHeight * .9)));
      top.dataset.visible = String(window.scrollY > threshold);
    };
    window.addEventListener('scroll', updateTop, { passive: true });
    updateTop();
    top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  for (const image of document.querySelectorAll('img[data-remote-image]')) {
    const figure = image.closest('figure');
    const showFallback = () => { if (figure) figure.dataset.loadFailed = 'true'; };
    image.addEventListener('error', showFallback, { once: true });
    if (image.complete && image.naturalWidth === 0) showFallback();
  }
});
