import React from 'react';
import { createRoot } from 'react-dom/client';
import Lightning from './Lightning';

function DashboardLightning() {
  return <Lightning
    color="#4d6bff"
    bolts={1}
    spread={0.6}
    branches={0.5}
    xOffset={0}
    angle={0}
    size={1}
    thickness={1}
    glow={1}
    intensity={1}
    speed={1}
    flicker={0.6}
    mouseInteraction
    mouseStrength={1}
    clickStrike
    intro
    fade={0}
    opacity={0.9}
    lightMode={false}
    className="dashboard-lightning-canvas"
  />;
}

const node = document.querySelector('[data-dashboard-lightning]');
if (node) createRoot(node).render(<DashboardLightning />);