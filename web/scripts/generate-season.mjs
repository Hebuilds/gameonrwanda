// Generates the illustrative RCL 2026 season (rosters, schedule, results, box scores).
// Deterministic: the same seed always gives the same season.
//   node scripts/generate-season.mjs
// Output: src/data/generated/season-2026.json
//
// Everything here is SAMPLE data for the design preview. Real 2024/2025 facts live in
// src/data/history.js and are never generated.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { teams } from '../src/data/teams.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(here, '../src/data/generated/season-2026.json');

// ---------- seeded random ----------
function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(20261128);
const r = (a, b) => a + rand() * (b - a);
const ri = (a, b) => Math.floor(r(a, b + 1));
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// ---------- names (invented; real 2025 players stay in history.js only) ----------
const FIRST = ['Eric', 'Patrick', 'Jean Paul', 'Kevin', 'Fabrice', 'Claude', 'Emmanuel', 'Didier', 'Alain', 'Christian', 'Aimable', 'Fiston', 'Thierry', 'Cedric', 'Arsene', 'Gilbert', 'Innocent', 'Pacifique', 'Elvis', 'Moise', 'Samuel', 'Daniel', 'Joseph', 'Prince', 'Brian', 'Steven', 'Ivan', 'Kenny', 'Junior', 'Gad', 'Benjamin', 'Regis', 'Valens', 'Jimmy', 'Bonheur', 'Achille', 'Sandrine', 'Josue', 'Bertrand', 'Felix', 'Hubert', 'Landry', 'Serge', 'Olivier', 'Dieudonne', 'Ange', 'Eddy', 'Frank', 'Gerard', 'Lionel'];
const LAST = ['Mugisha', 'Habimana', 'Niyonzima', 'Uwimana', 'Nshimiyimana', 'Hakizimana', 'Ndayisaba', 'Mutabazi', 'Gatete', 'Kayitare', 'Rukundo', 'Mugabo', 'Iradukunda', 'Ishimwe', 'Manzi', 'Ntwari', 'Bizimana', 'Karangwa', 'Munyaneza', 'Twagirimana', 'Ngabo', 'Kwizera', 'Shema', 'Gasana', 'Nsengiyumva', 'Murenzi', 'Kalisa', 'Sibomana', 'Nzeyimana', 'Byiringiro', 'Nyirimana', 'Habiyaremye', 'Tuyishime', 'Mukiza', 'Hirwa', 'Gakwaya', 'Rutayisire', 'Mazimpaka', 'Nzabonimpa', 'Rwema', 'Kamanzi', 'Mbabazi', 'Nkusi', 'Rugamba', 'Sebahire', 'Bugingo', 'Muhire', 'Nkurunziza', 'Kabera', 'Gahima', 'Rurangwa', 'Sezikeye', 'Mpano', 'Rwabukumba', 'Kanamugire'];

const JOBS = {
  Banking: ['Relationship Manager', 'Credit Analyst', 'Branch Officer', 'Risk Officer', 'IT Engineer', 'Treasury Analyst', 'Compliance Officer', 'Teller Supervisor', 'Finance Officer', 'Digital Banking Lead'],
  Energy: ['Electrical Engineer', 'Grid Technician', 'Planning Officer', 'Procurement Officer', 'Field Supervisor', 'Metering Specialist', 'Network Engineer', 'HR Officer'],
  Government: ['Immigration Officer', 'Border Control Officer', 'Passport Officer', 'Records Officer', 'Visa Officer', 'IT Officer', 'Legal Officer'],
  'Telecom infrastructure': ['Site Engineer', 'NOC Technician', 'Field Engineer', 'Project Coordinator', 'Power Systems Engineer', 'Finance Officer'],
  Aviation: ['Cabin Crew', 'Flight Dispatcher', 'Aircraft Technician', 'Ground Operations', 'Cargo Officer', 'Sales Executive', 'Station Officer'],
};

const POSITIONS = ['PG', 'SG', 'SF', 'PF', 'C', 'PG', 'SG', 'SF', 'PF', 'C', 'SG'];
const HEIGHT = { PG: [176, 188], SG: [182, 194], SF: [188, 198], PF: [194, 204], C: [198, 210] };

const slugify = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const usedNames = new Set();
const players = [];
for (const team of teams) {
  const numbers = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 21, 22, 23, 24, 30, 33, 34, 44, 55]).slice(0, POSITIONS.length);
  POSITIONS.forEach((pos, i) => {
    let first, last, key;
    do {
      first = pick(FIRST);
      last = pick(LAST);
      key = `${last} ${first}`;
    } while (usedNames.has(key));
    usedNames.add(key);
    const starter = i < 5;
    players.push({
      id: `${team.id}-${String(i + 1).padStart(2, '0')}`,
      slug: slugify(`${first} ${last}`),
      first,
      last,
      team: team.id,
      number: numbers[i],
      position: pos,
      height: ri(...HEIGHT[pos]),
      age: ri(23, 39),
      job: pick(JOBS[team.sector]),
      starter,
      // How much of the team's offence runs through this player.
      usage: starter ? r(0.9, 1.6) : r(0.35, 0.8),
      verified: rand() > 0.08,
    });
  });
}
// Make slugs unique across the league.
const seen = {};
for (const p of players) {
  seen[p.slug] = (seen[p.slug] || 0) + 1;
  if (seen[p.slug] > 1) p.slug = `${p.slug}-${seen[p.slug]}`;
}
const rosterOf = (teamId) => players.filter((p) => p.team === teamId);

