import React from 'react';
import { portfolioRoot } from './portfolio-react-root';
import StarBorder from './components/StarBorder';

const target = document.querySelector('[data-star-contact]');
if (target) {
  const link = target.querySelector('a');
  if (link) portfolioRoot(target).render(
    <StarBorder as="a" href={link.getAttribute('href')} className="hero-star-contact"
      color="#c3ebff" trailColor="#57baff" duration={3.5} thickness={1.5}
      radius={999} trailLength={.25} glow={.6} sparkle hover="brighten"
      backgroundColor="rgba(8,45,85,.28)" textColor="#ffffff" borderColor="rgba(218,243,255,.8)">
      Me contacter
    </StarBorder>
  );
}
