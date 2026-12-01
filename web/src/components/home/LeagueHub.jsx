import { Link } from 'react-router';
import { games, playerById, liveGames } from '../../data/league.js';
import { teams, teamById } from '../../data/teams.js';
import { computeStandings } from '../../lib/standings.js';
import { aggregatePlayers, leaders } from '../../lib/leaders.js';
import { fmtAvg } from '../../lib/format.js';
import { Monogram, MoreLink, SampleNote, LiveDot, Tag } from '../ui.jsx';
import RowHead from './RowHead.jsx';
import StandingsTable from '../league/StandingsTable.jsx';
import { Reveal, Stagger, StaggerItem } from '../motion.jsx';

const table = computeStandings(games, teams);
const stats = aggregatePlayers(games);
const CATS = [
  { key: 'ppg', label: 'Points', unit: 'PPG' },
  { key: 'rpg', label: 'Rebounds', unit: 'RPG' },
  { key: 'apg', label: 'Assists', unit: 'APG' },
];

function StandingsCard() {
  const live = liveGames[0];
  return (
    <div className="card-pad h-full rounded-card bg-mist">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="eyebrow text-ink/55">Standings · Regular season</p>
        {live && (
          <Link to={`/games/${live.id}`} className="inline-flex items-center gap-2 rounded-pill bg-paper px-3 py-1 text-[12px] hover:bg-accent-tint">
            <LiveDot /> {teamById[live.away].abbr} v {teamById[live.home].abbr} live now
          </Link>
        )}
      </div>
      <StandingsTable rows={table} />
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <MoreLink to="/rcl?season=2026#standings">Full standings</MoreLink>
        <SampleNote />
      </div>
    </div>
  );
}

function LeadersCard() {
  return (
    <div data-tone="dark" className="card-pad h-full rounded-card bg-ink text-paper">
      <p className="eyebrow text-paper/55">Season leaders · per game</p>
      <Stagger className="mt-2">
        {CATS.map((c) => {
          const top = leaders(stats, c.key, { n: 3 });
          const [first, ...others] = top;
          const p = playerById[first.pid];
          return (
            <StaggerItem key={c.key} className="border-b border-paper/15 py-5 last:border-0 last:pb-0">
              <div className="flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[13px] text-paper/60">{c.label}</p>
                  <Link to={`/players/${p.slug}`} className="mt-1 flex items-center gap-2.5 hover:underline hover:underline-offset-4">
                    <Monogram team={p.team} size="xs" tone="accent" />
                    <span className="truncate text-[17px]">{p.name}</span>
                  </Link>
                </div>
                <p className="shrink-0 text-right">
                  <span className="display block text-[56px] leading-[0.9] text-accent tnum">{fmtAvg(first[c.key])}</span>
                  <span className="text-[11px] uppercase tracking-[0.12em] text-paper/55">{c.unit}</span>
                </p>
              </div>
              <ol className="mt-3 space-y-1 text-[14px] text-paper/70">
                {others.map((s, i) => {
                  const o = playerById[s.pid];
                  return (
                    <li key={s.pid} className="flex justify-between gap-3 tnum">
                      <span className="truncate">
                        {i + 2}. {o.name} <span className="text-paper/45">· {teamById[o.team].abbr}</span>
                      </span>
                      <span>{fmtAvg(s[c.key])}</span>
                    </li>
                  );
                })}
              </ol>
            </StaggerItem>
          );
        })}
      </Stagger>
      <MoreLink to="/stats" light className="mt-6">
        All stats
      </MoreLink>
    </div>
  );
}

export default function LeagueHub() {
  return (
    <section className="cv-auto pt-[var(--section-gap)]">
      <div className="wrap">
        <RowHead index="04" title="Race for the semis" note="RCL 2026 · Regular season" link="/rcl?season=2026" linkLabel="Season page" />
        <p className="-mt-2 mb-8 max-w-xl text-[16px] text-ink/65 md:-mt-6 md:mb-10 md:text-[17px]">
          Six institutions, ten rounds, four places in the semi-finals. <Tag tone="line" className="ml-1 align-middle">Sample season</Tag>
        </p>
        <div className="grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <StandingsCard />
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <LeadersCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