// ---------- schedule: double round robin, circle method ----------
const ids = teams.map((t) => t.id);
function roundRobin(list) {
  const n = list.length;
  const arr = [...list];
  const rounds = [];
  for (let k = 0; k < n - 1; k++) {
    const pairs = [];
    for (let i = 0; i < n / 2; i++) {
      const a = arr[i];
      const b = arr[n - 1 - i];
      pairs.push(k % 2 === 0 ? [a, b] : [b, a]);
    }
    rounds.push(pairs);
    arr.splice(1, 0, arr.pop());
  }
  return rounds;
}
const firstHalf = roundRobin(shuffle(ids));
const rounds = [...firstHalf, ...firstHalf.map((pairs) => pairs.map(([a, b]) => [b, a]))];

const VENUES = ['BK Arena', 'Lycée de Kigali', 'Club Rafiki, Nyamirambo'];
const TIMES = ['14:00', '16:00', '18:00'];
const firstSaturday = new Date(Date.UTC(2026, 8, 26)); // 26 Sep 2026
const dateOf = (round, slot) => {
  const d = new Date(firstSaturday);
  d.setUTCDate(d.getUTCDate() + 7 * (round - 1));
  const iso = d.toISOString().slice(0, 10);
  return `${iso}T${TIMES[slot]}:00+02:00`;
};

// ---------- scores ----------
const strengthOf = (id) => teams.find((t) => t.id === id).strength;

function splitInt(total, parts, minW = 0.2, maxW = 0.32) {
  const w = Array.from({ length: parts }, () => r(minW, maxW));
  const sum = w.reduce((a, b) => a + b, 0);
  const raw = w.map((x) => (x / sum) * total);
  const out = raw.map(Math.floor);
  let rest = total - out.reduce((a, b) => a + b, 0);
  const order = raw.map((x, i) => [x - Math.floor(x), i]).sort((a, b) => b[0] - a[0]);
  for (let k = 0; k < rest; k++) out[order[k % parts][1]]++;
  return out;
}

function allocate(total, weights) {
  const sum = weights.reduce((a, b) => a + b, 0) || 1;
  const raw = weights.map((w) => (w / sum) * total);
  const out = raw.map(Math.floor);
  let rest = total - out.reduce((a, b) => a + b, 0);
  const order = raw.map((x, i) => [x - Math.floor(x), i]).sort((a, b) => b[0] - a[0]);
  for (let k = 0; k < rest; k++) out[order[k % out.length][1]]++;
  return out;
}

// Break a player's points into 3s, 2s and free throws with plausible attempts.
function shotLine(pts, pos) {
  const guard = pos === 'PG' || pos === 'SG';
  const wing = pos === 'SF';
  let tpm = 0;
  const maxThrees = Math.floor(pts / 3);
  const threeRate = guard ? 0.34 : wing ? 0.26 : pos === 'PF' ? 0.12 : 0.03;
  for (let i = 0; i < maxThrees; i++) if (rand() < threeRate) tpm++;
  let left = pts - tpm * 3;
  let ftm = Math.min(left, Math.round(left * r(0.08, 0.28)));
  if ((left - ftm) % 2 !== 0) ftm = ftm > 0 ? ftm - 1 : ftm + 1;
  if (ftm < 0) ftm = 0;
  if (ftm > left) ftm = left - ((left - ftm) % 2);
  const twoM = (left - ftm) / 2;
  const fgm = twoM + tpm;
  const twoA = twoM === 0 ? ri(0, 2) : Math.max(twoM, Math.round(twoM / r(0.42, 0.6)));
  const tpa = tpm === 0 ? (guard || wing ? ri(0, 3) : ri(0, 1)) : Math.max(tpm, Math.round(tpm / r(0.26, 0.42)));
  const fta = ftm === 0 ? (rand() < 0.2 ? 2 : 0) : Math.max(ftm, Math.round(ftm / r(0.58, 0.8)));
  return { fgm, fga: twoA + tpa, tpm, tpa, ftm, fta };
}

