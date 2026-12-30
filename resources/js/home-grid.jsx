import React from 'react';
import { portfolioRoot } from './portfolio-react-root';
import image1 from '../images/home-grid/01.jpg';
import image2 from '../images/home-grid/02.jpg';
import image3 from '../images/home-grid/03.jpg';
import image4 from '../images/home-grid/04.jpg';
import image5 from '../images/home-grid/05.jpg';
import image6 from '../images/home-grid/06.jpg';
import image7 from '../images/home-grid/07.jpg';
import image8 from '../images/home-grid/08.jpg';
import image9 from '../images/home-grid/09.jpg';
import image10 from '../images/home-grid/10.jpg';

const visuals = [image1, image2, image3, image4, image5, image6, image7, image8, image9, image10];
const target = document.querySelector('[data-home-grid]');
if (target) {
  import('./components/GridMotion').then(({ default: GridMotion }) => {
    portfolioRoot(target).render(<GridMotion items={visuals} rows={4} aspectRatio={1.52}
      gap={16} radius={14} angle={-12} speed={24} direction="alternate" parallax={.5}
      spotlight={.6} dim={.35} fade={.35} theme="dark" />);
  }).catch(() => {});
}