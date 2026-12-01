/*
  The match rule: a game only takes the stage when there is one.
  - live:  a game is on now.
  - soon:  the next game tips off within 7 days.
  - none:  an off week. Show the next date (or the playoffs), or the reigning champions.
  The 2026 season is a frozen sample, so "now" is the date of the latest game played;
  with a live data feed it becomes the real clock.
*/
import { liveGames, upcoming, finals } from '../data/league.js';
import { playoffs2026 } from '../data/events.js';
import { seasons } from '../data/history.js';
import { useVariant } from '../data/variants.js';

const WEEK = 7 * 24 * 60 * 60 * 1000;

const asOf = () => new Date(liveGames[0]?.date ?? finals[finals.length - 1]?.date ?? Date.now()).getTime();

const playoffsDate = () => ({
  kind: 'playoffs',
  date: `${playoffs2026.semis.date}T${playoffs2026.semis.times[0]}:00+02:00`,
  label: 'Semi-finals',
  venue: playoffs2026.semis.venue,
});

/** The next date on the calendar: the next scheduled game, else the semi-finals. */
function nextDate() {
  const g = upcoming[0];
  if (g) return { kind: 'game', game: g, date: g.date, label: `Round ${g.round}`, venue: g.venue };
  return playoffsDate();
}

const champion = () => {
  const s = seasons[0];
  return { season: s.season, team: s.champion, runnerUp: s.final.loser };
};

export function computeSpotlight(mode = 'auto') {
  const base = { next: nextDate(), champion: champion() };
  // Preview of an off week: the sample data has games this week, so point at the playoffs.
  if (mode === 'none') return { ...base, next: playoffsDate(), kind: 'none', live: [], soon: [] };
  const soonGames = upcoming.filter((g) => new Date(g.date).getTime() - asOf() <= WEEK);
  if (mode === 'soon') {
    const soon = soonGames.length ? soonGames : upcoming.slice(0, 2);
    return { ...base, kind: soon.length ? 'soon' : 'none', game: soon[0], live: [], soon };
  }
  if (liveGames.length) return { ...base, kind: 'live', game: liveGames[0], live: liveGames, soon: soonGames };
  if (soonGames.length) return { ...base, kind: 'soon', game: soonGames[0], live: [], soon: soonGames };
  return { ...base, kind: 'none', live: [], soon: [] };
}

/** The spotlight, following the "Match" design option while reviewing. */
export function useSpotlight() {
  const mode = useVariant('match');
  return computeSpotlight(mode);
}