function boxScore(teamId, teamPts, won) {
  const roster = rosterOf(teamId);
  const dnp = rand() < 0.6 ? pick(roster.filter((p) => !p.starter)) : null;
  const active = roster.filter((p) => p !== dnp);
  const minutes = allocate(200, active.map((p) => (p.starter ? r(26, 34) : r(7, 18))));
  const ptsW = active.map((p, i) => p.usage * r(0.55, 1.45) * (minutes[i] / 30));
  const pts = allocate(teamPts, ptsW);
  const reb = allocate(ri(33, 46) + (won ? 2 : 0), active.map((p, i) => ({ PG: 0.5, SG: 0.65, SF: 1, PF: 1.5, C: 1.8 })[p.position] * minutes[i] * r(0.6, 1.4)));
  const ast = allocate(ri(9, 18) + (won ? 2 : 0), active.map((p, i) => ({ PG: 2.4, SG: 1.3, SF: 0.9, PF: 0.6, C: 0.4 })[p.position] * minutes[i] * r(0.5, 1.5)));
  const stl = allocate(ri(4, 10), active.map((p, i) => minutes[i] * r(0.4, 1.6)));
  const blk = allocate(ri(1, 6), active.map((p, i) => ({ PG: 0.1, SG: 0.2, SF: 0.6, PF: 1.3, C: 2 })[p.position] * minutes[i] * r(0.3, 1.7)));
  const tov = allocate(ri(9, 17), active.map((p, i) => p.usage * minutes[i] * r(0.5, 1.5)));
  const pf = allocate(ri(12, 21), active.map((p, i) => minutes[i] * r(0.5, 1.5)));
  const rows = active.map((p, i) => ({
    pid: p.id,
    starter: p.starter,
    min: minutes[i],
    pts: pts[i],
    reb: reb[i],
    ast: ast[i],
    stl: stl[i],
    blk: blk[i],
    tov: tov[i],
    pf: Math.min(pf[i], 5),
    ...shotLine(pts[i], p.position),
  }));
  if (dnp) rows.push({ pid: dnp.id, starter: false, dnp: true });
  return rows;
}

const gameScore = (b) => (b.dnp ? -99 : b.pts + 0.4 * b.fgm - 0.7 * b.fga - 0.4 * (b.fta - b.ftm) + 0.7 * b.reb + 0.7 * b.ast + b.stl + 0.7 * b.blk - b.tov);

function teamPoints(team, opp, isHome) {
  const base = 66 + 22 * (strengthOf(team) - strengthOf(opp)) + (isHome ? 1.5 : 0);
  return Math.round(base + r(-11, 11));
}

const games = [];
rounds.forEach((pairs, rIdx) => {
  const round = rIdx + 1;
  pairs.forEach(([home, away], slot) => {
    const id = `rcl26-r${String(round).padStart(2, '0')}-g${slot + 1}`;
    const base = { id, season: 2026, round, date: dateOf(round, slot), venue: round >= 9 ? VENUES[0] : VENUES[(rIdx + slot) % VENUES.length], home, away };

    const isLive = round === 10 && slot === 0;
    const isFinal = round <= 9;
    if (!isFinal && !isLive) {
      games.push({ ...base, status: 'scheduled' });
      return;
    }

    let hp = teamPoints(home, away, true);
    let ap = teamPoints(away, home, false);
    let periods = 4;
    let otH = 0;
    let otA = 0;
    if (!isLive && hp === ap) {
      periods = 5;
      do {
        otH = ri(4, 13);
        otA = ri(4, 13);
      } while (otH === otA);
    }

    if (isLive) {
      // Live game: three quarters played, a few minutes into the fourth.
      const hq = splitInt(hp, 4);
      const aq = splitInt(ap, 4);
      const hNow = hq[0] + hq[1] + hq[2] + Math.round(hq[3] * 0.4);
      const aNow = aq[0] + aq[1] + aq[2] + Math.round(aq[3] * 0.4);
      const quarters = { home: [hq[0], hq[1], hq[2], Math.round(hq[3] * 0.4)], away: [aq[0], aq[1], aq[2], Math.round(aq[3] * 0.4)] };
      games.push({
        ...base,
        status: 'live',
        clock: 'Q4 · 06:12',
        quarters,
        score: { home: hNow, away: aNow },
        box: { home: boxScore(home, hNow, hNow > aNow), away: boxScore(away, aNow, aNow > hNow) },
      });
      return;
    }

    const hq = splitInt(hp, 4);
    const aq = splitInt(ap, 4);
    if (periods === 5) {
      hq.push(otH);
      aq.push(otA);
    }
    const hs = hq.reduce((a, b) => a + b, 0);
    const as = aq.reduce((a, b) => a + b, 0);
    const box = { home: boxScore(home, hs, hs > as), away: boxScore(away, as, as > hs) };
    const winnerSide = hs > as ? 'home' : 'away';
    const potg = [...box[winnerSide]].sort((a, b) => gameScore(b) - gameScore(a))[0].pid;
    games.push({ ...base, status: 'final', quarters: { home: hq, away: aq }, score: { home: hs, away: as }, box, potg });
  });
});

// Strip generator-only fields from players.
const outPlayers = players.map(({ usage, ...p }) => p);

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify({ season: 2026, sample: true, players: outPlayers, games }, null, 0));
const finals = games.filter((g) => g.status === 'final');
console.log(`wrote ${path.relative(process.cwd(), OUT)}: ${outPlayers.length} players, ${games.length} games (${finals.length} final, ${games.filter((g) => g.status === 'live').length} live)`);
for (const g of finals.slice(-3)) console.log(g.id, g.home, g.score.home, '-', g.score.away, g.away, g.quarters.home.length > 4 ? '(OT)' : '');
