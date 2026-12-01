// Dates are stored with a +02:00 (CAT) offset; we format them in Kigali time.
const TZ = 'Africa/Kigali';

export const fmtDay = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: TZ });

export const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ });

export const fmtShortDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: TZ });

export const fmtTime = (iso) =>
  new Date(iso).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: TZ });

/** .778 style win percentage. */
export const fmtPct = (x) => (x >= 1 ? '1.000' : x.toFixed(3).replace(/^0/, ''));

export const fmtAvg = (x) => x.toFixed(1);

export const fmtShooting = (pct) => `${(pct * 100).toFixed(1)}%`;

export const fmtNum = (n) => n.toLocaleString('en-GB');

/** "Saturday 28 November" (no year), for date group headings. */
export const fmtWeekday = (isoDay) =>
  new Date(`${isoDay}T12:00:00+02:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: TZ });
