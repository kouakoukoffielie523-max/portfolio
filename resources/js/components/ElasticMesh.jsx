import React, { useEffect, useRef } from 'react';
import './ElasticMesh.css';

export default function ElasticMesh({ text, color = '#3b5bff', inflate = 1,
    stiffness = .5, wobble = .6, grabRadius = 70, stretch = .5, press = .5,
    shadow = .5, intro = true }) {
    const host = useRef(null);
    const canvas = useRef(null);
    useEffect(() => {
        const el = host.current, output = canvas.current;
        const ctx = output.getContext('2d');
        const source = document.createElement('canvas');
        const ink = source.getContext('2d');
        if (!ctx || !ink) return;
        const media = window.matchMedia('(prefers-reduced-motion: reduce)');
        const pad = 14, cols = 10, rows = 3;
        let width = 0, height = 0, ratio = 1, frame = 0, last = 0, started = 0;
        let active = false, down = false, pointerX = 0, pointerY = 0;
        let points = [], lines = [], lineHeight = 0;
        const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
        const resize = () => {
            const rect = el.getBoundingClientRect();
            width = rect.width; height = rect.height;
            if (!width || !height) return;
            ratio = Math.min(window.devicePixelRatio || 1, 1.25);
            const w = width + pad * 2, h = height + pad * 2;
            output.width = source.width = Math.ceil(w * ratio);
            output.height = source.height = Math.ceil(h * ratio);
            const style = getComputedStyle(el);
            const size = parseFloat(style.fontSize);
            lineHeight = parseFloat(style.lineHeight) || size * 1.12;
            const font = style.fontWeight + ' ' + size + 'px ' + style.fontFamily;
            ink.setTransform(ratio, 0, 0, ratio, 0, 0);
            ink.clearRect(0, 0, w, h);
            ink.font = font;
            ink.textBaseline = 'middle';
            ink.textAlign = style.textAlign === 'right' ? 'right' : 'left';
            const words = text.split(/\s+/);
            lines = []; let line = '';
            for (const word of words) {
                const candidate = line ? line + ' ' + word : word;
                if (line && ink.measureText(candidate).width > width) { lines.push(line); line = word; }
                else line = candidate;
            }
            if (line) lines.push(line);
            const gradient = ink.createLinearGradient(0, pad, 0, pad + height);
            gradient.addColorStop(0, '#ffffff');
            gradient.addColorStop(.24, '#d9e8ff');
            gradient.addColorStop(.48, color);
            gradient.addColorStop(.62, '#9cb5ff');
            gradient.addColorStop(1, '#243cae');
            ink.fillStyle = gradient;
            ink.shadowColor = 'rgba(9, 27, 88,' + (.35 * shadow) + ')';
            ink.shadowBlur = 5 * shadow;
            ink.shadowOffsetY = 3 * shadow;
            const x = pad + (ink.textAlign === 'right' ? width : 0);
            lines.forEach((value, i) => ink.fillText(value, x, pad + lineHeight * (i + .5)));
            points = [];
            for (let y = 0; y <= rows; y++) for (let x = 0; x <= cols; x++) {
                points.push({ x: w * x / cols, y: h * y / rows, dx: 0, dy: 0, vx: 0, vy: 0 });
            }
            el.classList.add('elastic-ready');
            schedule();
        };
        const drawTile = (x, y) => {
            const i = y * (cols + 1) + x;
            const a = points[i], b = points[i + 1], c = points[i + cols + 1];
            const w = width + pad * 2, h = height + pad * 2;
            const tw = w / cols, th = h / rows;
            const ax = a.x + a.dx, ay = a.y + a.dy;
            const m11 = (b.x + b.dx - ax) / tw;
            const m12 = (b.y + b.dy - ay) / tw;
            const m21 = (c.x + c.dx - ax) / th;
            const m22 = (c.y + c.dy - ay) / th;
            ctx.save();
            ctx.transform(m11, m12, m21, m22, ax - m11 * a.x - m21 * a.y, ay - m12 * a.x - m22 * a.y);
            const sx = x * tw, sy = y * th;
            const sw = Math.min(tw + .5, w - sx), sh = Math.min(th + .5, h - sy);
            ctx.drawImage(source, sx * ratio, sy * ratio, sw * ratio, sh * ratio, sx, sy, sw, sh);
            ctx.restore();
        };
        function draw(time) {
            frame = 0;
            if (!points.length) return;
            if (!started) started = time;
            const dt = last ? Math.min(2, (time - last) / 16.67) : 1;
            last = time;
            const entering = intro && !media.matches && time - started < 650;
            let moving = false;
            for (const p of points) {
                const px = p.x - pad, py = p.y - pad;
                const distance = Math.hypot(px - pointerX, py - pointerY);
                const influence = active && !media.matches ? Math.exp(-distance * distance / (2 * grabRadius * grabRadius)) : 0;
                const tx = influence * (pointerX - px) * stretch;
                const ty = influence * (pointerY - py) * stretch + (down ? influence * 14 * press : 0)
                    + (entering ? Math.sin((time - started) / 100 * wobble) * 5 * inflate * (1 - (time - started) / 650) : 0);
                const spring = .035 + stiffness * .12;
                const damping = .65 + wobble * .12;
                p.vx = (p.vx + (tx - p.dx) * spring * dt) * damping;
                p.vy = (p.vy + (ty - p.dy) * spring * dt) * damping;
                p.dx += p.vx * dt; p.dy += p.vy * dt;
                if (Math.abs(p.dx) + Math.abs(p.dy) + Math.abs(p.vx) + Math.abs(p.vy) > .025) moving = true;
            }
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
            ctx.clearRect(0, 0, width + pad * 2, height + pad * 2);
            if (media.matches || (!moving && !active && !entering)) {
                ctx.drawImage(source, 0, 0, source.width / ratio, source.height / ratio);
                last = 0;
                return;
            }
            for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) drawTile(x, y);
            if (moving || entering) schedule();
        }
        const move = e => {
            const rect = el.getBoundingClientRect();
            pointerX = e.clientX - rect.left; pointerY = e.clientY - rect.top;
            active = true; schedule();
        };
        const leave = () => { active = false; down = false; schedule(); };
        const pressPointer = e => { down = true; move(e); };
        const release = () => { down = false; schedule(); };
        const observer = new ResizeObserver(resize);
        observer.observe(el);
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerenter', move);
        el.addEventListener('pointerdown', pressPointer);
        el.addEventListener('pointerleave', leave);
        el.addEventListener('pointercancel', leave);
        window.addEventListener('pointerup', release);
        media.addEventListener('change', resize);
        resize();
        document.fonts?.ready.then(() => { if (el.isConnected) resize(); });
        return () => {
            observer.disconnect(); cancelAnimationFrame(frame);
            el.removeEventListener('pointermove', move); el.removeEventListener('pointerenter', move);
            el.removeEventListener('pointerdown', pressPointer); el.removeEventListener('pointerleave', leave);
            el.removeEventListener('pointercancel', leave); window.removeEventListener('pointerup', release);
            media.removeEventListener('change', resize);
            el.classList.remove('elastic-ready');
        };
    }, [text, color, inflate, stiffness, wobble, grabRadius, stretch, press, shadow, intro]);
    return <span ref={host} className="elastic-mesh" aria-hidden="true">
        <span className="elastic-mesh__text">{text}</span>
        <canvas ref={canvas} className="elastic-mesh__canvas" />
    </span>;
}
