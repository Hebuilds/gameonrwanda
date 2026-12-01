import { createContext, useContext, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { isTouch } from '../lib/device.js';

const LenisContext = createContext(null);
export const useLenis = () => useContext(LenisContext);

/**
 * Lenis smooth scrolling, for mouse and trackpad only. Phones and tablets keep native
 * scrolling (smoothest there, and Lenis's frame loop and touch listeners cost battery),
 * and it is off when the visitor prefers reduced motion.
 */
export default function SmoothScroll({ children }) {
  const [lenis, setLenis] = useState(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (isTouch() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const instance = new Lenis({ lerp: 0.11, smoothWheel: true, autoRaf: true, anchors: false });
    setLenis(instance);
    return () => instance.destroy();
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/** Scroll helper that works with or without Lenis. */
export function scrollToTarget(lenis, target, { immediate = false, offset = 0 } = {}) {
  if (lenis) {
    lenis.scrollTo(target, { immediate, offset, duration: immediate ? 0 : 1.1 });
    return;
  }
  if (typeof target === 'number') window.scrollTo({ top: target, behavior: immediate ? 'instant' : 'smooth' });
  else target?.scrollIntoView?.({ behavior: immediate ? 'instant' : 'smooth', block: 'start' });
}
