// Basketball standings computed from final games: no draws, ranked by win %.

export function computeStandings(games, teams) {
  const rows = Object.fromEntries(
    teams.map((t) => [t.id, { team: t, gp: 0, w: 0, l: 0, pf: 0, pa: 0, home: [0, 0], away: [0, 0], results: [] }])
  );
  const finals = games.filter((g) => g.status === 'final').sort((a, b) => a.date.localeCompare(b.date));

  for (const g of finals) {
    const h = rows[g.home];
    const a = rows[g.away];
    const hs = g.score.home;
    const as = g.score.away;
    const homeWon = hs > as;
    h.gp++;
    a.gp++;
    h.pf += hs;
    h.pa += as;
    a.pf += as;
    a.pa += hs;
    if (homeWon) {
      h.w++;
      a.l++;
      h.home[0]++;
      a.away[1]++;
    } else {
      a.w++;
      h.l++;
      a.away[0]++;
      h.home[1]++;
    }
    h.results.push(homeWon ? 'W' : 'L');
    a.results.push(homeWon ? 'L' : 'W');
  }

  const list = Object.values(rows).map((r) => {
    const last = r.results.slice(-5).reverse();
    let streak = '';
    if (r.results.length) {
      const lastRes = r.results[r.results.length - 1];
      let n = 0;
      for (let i = r.results.length - 1; i >= 0 && r.results[i] === lastRes; i--) n++;
      streak = `${lastRes}${n}`;
    }
    return {
      ...r,
      // FIBA classification points: 2 for a win, 1 for a loss.
      pts: 2 * r.w + r.l,
      pct: r.gp ? r.w / r.gp : 0,
      diff: r.pf - r.pa,
      ppg: r.gp ? r.pf / r.gp : 0,
      oppg: r.gp ? r.pa / r.gp : 0,
      last5: last,
      streak,
    };
  });

  list.sort((x, y) => y.pts - x.pts || y.pct - x.pct || y.diff - x.diff || y.pf - x.pf);
  const lead = list[0];
  list.forEach((row, i) => {
    row.rank = i + 1;
    row.gb = i === 0 ? 0 : (lead.w - row.w + (row.l - lead.l)) / 2;
  });
  return list;
}

/** Top four make the playoff semi-finals. */
export const PLAYOFF_SPOTS = 4;
