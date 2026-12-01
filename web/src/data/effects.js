/*
  The effects switchboard. Each heavier effect has one flag here.
  Set a flag to false and that effect is skipped, and its code (Three.js for the
  3D ones) is never downloaded. Yves reviews them all and switches some off.
*/
export const EFFECTS = {
  ball3d: true, // 3D basketball: rolling along "GAME ON", and in the League Centre hero (Three.js)
  cursor: true, // the dot that trails the pointer and opens over links (mouse only)
  dotCourt: true, // halftone dot court behind Champions and Enter a team (Three.js)
  trophy3d: true, // turning trophy in the Champions band (Three.js)
  assemble: true, // hero cards flying together into the League Centre as you scroll
  edgeBlur: false, // progressive blur at the top and bottom edges of the screen (off in v3: crisp paper)
  blurReveal: true, // headline words going from blurred to sharp
};

/*
  ?fx=off in the address turns every effect off for this tab (to compare the
  plain version); ?fx=on turns them back on. The choice survives page changes.
*/
function readOverride() {
  if (typeof window === 'undefined') return false;
  try {
    const q = new URLSearchParams(window.location.search).get('fx');
    if (q === 'off') window.sessionStorage.setItem('gor-fx', 'off');
    if (q === 'on') window.sessionStorage.removeItem('gor-fx');
    return window.sessionStorage.getItem('gor-fx') === 'off';
  } catch {
    return false;
  }
}

export const FX_OFF = readOverride();

/** True when the named effect should run. */
export function fx(name) {
  return !FX_OFF && Boolean(EFFECTS[name]);
}
