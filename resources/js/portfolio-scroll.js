

const main = document.querySelector('main');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (main) {
  const hero = main.querySelector('#accueil');
  const targets = [...main.querySelectorAll(
    'section:not(#accueil) > h2, section:not(#accueil) > p, section:not(#accueil) > a, .skill-card, .project-card, .projects-heading, [data-about-reveal]'
  )];
  let observer;
  let frame = 0;

  const updateHero = () => {
    frame = 0;
    if (!hero || motion.matches) return;
    const rect = hero.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, -rect.top / Math.max(rect.height, 1)));
    hero.style.setProperty('--scroll-drift', (progress * 90).toFixed(2) + 'px');
  };
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(updateHero);
  };

  const setup = () => {
    observer?.disconnect();
    if (motion.matches || !('IntersectionObserver' in window)) {
      targets.forEach(el => el.classList.remove('scroll-pending', 'scroll-revealed'));
      hero?.style.removeProperty('--scroll-drift');
      return;
    }
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('scroll-revealed');
        entry.target.classList.remove('scroll-pending');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });

    targets.forEach((el, index) => {
      if (el.classList.contains('scroll-revealed')) return;
      if (el.getBoundingClientRect().top < window.innerHeight * 0.94) {
        el.classList.add('scroll-revealed');
        return;
      }
      el.style.setProperty('--reveal-delay', ((index % 4) * 65) + 'ms');
      el.classList.add('scroll-pending');
      observer.observe(el);
    });
    updateHero();
  };

  setup();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  motion.addEventListener('change', setup);
  if (import.meta.hot) import.meta.hot.dispose(() => {
    observer?.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    motion.removeEventListener('change', setup);
    targets.forEach(el => el.classList.remove('scroll-pending', 'scroll-revealed'));
  });
}
