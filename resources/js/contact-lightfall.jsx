import React from 'react';
import { createRoot } from 'react-dom/client';
import Lightfall from './Lightfall';

function ContactLightfall() {
  return <Lightfall
    colors={["#ffffff"]} backgroundColor="#94a3b8" speed={0.3} streakCount={2}
    streakWidth={0.8} twinkle={0.3} backgroundGlow={0.1} headGlow={0.6} bloom={0.35}
    mouseInteraction holdToWarp intro streakLength={1} density={0.6} glow={1} depth={0.5}
    zoom={3} mouseStrength={0.4} mouseRadius={0.45} lens={0.5} fade={0} lightMode={false}
    className="contact-lightfall__canvas"
  />;
}

const mount = document.querySelector('[data-contact-lightfall]');
if (mount) createRoot(mount).render(<ContactLightfall />);

