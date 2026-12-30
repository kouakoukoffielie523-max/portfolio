import React, { useEffect, useState } from 'react';
import { portfolioRoot } from './portfolio-react-root';
import GooeyNav from './components/GooeyNav';

function PortfolioNav({ items }) {
    const [active, setActive] = useState(() =>
        Math.max(0, items.findIndex(item => item.href === location.hash))
    );

    useEffect(() => {
        let pending = false;
        const update = () => {
            const headerHeight = document.querySelector('.portfolio-header')?.offsetHeight ?? 0;
            let current = 0;
            items.forEach((item, index) => {
                if (!item.href.startsWith('#')) return;
                const section = document.getElementById(item.href.slice(1));
                if (section && section.getBoundingClientRect().top <= headerHeight + 40) current = index;
            });
            if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
                const contact = items.findIndex(item => item.href === '#contact');
                if (contact >= 0 && window.scrollY > 0) current = contact;
            }
            setActive(current);
        };
        const onScroll = () => {
            if (pending) return;
            pending = true;
            requestAnimationFrame(() => { update(); pending = false; });
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        window.addEventListener('hashchange', onScroll);
        update();
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            window.removeEventListener('hashchange', onScroll);
        };
    }, [items]);

    return <GooeyNav items={items} activeIndex={active} onChange={setActive}
        theme="dark" color="#9ad9ff" activeTextColor="#103650"
        size="lg" frame animationTime={500} />;
}

const target = document.querySelector('[data-gooey-nav]');
if (target) {
    const items = [...target.querySelectorAll('a')].map(link => ({
        label: link.textContent.trim(),
        href: link.getAttribute('href')
    }));
    portfolioRoot(target).render(<PortfolioNav items={items} />);
}
