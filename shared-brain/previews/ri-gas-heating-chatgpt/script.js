(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  const card = document.getElementById('tilt-card');
  const pointerFine = window.matchMedia('(pointer: fine)').matches;
  if (card && pointerFine && !reduceMotion) {
    const wrap = card.parentElement;
    wrap.addEventListener('pointermove', event => {
      const rect = wrap.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `rotateY(${-5 + x * 7}deg) rotateX(${2 - y * 5}deg) translateY(-2px)`;
    });
    wrap.addEventListener('pointerleave', () => {
      card.style.transform = 'rotateY(-5deg) rotateX(2deg)';
    });
  }
})();