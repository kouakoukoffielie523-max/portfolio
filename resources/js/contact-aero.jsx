import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import AeroShards from './components/AeroShards';
import ShardCanvas from './components/ShardCanvas';
import '../css/aero-shards.css';

function ContactAero() {
  const [gpuAvailable, setGpuAvailable] = useState(() => typeof navigator !== 'undefined' && !!navigator.gpu);
  return <div className="contact-aero" aria-hidden="true">
    <ShardCanvas />
    {gpuAvailable && <div className="contact-aero__gpu"><AeroShards shardColor="#6DAEFF"
      accentColor="#D4EAFF" placement="full" material="glass" markers="plus"
      count={1300} depthOfField={0.75} vignette={0.3} mouseInteraction pulseOnClick
      holdToGather lightMode={false} glow={0.35} grain={0.06} intro
      mouseStrength={0.6} parallax={0.5} dpr={1.25} onError={() => setGpuAvailable(false)} /></div>}
  </div>;
}
const mount = document.querySelector('[data-contact-aero]');
if (mount) createRoot(mount).render(<ContactAero />);

