/*
  Light and dark mode (poulo.site's model). index.html sets the first theme before paint:
  the visitor's saved choice, else the device setting. Until the visitor picks, the site
  keeps following the device. Switching grows the new theme as a circle from the toggle.
*/
import { useSyncExternalStore } from 'react';
import { isLite } from './device.js';

const KEY = 'gor-theme';
const COLORS = { light: '#FFFFFF', dark: '#0C0B0A' };
const listeners = new Set();

const read = () => (document.documentElement.classList.contains('dark') ? 'dark' : 'light');

function apply(theme) {
  const d = document.documentElement;
  d.classList.add('theme-swap');
  d.classList.toggle('dark', theme === 'dark');
  d.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COLORS[theme]);
  listeners.forEach((l) => l());
}

const endSwap = () => document.documentElement.classList.remove('theme-swap');

/**
 * Switch theme. `origin` is the point the circle grows from (the toggle's centre).
 * The reveal is skipped with reduced motion, in lite mode and where View Transitions are missing.
 */
export function setTheme(theme, origin) {
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* private mode: the choice lasts for this page only */
  }
  const d = document.documentElement;
  const calm = isLite() || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || calm) {
    apply(theme);
    requestAnimationFrame(endSwap);
    return;
  }
  const x = origin?.x ?? window.innerWidth - 40;
  const y = origin?.y ?? 40;
  const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  d.classList.add('theme-reveal');
  const t = document.startViewTransition(() => apply(theme));
  t.ready
    .then(() => {
      endSwap();
      d.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 700, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    })
    .catch(endSwap);
  t.finished.finally(() => {
    endSwap();
    d.classList.remove('theme-reveal');
  });
}

// Follow the device until the visitor makes a choice.
if (typeof window !== 'undefined') {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    let saved = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {
      /* ignore */
    }
    if (saved) return;
    apply(e.matches ? 'dark' : 'light');
    requestAnimationFrame(endSwap);
  });
}

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

/** Current theme, re-rendering on change. */
export function useTheme() {
  return useSyncExternalStore(subscribe, read, () => 'light');
}
