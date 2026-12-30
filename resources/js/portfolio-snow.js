import './portfolio-snow.css';

const hero = document.querySelector('#accueil.hero-crystal');
if (hero) {
  const canvas = document.createElement('canvas');
  canvas.className = 'hero-snow';
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  if (ctx) {
    hero.prepend(canvas);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0, height = 0, flakes = [], frame = 0, last = 0, visible = true;
    const resize = () => {
      width = hero.clientWidth;
      height = hero.clientHeight;
      const dpr = 0.6;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      flakes = Array.from({ length: Math.min(48, Math.round(width * height / 16000)) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.7 + Math.random() * 2.2,
        speed: 14 + Math.random() * 32,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.35 + Math.random() * 0.5
      }));
      paint(0);
    };
    const paint = dt => {
      ctx.clearRect(0, 0, width, height);
      for (const flake of flakes) {
        if (!reduced.matches) {
          flake.phase += dt * 0.8;
          flake.x += Math.sin(flake.phase) * dt * 12;
          flake.y += flake.speed * dt;
          if (flake.y > height + 5) { flake.y = -5; flake.x = Math.random() * width; }
          if (flake.x < -5) flake.x = width + 5;
          if (flake.x > width + 5) flake.x = -5;
        }
        ctx.beginPath();
        ctx.fillStyle = 'rgba(255, 248, 250, ' + flake.alpha + ')';
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const tick = now => {
      frame = 0;
      if (!visible || document.hidden || reduced.matches) return;
      if (last && now - last < 50) { frame = requestAnimationFrame(tick); return; }
      paint(last ? Math.min((now - last) / 1000, 0.06) : 0);
      last = now;
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      if (reduced.matches) paint(0);
      else if (visible && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const sizes = new ResizeObserver(resize);
    sizes.observe(hero);
    const visibility = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      sync();
    });
    visibility.observe(hero);
    document.addEventListener('visibilitychange', sync);
    reduced.addEventListener('change', sync);
    resize();
    sync();
    if (import.meta.hot) import.meta.hot.dispose(() => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      visibility.disconnect();
      document.removeEventListener('visibilitychange', sync);
      reduced.removeEventListener('change', sync);
      canvas.remove();
    });
  }
}
