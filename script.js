(() => {
  const items = document.querySelectorAll(
    'section .section-head, section .about-grid, section .grid2, section .skills-grid, section .timeline, section .cert-grid, section .contact'
  );
  if (!('IntersectionObserver' in window)) return;
  items.forEach((item) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(22px)';
    item.style.transition = 'opacity .7s ease, transform .7s ease';
  });
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((item) => observer.observe(item));
})();

(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const glow = document.createElement('div');
  glow.setAttribute('aria-hidden', 'true');
  Object.assign(glow.style, {
    position: 'fixed', width: '230px', height: '230px', borderRadius: '50%',
    pointerEvents: 'none', zIndex: '0', opacity: '0', transform: 'translate(-50%,-50%)',
    background: 'radial-gradient(circle, rgba(184,164,255,.075), transparent 68%)',
    transition: 'opacity .25s ease', left: '0', top: '0'
  });
  document.body.appendChild(glow);
  window.addEventListener('pointermove', (event) => {
    glow.style.left = event.clientX + 'px';
    glow.style.top = event.clientY + 'px';
    glow.style.opacity = '1';
  }, { passive: true });
  document.addEventListener('pointerleave', () => { glow.style.opacity = '0'; });
})();
