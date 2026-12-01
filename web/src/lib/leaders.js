// Season stats aggregated from box scores of final games.

const KEYS = ['min', 'pts', 'reb', 'ast', 'stl', 'blk', 'tov', 'pf', 'fgm', 'fga', 'tpm', 'tpa', 'ftm', 'fta'];

export function aggregatePlayers(games) {
  const totals = {};
  for (const g of games) {
    if (g.status !== 'final') continue;
    for (const s of ['home', 'away']) {
      for (const row of g.box[s]) {
        if (row.dnp) continue;
        const t = (totals[row.pid] ??= { pid: row.pid, team: g[s], gp: 0, gs: 0, ...Object.fromEntries(KEYS.map((k) => [k, 0])) });
        t.gp++;
        if (row.starter) t.gs++;
        for (const k of KEYS) t[k] += row[k];
      }
    }
  }
  return Object.values(totals).map((t) => ({
    ...t,
    ppg: t.pts / t.gp,
    rpg: t.reb / t.gp,
    apg: t.ast / t.gp,
    spg: t.stl / t.gp,
    bpg: t.blk / t.gp,
    mpg: t.min / t.gp,
    fgPct: t.fga ? t.fgm / t.fga : 0,
    tpPct: t.tpa ? t.tpm / t.tpa : 0,
    ftPct: t.fta ? t.ftm / t.fta : 0,
  }));
}

export const CATEGORIES = [
  { key: 'ppg', total: 'pts', label: 'Points', short: 'PTS' },
  { key: 'rpg', total: 'reb', label: 'Rebounds', short: 'REB' },
  { key: 'apg', total: 'ast', label: 'Assists', short: 'AST' },
  { key: 'spg', total: 'stl', label: 'Steals', short: 'STL' },
  { key: 'bpg', total: 'blk', label: 'Blocks', short: 'BLK' },
];

/** Leaders by per-game average, with a minimum of games played. */
export function leaders(stats, key, { n = 5, minGames = 3 } = {}) {
  return stats
    .filter((s) => s.gp >= minGames)
    .sort((a, b) => b[key] - a[key] || b.gp - a.gp)
    .slice(0, n);
}

export function aggregateTeams(games, teams) {
  const rows = Object.fromEntries(teams.map((t) => [t.id, { team: t, gp: 0, ...Object.fromEntries(KEYS.map((k) => [k, 0])) }]));
  for (const g of games) {
    if (g.status !== 'final') continue;
    for (const s of ['home', 'away']) {
      const r = rows[g[s]];
      r.gp++;
      for (const row of g.box[s]) if (!row.dnp) for (const k of KEYS) r[k] += row[k];
    }
  }
  return Object.values(rows).map((r) => ({
    ...r,
    ppg: r.gp ? r.pts / r.gp : 0,
    rpg: r.gp ? r.reb / r.gp : 0,
    apg: r.gp ? r.ast / r.gp : 0,
    fgPct: r.fga ? r.fgm / r.fga : 0,
    tpPct: r.tpa ? r.tpm / r.tpa : 0,
  }));
}
