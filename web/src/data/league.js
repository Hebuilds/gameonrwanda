// League data access. Today this reads the generated sample season;
// in phase 2 these functions become Supabase queries with the same shape.
import season from './generated/season-2026.json';
import { teamById } from './teams.js';

export const SEASON = season.season;
export const IS_SAMPLE = season.sample;

export const players = season.players.map((p) => ({ ...p, name: `${p.first} ${p.last}` }));
export const games = season.games;

export const playerById = Object.fromEntries(players.map((p) => [p.id, p]));
export const playerBySlug = Object.fromEntries(players.map((p) => [p.slug, p]));
export const gameById = Object.fromEntries(games.map((g) => [g.id, g]));

const byDate = (a, b) => a.date.localeCompare(b.date);

export const finals = games.filter((g) => g.status === 'final').sort(byDate);
export const liveGames = games.filter((g) => g.status === 'live');
export const upcoming = games.filter((g) => g.status === 'scheduled').sort(byDate);

export const rounds = [...new Set(games.map((g) => g.round))].sort((a, b) => a - b);
export const gamesInRound = (round) => games.filter((g) => g.round === round).sort(byDate);

export const teamGames = (teamId) => games.filter((g) => g.home === teamId || g.away === teamId).sort(byDate);
export const rosterOf = (teamId) => players.filter((p) => p.team === teamId).sort((a, b) => a.number - b.number);

export const winnerOf = (g) => (g.score ? (g.score.home > g.score.away ? g.home : g.away) : null);

/** Side helper: returns { team, score, quarters, box } for 'home' | 'away'. */
export const side = (g, s) => ({
  team: teamById[g[s]],
  score: g.score?.[s],
  quarters: g.quarters?.[s] ?? [],
  box: g.box?.[s] ?? [],
});

export const nextGame = () => liveGames[0] ?? upcoming[0] ?? null;
export const latestFinal = () => finals[finals.length - 1] ?? null;
