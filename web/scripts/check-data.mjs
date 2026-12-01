// Sanity checks for the sample season: box scores add up, shot lines are valid,
// standings totals match games played.
//   node scripts/check-data.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { teams } from '../src/data/teams.js';
import { computeStandings } from '../src/lib/standings.js';
import { aggregatePlayers, leaders } from '../src/lib/leaders.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const season = JSON.parse(fs.readFileSync(path.join(here, '../src/data/generated/season-2026.json'), 'utf8'));
const { games, players } = season;
let problems = 0;
const fail = (msg) => {
  problems++;
  console.log('FAIL', msg);
};

for (const g of games) {
  if (!g.score) continue;
  for (const s of ['home', 'away']) {
    const rows = g.box[s].filter((r) => !r.dnp);
    const sum = rows.reduce((a, r) => a + r.pts, 0);
    if (sum !== g.score[s]) fail(`${g.id} ${s} box pts ${sum} != score ${g.score[s]}`);
    const q = g.quarters[s].reduce((a, b) => a + b, 0);
    if (q !== g.score[s]) fail(`${g.id} ${s} quarters ${q} != score ${g.score[s]}`);
    const min = rows.reduce((a, r) => a + r.min, 0);
    if (g.status === 'final' && min !== 200) fail(`${g.id} ${s} minutes ${min}`);
    for (const r of rows) {
      const calc = 2 * (r.fgm - r.tpm) + 3 * r.tpm + r.ftm;
      if (calc !== r.pts) fail(`${g.id} ${r.pid} shot line ${calc} != pts ${r.pts}`);
      if (r.fgm > r.fga || r.tpm > r.tpa || r.ftm > r.fta || r.tpa > r.fga) fail(`${g.id} ${r.pid} made > attempted`);
      if (r.fgm - r.tpm < 0) fail(`${g.id} ${r.pid} negative twos`);
    }
  }
  if (g.status === 'final' && g.score.home === g.score.away) fail(`${g.id} ended in a tie`);
}

const table = computeStandings(games, teams);
const finals = games.filter((g) => g.status === 'final').length;
const wins = table.reduce((a, r) => a + r.w, 0);
const losses = table.reduce((a, r) => a + r.l, 0);
if (wins !== finals || losses !== finals) fail(`standings W ${wins} / L ${losses} vs ${finals} finals`);

const ids = new Set(players.map((p) => p.id));
const slugs = new Set(players.map((p) => p.slug));
if (slugs.size !== players.length) fail('duplicate player slugs');
for (const g of games) for (const s of ['home', 'away']) for (const r of g.box?.[s] ?? []) if (!ids.has(r.pid)) fail(`${g.id} unknown pid ${r.pid}`);

console.log('\nStandings');
for (const r of table) console.log(`${r.rank}. ${r.team.abbr.padEnd(5)} ${r.w}-${r.l}  pf ${r.pf} pa ${r.pa}  gb ${r.gb}  ${r.streak}  last5 ${r.last5.join('')}`);
const stats = aggregatePlayers(games);
const byId = Object.fromEntries(players.map((p) => [p.id, p]));
for (const key of ['ppg', 'rpg', 'apg']) {
  console.log(`\n${key}`, leaders(stats, key, { n: 3 }).map((s) => `${byId[s.pid].first} ${byId[s.pid].last} (${s.team}) ${s[key].toFixed(1)}`).join(' | '));
}
console.log(problems ? `\n${problems} problem(s)` : '\nAll checks passed');
process.exit(problems ? 1 : 0);
