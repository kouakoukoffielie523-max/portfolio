import React from 'react';
import { createRoot } from 'react-dom/client';
import LiquidEther from './LiquidEther';

function DashboardLiquidEther() {
  return <LiquidEther
    colors={["#174875", "#7dbdff", "#ffffff"]}
    mouseForce={20}
    cursorSize={100}
    persistence={0.75}
    autoDemo
    autoSpeed={0.35}
    autoIntensity={1.35}
    intensity={1}
    viscosity={0}
    resolution={0.3}
    fpsLimit={30}
    clickBurst
    bounceEdges={false}
    intro
    lightMode={false}
  />;
}

const mount = document.querySelector('[data-dashboard-liquid-ether]');
if (mount) createRoot(mount).render(<DashboardLiquidEther />);
