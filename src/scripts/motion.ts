document.documentElement.dataset.js = 'true';
const targets = document.querySelectorAll<HTMLElement>('.section, .project-card, .cred-grid p');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, current) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        current.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  targets.forEach(target => { target.dataset.reveal = ''; observer.observe(target); });
}
