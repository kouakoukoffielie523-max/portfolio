import './sky-atmosphere.css';

const hero = document.querySelector('#accueil.hero-crystal');
if (hero) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = true, frame = 0;
  let x = 0, y = 0, lightX = 0, lightY = 0, alpha = 0;
  let targetX = 0, targetY = 0, targetLightX = 0, targetLightY = 0, targetAlpha = 0;
  const paint = () => {
    frame = 0;
    x += (targetX - x) * .085;
    y += (targetY - y) * .085;
    lightX += (targetLightX - lightX) * .12;
    lightY += (targetLightY - lightY) * .12;
    alpha += (targetAlpha - alpha) * .1;
    hero.style.setProperty('--sky-x', x.toFixed(2) + 'px');
    hero.style.setProperty('--sky-y', y.toFixed(2) + 'px');
    hero.style.setProperty('--sky-light-x', lightX.toFixed(2) + 'px');
    hero.style.setProperty('--sky-light-y', lightY.toFixed(2) + 'px');
    hero.style.setProperty('--sky-light-alpha', alpha.toFixed(3));
    if (Math.abs(targetX - x) + Math.abs(targetY - y) + Math.abs(targetLightX - lightX)
        + Math.abs(targetLightY - lightY) + Math.abs(targetAlpha - alpha) > .08) schedule();
  };
  const schedule = () => {
    if (!frame && visible && !document.hidden && !reduced.matches) frame = requestAnimationFrame(paint);
  };
  const move = event => {
    if (reduced.matches || event.pointerType === 'touch') return;
    const rect = hero.getBoundingClientRect();
    const px = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
    const py = Math.max(0, Math.min(rect.height, event.clientY - rect.top));
    targetX = (px / Math.max(rect.width, 1) - .5) * 48;
    targetY = (py / Math.max(rect.height, 1) - .5) * 28;
    if (!alpha) { lightX = px; lightY = py; }
    targetLightX = px; targetLightY = py; targetAlpha = 1;
    schedule();
  };
  const reset = () => {
    targetX = 0; targetY = 0; targetAlpha = 0;
    schedule();
  };
  const sync = () => {
    hero.classList.toggle('sky-paused', !visible || document.hidden);
    if (!visible || document.hidden || reduced.matches) {
      cancelAnimationFrame(frame); frame = 0;
      x = y = alpha = targetX = targetY = targetAlpha = 0;
      ['--sky-x', '--sky-y', '--sky-light-x', '--sky-light-y', '--sky-light-alpha']
        .forEach(name => hero.style.removeProperty(name));
    }
  };
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }) : null;
  observer?.observe(hero);
  hero.addEventListener('pointermove', move, { passive: true });
  hero.addEventListener('pointerleave', reset);
  hero.addEventListener('pointercancel', reset);
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', sync);
  sync();
  if (import.meta.hot) import.meta.hot.dispose(() => {
    observer?.disconnect(); cancelAnimationFrame(frame);
    hero.removeEventListener('pointermove', move);
    hero.removeEventListener('pointerleave', reset);
    hero.removeEventListener('pointercancel', reset);
    document.removeEventListener('visibilitychange', sync);
    reduced.removeEventListener('change', sync);
    hero.classList.remove('sky-paused');
  });
}
