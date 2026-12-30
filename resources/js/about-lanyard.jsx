import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';


function AboutLanyard() {
  const scene = useRef(null);
  const [Lanyard, setLanyard] = useState(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let active = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      import('./components/Lanyard').then(module => {
        if (active) setLanyard(() => module.default);
      }).catch(() => {});
    }, { rootMargin: '250px' });
    observer.observe(scene.current);
    return () => { active = false; observer.disconnect(); };
  }, []);
  useEffect(() => {
    if (!Lanyard || !scene.current) return;
    const observer = new MutationObserver(() => {
      if (scene.current?.querySelector('canvas')) { setReady(true); observer.disconnect(); }
    });
    observer.observe(scene.current, { childList: true, subtree: true });
    if (scene.current.querySelector('canvas')) { setReady(true); observer.disconnect(); }
    return () => observer.disconnect();
  }, [Lanyard]);
  return <div ref={scene} className="about-lanyard" data-ready={ready ? '' : undefined}
    role="img" aria-label="Portrait de Kouakou Koffi Elie">
    <img className="about-lanyard__fallback" src="/images/about-portrait.png" alt="" loading="lazy" />
    {Lanyard && <Lanyard frontImage="/images/about-portrait.png" backImage="/images/about-portrait.png"
      imageFit="cover" cardColor="#ffffff" orientation="portrait" finish="glossy"
      cornerRadius={0.3} size={0.6} anchor="center" strapLength={0.5}
      strapColor="#111111" strapWidth={0.65} metal="silver" gravity={1}
      damping={0.5} elasticity={0.5} breeze={0.5} interactive intro />}
  </div>;
}
const mount = document.querySelector('[data-about-lanyard]');
if (mount) createRoot(mount).render(<AboutLanyard />);