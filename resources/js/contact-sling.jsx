import React, { useRef, useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import SlingButton from './components/SlingButton';
import '../css/sling-button.css';

function ContactSling({ form }) {
  const [sending, setSending] = useState(false);
  const timer = useRef(null);
  const busy = useRef(false);
  useEffect(() => () => clearTimeout(timer.current), []);
  const send = () => {
    if (busy.current || !form.reportValidity()) return;
    busy.current = true;
    setSending(true);
    const delay = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 300;
    timer.current = setTimeout(() => {
      form.requestSubmit();
      busy.current = false;
      setSending(false);
    }, delay);
  };
  return <div className="contact-sling-row">
    <SlingButton onSend={send} padColor="#c8e7ff" iconColor="#123653" accentColor="#b8e1ff"
      wellColor="#102e4c" bandColor="#6ca6d5" size={56} strokeWidth={3} armAt={48}
      maxPull={160} launchSpeed={2600} recoil={0.2} flight={120} particles={14}
      spread={60} axis="any" tapSends disabled={sending} ariaLabel="Envoyer le message" />
    <span className="contact-sling-row__label">Envoyer le message</span>
  </div>;
}
const mount = document.querySelector('[data-contact-sling]');
const form = mount?.closest('form');

if (mount && form) createRoot(mount).render(<ContactSling form={form} />);
