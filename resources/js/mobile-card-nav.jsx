import './mobile-card-nav.css';
import React from 'react';
import { portfolioRoot } from './portfolio-react-root';
import CardNav from './components/CardNav';


const target = document.querySelector('[data-mobile-card-nav]');
if (target) {
  const links = [...document.querySelectorAll('[data-gooey-nav] a')].map(a => ({
    label: a.textContent.trim(), href: a.getAttribute('href')
  }));
  const items = [{ links }];
  portfolioRoot(target).render(<CardNav items={items} logo={<span>Espace admin</span>} logoHref={target.dataset.admin} logoAlt="Espace admin" ariaLabel="Navigation mobile" intro={false} />);
}
