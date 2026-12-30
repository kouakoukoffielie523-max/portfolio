import { createRoot } from 'react-dom/client';

const roots = globalThis.__portfolioReactRoots ??= new WeakMap();

export function portfolioRoot(element) {
    if (!roots.has(element)) roots.set(element, createRoot(element));
    return roots.get(element);
}
