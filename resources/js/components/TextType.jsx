import React, { useEffect, useState } from 'react';
import './TextType.css';

export default function TextType({
    text, typingSpeed = 45, pauseDuration = 1500, deletingSpeed = 35,
    deleteMode = 'backspace', typeEffect = 'none', mistakes = 0,
    cursorStyle = 'underscore', cursorGlide = true, showCursor = true,
    cursorColor = 'currentColor', prefixColor = 'currentColor',
    cursorBlinkDuration = 0.5, cursorCharacter = '_', prefix = '', startDelay = 0
}) {
    const words = Array.isArray(text) ? text : [text];
    const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const [state, setState] = useState({ index: 0, count: 0, phase: 'start' });
    useEffect(() => {
        const media = window.matchMedia('(prefers-reduced-motion: reduce)');
        const update = () => setReduced(media.matches);
        media.addEventListener('change', update);
        return () => media.removeEventListener('change', update);
    }, []);
    const word = words[state.index] ?? '';
    useEffect(() => {
        if (reduced || !words.length) return;
        let delay;
        let next;
        if (state.phase === 'start') {
            delay = startDelay;
            next = { ...state, phase: 'typing' };
        } else if (state.phase === 'typing') {
            delay = typingSpeed;
            const count = Math.min(state.count + 1, word.length);
            next = { ...state, count, phase: count === word.length ? 'pause' : 'typing' };
        } else if (state.phase === 'pause' && words.length > 1) {
            delay = pauseDuration;
            next = { ...state, phase: 'deleting' };
        } else if (state.phase === 'deleting') {
            delay = deletingSpeed;
            const count = deleteMode === 'instant' ? 0 : Math.max(0, state.count - 1);
            next = count ? { ...state, count } : { index: (state.index + 1) % words.length, count: 0, phase: 'typing' };
        } else return;
        const timer = window.setTimeout(() => setState(next), delay);
        return () => window.clearTimeout(timer);
    }, [state, reduced, word, words.length, typingSpeed, pauseDuration, deletingSpeed, deleteMode, startDelay]);
    const visible = reduced ? word : word.slice(0, state.count);
    return <span className="text-type">
        <span className="text-type__reserve" aria-hidden="true">{prefix}{word}{showCursor && cursorCharacter}</span>
        <span className="text-type__visible" aria-hidden="true">
            <span style={{ color: prefixColor }}>{prefix}</span>{visible}
            {showCursor && !reduced && <span className={'text-type__cursor' + (cursorGlide ? ' text-type__cursor--glide' : '')}
                style={{ color: cursorColor, '--cursor-blink': cursorBlinkDuration + 's' }}>{cursorCharacter}</span>}
        </span>
    </span>;
}
