import '../css/contact-sling.css';

const form = document.querySelector('.contact-page .contact-form');
const button = form?.querySelector('[data-sling-send]');
if (form && button) {
  const sling = button.closest('.sling-button');
  const pad = button.querySelector('.sling-button__face');
  const band = sling.querySelector('.sling-button__band');
  const arc = sling.querySelector('.sling-button__arc');
  const fx = sling.querySelector('.sling-button__particles');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let grip = null, suppressClick = false, pending = false, committing = false;
  const arm = 48, max = 160, well = 33;
  const reset = () => {
    pad.style.transition = 'transform 380ms cubic-bezier(.2,.8,.2,1)';
    pad.style.transform = '';
    band.setAttribute('d', '');
    arc.style.opacity = '0';
    sling.removeAttribute('data-armed');
    sling.removeAttribute('data-held');
  };
  const paint = (dx, dy) => {
    const raw = Math.hypot(dx, dy);
    if (!raw) return;
    const d = max * raw / (max + raw);
    const x = dx / raw * d, y = dy / raw * d;
    const p = Math.min(1, d / arm);
    pad.style.transition = 'none';
    pad.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    band.setAttribute('d', 'M-30 0 L' + x + ' ' + y + ' L30 0 M0 -30 L' + x + ' ' + y + ' L0 30');
    band.style.opacity = String(p);
    arc.style.opacity = String(p);
    arc.setAttribute('stroke-dasharray', p + ' 1');
    sling.toggleAttribute('data-armed', d >= arm);
    return d >= arm;
  };
  button.addEventListener('pointerdown', e => {
    if (e.button !== 0 || pending || grip) return;
    grip = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false, armed: false };
    suppressClick = false;
    button.setPointerCapture(e.pointerId);
    sling.setAttribute('data-held', '');
  });
  button.addEventListener('pointermove', e => {
    if (!grip || e.pointerId !== grip.id) return;
    const dx = e.clientX - grip.x, dy = e.clientY - grip.y;
    if (Math.hypot(dx, dy) > 5) grip.moved = true;
    if (!reduce.matches) grip.armed = !!paint(dx, dy);
    else grip.armed = Math.hypot(dx, dy) >= arm;
  });
  const release = (e, cancelled) => {
    if (!grip || e.pointerId !== grip.id) return;
    const { moved, armed } = grip;
    grip = null;
    suppressClick = moved || cancelled;
    reset();
    if (moved && armed && !cancelled) form.requestSubmit(button);
  };
  button.addEventListener('pointerup', e => release(e, false));
  button.addEventListener('pointercancel', e => release(e, true));
  button.addEventListener('lostpointercapture', e => release(e, true));
  button.addEventListener('click', e => {
    if (suppressClick && e.detail !== 0) { e.preventDefault(); suppressClick = false; }
  });
  const burst = () => {
    if (reduce.matches) return;
    for (let i = 0; i < 14; i++) {
      const dot = document.createElement('i');
      dot.className = 'sling-button__dot';
      fx.append(dot);
      const angle = -Math.PI / 2 + (Math.random() - .5) * 1.1;
      const distance = 55 + Math.random() * 65;
      const animation = dot.animate([
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: 'translate(' + Math.cos(angle)*distance + 'px,' + Math.sin(angle)*distance + 'px) scale(.2)', opacity: 0 }
      ], { duration: 250 + Math.random()*130, easing: 'cubic-bezier(.2,.7,.2,1)' });
      animation.onfinish = () => dot.remove();
      animation.oncancel = () => dot.remove();
    }
  };
  form.addEventListener('submit', e => {
    if (committing) return;
    e.preventDefault();
    if (pending) return;
    pending = true;
    burst();
    button.setAttribute('aria-disabled', 'true');
    setTimeout(() => {
      committing = true;
      form.requestSubmit(button);
      committing = false;
      pending = false;
      button.removeAttribute('aria-disabled');
    }, reduce.matches ? 0 : 260);
  });
}
