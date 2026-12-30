import './portfolio-intro.css';

const hero = document.querySelector('#accueil.hero-crystal');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
let seen = false;
try { seen = sessionStorage.getItem('portfolio-intro-seen') === '1'; } catch {}

if (hero && !reduced.matches && !seen) {
  const intro = document.createElement('div');
  intro.className = 'portfolio-intro';
  intro.setAttribute('aria-hidden', 'true');
  intro.innerHTML = `
    <div class="portfolio-intro__center">
      <span class="portfolio-intro__word portfolio-intro__word--left">CRÉATION</span>
      <svg class="portfolio-intro__ring" viewBox="0 0 160 160">
        <circle class="portfolio-intro__track" cx="80" cy="80" r="70" />
        <circle class="portfolio-intro__stroke" cx="80" cy="80" r="70" pathLength="100" />
      </svg>
      <strong>KKE</strong>
      <span class="portfolio-intro__word portfolio-intro__word--right">TECHNOLOGIE</span>
    </div>`;
  document.body.appendChild(intro);
  let timer;
  const finish = () => {
    clearTimeout(timer);
    intro.remove();
    try { sessionStorage.setItem('portfolio-intro-seen', '1'); } catch {}
  };
  intro.addEventListener('animationend', event => {
    if (event.target === intro && event.animationName === 'intro-exit') finish();
  });
  timer = window.setTimeout(finish, 2100);
  if (import.meta.hot) import.meta.hot.dispose(finish);
}
