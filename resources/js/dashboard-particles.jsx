import React from 'react';
import { createRoot } from 'react-dom/client';
import ParticleRays from './ParticleRays';

function DashboardParticles() {
  return <ParticleRays
    color="#3b82f6"
    particleColor="#ffffff"
    angle={0}
    spread={1}
    particleCount={16500}
    sparkle={1}
    rippleStrength={1}
    intro
    intensity={1}
    length={1}
    originX={0.5}
    rayCount={12}
    particleSize={1}
    speed={1}
    hoverRadius={0.16}
    rippleSpeed={1}
    introDuration={1.6}
    lightMode={false}
    className="dashboard-particle-rays__canvas"
  />;
}

const mount = document.querySelector('[data-dashboard-particles]');
if (mount) createRoot(mount).render(<DashboardParticles />);