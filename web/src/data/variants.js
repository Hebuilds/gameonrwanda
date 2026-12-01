/*
  Design options: sections with two designs, so Yves can compare them on the real site.
  Pick with the "Design options" pill (shown with ?review=1, or in dev), or in the
  address: ?hero=court&live=scoreboard&events=timeline&hub=tabs&highlights=feature
  The choice lasts for this tab. Set `default` here to make a design the public one.
*/
import { useSyncExternalStore } from 'react';

export const VARIANTS = {
  hero: {
    label: 'Hero',
    default: 'court',
    options: [
      { id: 'court', label: 'Court' },
      { id: 'centre', label: 'League Centre' },
      { id: 'editorial', label: 'Editorial' },
    ],
  },
  live: {
    label: 'Live & upcoming',
    default: 'cards',
    options: [
      { id: 'cards', label: 'Cards' },
      { id: 'scoreboard', label: 'Scoreboard' },
    ],
  },
  events: {
    label: 'Events',
    default: 'tiles',
    options: [
      { id: 'tiles', label: 'Tiles' },
      { id: 'timeline', label: 'Timeline' },
    ],
  },
  hub: {
    label: 'Race for the semis',
    default: 'split',
    options: [
      { id: 'split', label: 'Split' },
      { id: 'tabs', label: 'Sticky tabs' },
    ],
  },
  highlights: {
    label: 'Highlights',
    default: 'rail',
    options: [
      { id: 'rail', label: 'Rail' },
      { id: 'feature', label: 'Feature' },
    ],
  },
  // Not a design: previews the match rule (lib/spotlight.js). "auto" follows the data.
  match: {
    label: 'Match',
    default: 'auto',
    options: [
      { id: 'auto', label: 'Data' },
      { id: 'soon', label: 'This week' },
      { id: 'none', label: 'No game' },
    ],
  },
};

// v3: a new key, so choices saved while reviewing the older designs don't hide the new default.
const KEY = 'gor-variants-v3';
const listeners = new Set();
let state = load();

function load() {
  const out = {};
  if (typeof window === 'undefined') return out;
  try {
    Object.assign(out, JSON.parse(window.sessionStorage.getItem(KEY) || '{}'));
  } catch {
    /* ignore */
  }
  const q = new URLSearchParams(window.location.search);
  for (const [k, v] of Object.entries(VARIANTS)) {
    const pick = q.get(k);
    if (pick && v.options.some((o) => o.id === pick)) out[k] = pick;
  }
  save(out);
  return out;
}

function save(s) {
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* ignore */
  }
}

export function getVariant(key) {
  return state[key] ?? VARIANTS[key].default;
}

export function setVariant(key, id) {
  state = { ...state, [key]: id };
  save(state);
  listeners.forEach((l) => l());
}

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

/** The chosen design for one section. Re-renders when it changes. */
export function useVariant(key) {
  return useSyncExternalStore(
    subscribe,
    () => getVariant(key),
    () => VARIANTS[key].default
  );
}

/** A link that opens the site with the current choices. */
export function shareLink() {
  const u = new URL(window.location.href);
  for (const k of Object.keys(VARIANTS)) u.searchParams.set(k, getVariant(k));
  u.searchParams.set('review', '1');
  return u.toString();
}

/** Whether the Design options pill shows: ?review=1 turns it on for the tab, ?review=0 off. */
export function reviewMode() {
  if (typeof window === 'undefined') return false;
  try {
    const q = new URLSearchParams(window.location.search).get('review');
    if (q === '1') window.sessionStorage.setItem('gor-review', '1');
    if (q === '0') window.sessionStorage.removeItem('gor-review');
    return import.meta.env.DEV || window.sessionStorage.getItem('gor-review') === '1';
  } catch {
    return import.meta.env.DEV;
  }
}
