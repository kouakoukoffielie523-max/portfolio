import React, { useEffect, useRef } from 'react';

function randomGenerator(seed) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function makeShard(random) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const points = [[5 + random()*8, 29 + random()*7], [22 + random()*9, 13 + random()*9],
    [54 + random()*5, 20 + random()*8], [43 + random()*7, 40 + random()*7],
    [17 + random()*8, 48 + random()*5]];
  const path = () => {
    ctx.beginPath();
    points.forEach(([x,y],i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    ctx.closePath();
  };
  const fill = ctx.createLinearGradient(10, 10, 48, 53);
  fill.addColorStop(0, 'rgba(213,241,255,.94)');
  fill.addColorStop(.28, 'rgba(91,180,255,.65)');
  fill.addColorStop(.52, 'rgba(30,101,183,.2)');
  fill.addColorStop(.76, 'rgba(135,211,255,.68)');
  fill.addColorStop(1, 'rgba(44,115,200,.45)');
  path(); ctx.fillStyle = fill; ctx.fill();
  ctx.strokeStyle = 'rgba(174,225,255,.82)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(...points[0]); ctx.lineTo(33,31); ctx.lineTo(...points[2]);
  ctx.lineTo(...points[1]); ctx.closePath();
  ctx.fillStyle = 'rgba(185,228,255,.28)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(...points[0]); ctx.lineTo(33,31); ctx.lineTo(...points[3]);
  ctx.strokeStyle = 'rgba(210,239,255,.62)'; ctx.lineWidth = .8; ctx.stroke();
  return canvas;
}

export default function ShardCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current, ctx = canvas.getContext('2d');
    if (!ctx) return;
    const random = randomGenerator(1337);
    const sprites = Array.from({length: 12}, () => makeShard(random));
    const shards = Array.from({length: 520}, (_, i) => ({
      x: random(), y: random(), z: random(), phase: random()*Math.PI*2,
      angle: random()*Math.PI*2, sprite: i % sprites.length
    })).sort((a,b) => a.z-b.z);
    const pointer = {x: .5, y: .5, tx: .5, ty: .5};
    const rings = [];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let width = 1, height = 1, frame = 0, last = 0, clock = 0, visible = true;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width); height = Math.max(1, rect.height);
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width*dpr); canvas.height = Math.round(height*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      if (reduced.matches) draw(0);
    };
    const draw = time => {
      ctx.clearRect(0,0,width,height);
      pointer.x += (pointer.tx-pointer.x)*.065;
      pointer.y += (pointer.ty-pointer.y)*.065;
      const amount = width < 500 ? 260 : shards.length;
      for (let i=0; i<amount; i++) {
        const s = shards[i], z = s.z;
        const x = (s.x*1.22-.11)*width + Math.sin(time*.34+s.phase)*width*.035
          + (pointer.x-.5)*width*.13*z;
        const y = (s.y*1.2-.1)*height + Math.cos(s.x*8+time*.45+s.phase)*height*.035
          + (pointer.y-.5)*height*.12*z;
        const size = 7 + z*z*34;
        ctx.save(); ctx.translate(x,y);
        ctx.rotate(s.angle + Math.sin(time*.38+s.phase)*.7);
        ctx.globalAlpha = (.25 + z*.62) * (.82 + .18*Math.sin(time+s.phase));
        ctx.drawImage(sprites[s.sprite],-size/2,-size/2,size,size);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      for (let i=rings.length-1;i>=0;i--) {
        const r=rings[i], age=time-r.time;
        if (age>1.25) { rings.splice(i,1); continue; }
        ctx.beginPath(); ctx.ellipse(r.x*width,r.y*height, 4+age*65, 3+age*42,0,0,Math.PI*2);
        ctx.strokeStyle='rgba(170,222,255,'+((1-age/1.25)*.65)+')'; ctx.lineWidth=1.5; ctx.stroke();
      }
    };
    const tick = now => {
      frame = requestAnimationFrame(tick);
      if (!visible || document.hidden || reduced.matches) { last=0; return; }
      if (last && now-last<32) return;
      clock += last ? Math.min(.06,(now-last)/1000) : 0;
      last=now; draw(clock);
    };
    const move = e => {
      const r=canvas.getBoundingClientRect();
      pointer.tx=Math.max(0,Math.min(1,(e.clientX-r.left)/Math.max(1,r.width)));
      pointer.ty=Math.max(0,Math.min(1,(e.clientY-r.top)/Math.max(1,r.height)));
    };
    const down = e => {
      if (reduced.matches || e.target.closest('input, textarea, button, a, label')) return;
      const r=canvas.getBoundingClientRect();
      if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) return;
      rings.push({x:(e.clientX-r.left)/width,y:(e.clientY-r.top)/height,time:clock});
      if(rings.length>4) rings.shift();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const intersection = new IntersectionObserver(entries => { visible=entries[0].isIntersecting; });
    intersection.observe(canvas);
    resize(); draw(0); frame=requestAnimationFrame(tick);
    window.addEventListener('pointermove',move,{passive:true});
    window.addEventListener('pointerdown',down,{passive:true});
    return () => {
      cancelAnimationFrame(frame); observer.disconnect(); intersection.disconnect();
      window.removeEventListener('pointermove',move); window.removeEventListener('pointerdown',down);
    };
  }, []);
  return <canvas ref={ref} className="contact-shard-canvas" aria-hidden="true" />;
}
