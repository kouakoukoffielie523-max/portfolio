import React from 'react';
import { portfolioRoot } from './portfolio-react-root';
import EchoText from './components/EchoText';

const target = document.querySelector('[data-echo-text]');
if (target) {
    const text = target.dataset.echoValue ??= target.textContent.trim();
    portfolioRoot(target).render(
        <EchoText text={text} fontSize="inherit" fontWeight="inherit" color="inherit"
            echoes={5} offset={14} blur={1} mode="entrance" clickBurst={false} />
    );
}
