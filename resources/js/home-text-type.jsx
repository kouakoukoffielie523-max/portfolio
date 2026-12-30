import React from 'react';
import { portfolioRoot } from './portfolio-react-root';
import ElasticMesh from './components/ElasticMesh';

document.querySelectorAll('[data-home-text-type]').forEach(target => {
    const text = target.textContent.trim();
    target.parentElement.setAttribute('aria-label', text);
    portfolioRoot(target).render(<ElasticMesh text={text} color="#3b5bff" inflate={1}
        stiffness={.5} wobble={.6} grabRadius={70} stretch={.5} press={.5} shadow={.5} intro />);
});
