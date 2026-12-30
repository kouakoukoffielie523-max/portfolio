const hero = document.querySelector('#accueil.hero-crystal');
if (hero) {
  let stop = null, modulePromise = null, releaseTimer = 0;
  let near = true, disposed = false, started = false, mounting = false;

  const mount = () => {
    clearTimeout(releaseTimer);
    if (stop || mounting || disposed || !near || document.hidden) return;
    mounting = true;
    hero.classList.add('gloss-loading');
    modulePromise ??= import('./gloss-scene');
    modulePromise.then(({ startGlossScene }) => {
      mounting = false;
      if (disposed || !near || document.hidden) {
        hero.classList.remove('gloss-loading');
        return;
      }
      stop = startGlossScene(hero, { skipIntro: started });
      started = true;
    }).catch(() => {
      mounting = false;
      modulePromise = null;
      hero.classList.remove('gloss-loading', 'gloss-visible', 'gloss-ready');
    });
  };
  const release = () => {
    if (stop) { stop(); stop = null; }
    hero.classList.remove('gloss-loading', 'gloss-visible', 'gloss-ready');
  };
  const scheduleRelease = () => {
    clearTimeout(releaseTimer);
    releaseTimer = setTimeout(release, 15000);
  };
  const observer = new IntersectionObserver(([entry]) => {
    near = entry.isIntersecting;
    if (near && !document.hidden) mount();
    else scheduleRelease();
  }, { rootMargin: '100px' });
  const visibility = () => {
    if (document.hidden) scheduleRelease();
    else if (near) mount();
  };
  observer.observe(hero);
  document.addEventListener('visibilitychange', visibility);
  mount();
  if (import.meta.hot) import.meta.hot.dispose(() => {
    disposed = true;
    clearTimeout(releaseTimer);
    observer.disconnect();
    document.removeEventListener('visibilitychange', visibility);
    release();
  });
}