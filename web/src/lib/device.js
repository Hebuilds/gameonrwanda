// What the inline script in index.html decided before first paint (see there).
const root = () => (typeof document === 'undefined' ? null : document.documentElement);

/** Phones and tablets: no hover, coarse pointer. Native scrolling, no edge blur. */
export const isTouch = () => Boolean(root()?.hasAttribute('data-touch'));

/** Low-end device, Save-Data, reduced motion or reduced transparency. */
export const isLite = () => root()?.getAttribute('data-perf') === 'lite';

/** A mouse or trackpad on a capable machine: the only place for scroll-driven scenes and 3D. */
export const isRich = () => {
  if (typeof window === 'undefined') return false;
  return !isTouch() && !isLite() && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
};
