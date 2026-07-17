// ZEKE — interacciones: menú móvil, selector de color, reveal on scroll

document.addEventListener('DOMContentLoaded', () => {

  // Año dinámico en footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Menú móvil
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.querySelector('.site-nav');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Selector de color por tarjeta de producto
  // REEMPLAZAR: cuando lleguen las fotos reales, este botón debe cambiar
  // product-photo por la imagen correspondiente al color elegido.
  document.querySelectorAll('.product-card').forEach((card) => {
    const dots = card.querySelectorAll('.color-dot');
    const nameDisplay = card.querySelector('.color-name-display');

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        dots.forEach((d) => d.classList.remove('is-active'));
        dot.classList.add('is-active');
        if (nameDisplay) nameDisplay.textContent = dot.dataset.color;
        // TODO: swap product-photo image source here once real photos exist.
      });
    });
  });

  // Reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
});
