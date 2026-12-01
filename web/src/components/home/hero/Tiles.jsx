// The League Centre tiles, with real data. Used by the League Centre hero (and its
// pieces by the Editorial hero). Plain cards: no glass, so they are cheap to move.
import { Link } from 'react-router';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { games, playerById, upcoming } from '../../../data/league.js';
import { teams, teamById } from '../../../data/teams.js';
import { playoffs2026 } from '../../../data/events.js';
import { computeStandings, PLAYOFF_SPOTS } from '../../../lib/standings.js';
import { aggregatePlayers, leaders } from '../../../lib/leaders.js';
import { fmtAvg, fmtDay, fmtTime } from '../../../lib/format.js';
import MatchupArt, { Crest } from '../../league/Matchup.jsx';
import { Emblem } from '../../brand/Logo.jsx';
import { LiveDot, Monogram, cx } from '../../ui.jsx';

const table = computeStandings(games, teams);
const stats = aggregatePlayers(games);
const topScorer = leaders(stats, 'ppg', { n: 1 })[0];

const tileBase = 'spot relative flex flex-col overflow-hidden rounded-none';

/** Status line for a game: "Live · Q4 06:12" or "Sat 28 Nov · 16:00". */
export function gameWhen(game) {
  return game.status === 'live' ? `Live · ${game.clock}` : `${fmtDay(game.date)} · ${fmtTime(game.date)}`;
}

/** The match tile: matchup art and score when there is a game, else the next date and the champions. */
export function SpotlightTile({ spot, className }) {
  if (spot.kind === 'none') return <OffWeekTile spot={spot} className={className} />;
  const g = spot.game;
  const live = g.status === 'live';
  const away = teamById[g.away];
  const home = teamById[g.home];
  return (
    <Link to={`/games/${g.id}`} className={cx(tileBase, 'group min-h-[220px] text-paper', className)} data-ink>
      <MatchupArt away={g.away} home={g.home} animated={live} className="absolute inset-0" stageClassName="pb-10" />
      <div className="relative flex items-center justify-between gap-3 p-4">
        <span className={cx('inline-flex items-center gap-2 rounded-pill px-2.5 py-1 text-[11px] uppercase tracking-[0.12em]', live ? 'bg-paper text-ink' : 'border border-paper/35')}>
          {live && <LiveDot />} {live ? `Live · ${g.clock}` : spot.kind === 'soon' ? 'This week' : 'Next'}
        </span>
        <span className="text-[12px] text-paper/70">Round {g.round}</span>
      </div>
      <div className="relative mt-auto flex items-end justify-between gap-3 p-4 pt-0">
        <div className="min-w-0">
          <p className="display text-[30px] leading-none tnum">
            {live ? (
              <>
                {away.abbr} {g.score.away}
                <span className="text-paper/50"> – </span>
                {g.score.home} {home.abbr}
              </>
            ) : (
              <>
                {away.abbr} <span className="text-paper/50">v</span> {home.abbr}
              </>
            )}
          </p>
          <p className="mt-1.5 truncate text-[13px] text-paper/70">{live ? g.venue : `${fmtDay(g.date)} · ${fmtTime(g.date)} · ${g.venue}`}</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-pill bg-paper px-3 py-1.5 text-[13px] text-ink transition-colors group-hover:bg-accent group-hover:text-night">
          {live ? 'Game Centre' : 'Preview'} <ArrowRight className="size-3.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

function OffWeekTile({ spot, className }) {
  const n = spot.next;
  const c = spot.champion;
  return (
    <Link to="/rcl?season=2026" className={cx(tileBase, 'group min-h-[220px] bg-ink p-5 text-paper', className)} data-ink>
      <Emblem withText tone="accent" className="pointer-events-none absolute -right-6 -top-6 size-[150px] opacity-90 transition-transform duration-700 group-hover:rotate-[30deg]" />
      <p className="eyebrow text-paper/60">Off week · next tip-off</p>
      <p className="display mt-3 text-[clamp(34px,3.4vw,46px)] leading-none">{fmtDay(n.date)}</p>
      <p className="mt-2 text-[14px] text-paper/75">
        {n.label} · {fmtTime(n.date)} · {n.venue}
      </p>
      <div className="mt-auto flex items-center gap-3 border-t border-paper/15 pt-4">
        <Crest team={c.team} size={34} ring={false} />
        <p className="text-[13px] leading-snug text-paper/75">
          <span className="text-paper">{teamById[c.team].name}</span>, {c.season} champions
        </p>
      </div>
    </Link>
  );
}

export function StandingsTile({ className, rows = 5 }) {
  return (
    <Link to="/rcl?season=2026#standings" className={cx(tileBase, 'group bg-paper p-4 shadow-chip', className)}>
      <div className="mb-2 flex items-center justify-between">
        <p className="eyebrow text-ink/55">Standings</p>
        <span className="text-[12px] text-ink/45">W–L</span>
      </div>
      <ol className="text-[14px]">
        {table.slice(0, rows).map((r, i) => (
          <li key={r.team.id} className={cx('flex items-center gap-2.5 py-1.5', i === PLAYOFF_SPOTS - 1 && i < rows - 1 && 'border-b border-dashed border-accent')}>
            <span className="w-4 text-ink/45 tnum">{i + 1}</span>
            <Crest team={r.team} size={22} ring={false} className="!bg-mist" />
            <span className="flex-1 truncate">{r.team.short}</span>
            <span className="tnum">
              {r.w}–{r.l}
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-auto flex items-center gap-1.5 pt-2 text-[12.5px] text-ink/60 group-hover:text-ink">
        Top {PLAYOFF_SPOTS} reach the semis <ArrowRight className="size-3" aria-hidden="true" />
      </p>
    </Link>
  );
}

export function ScorerTile({ className }) {
  const p = playerById[topScorer.pid];
  return (
    <Link to={`/players/${p.slug}`} className={cx(tileBase, 'group bg-paper p-4 shadow-chip', className)}>
      <p className="eyebrow text-ink/55">Top scorer</p>
      <div className="mt-auto flex items-end justify-between gap-3 pt-3">
        <div className="min-w-0">
          <Monogram team={p.team} size="sm" tone="ink" />
          <p className="mt-2 line-clamp-2 text-[15px] leading-tight">{p.name}</p>
          <p className="text-[12px] text-ink/50">{teamById[p.team].short}</p>
        </div>
        <p className="shrink-0 text-right">
          <span className="display block text-[34px] leading-[0.9] text-accent tnum sm:text-[44px]">{fmtAvg(topScorer.ppg)}</span>
          <span className="text-[11px] uppercase tracking-[0.12em] text-ink/50">PPG</span>
        </p>
      </div>
    </Link>
  );
}

export function ImpactTile({ className }) {
  return (
    <Link to="/sport-saves-lives#back-to-school" className={cx(tileBase, 'group bg-accent-tint p-4 text-accent-deep', className)}>
      <p className="eyebrow opacity-75">Sport Saves Lives</p>
      <p className="display mt-auto pt-3 text-[52px] leading-[0.9] tnum">141</p>
      <p className="mt-1 text-[13.5px] leading-snug">kids back in school with Save the Children Rwanda</p>
    </Link>
  );
}

export function FixturesTile({ spot, className }) {
  const list = spot?.kind === 'none' ? [] : upcoming.slice(0, 3);
  const rows = list.length
    ? list.map((g) => ({ key: g.id, when: `${fmtDay(g.date).split(' ')[0]} ${fmtTime(g.date)}`, what: `${teamById[g.away].abbr} v ${teamById[g.home].abbr}`, to: `/games/${g.id}` }))
    : [
        { key: 'semis', when: fmtDay(`${playoffs2026.semis.date}T12:00:00+02:00`), what: 'Semi-finals', to: '/rcl?season=2026#playoffs' },
        { key: 'final', when: fmtDay(`${playoffs2026.finals.date}T12:00:00+02:00`), what: 'Final', to: '/rcl?season=2026#playoffs' },
      ];
  return (
    <div className={cx(tileBase, 'bg-paper p-4 shadow-chip', className)}>
      <p className="eyebrow flex items-center gap-2 text-ink/55">
        <CalendarDays className="size-3.5" strokeWidth={1.8} aria-hidden="true" /> Up next
      </p>
      <ul className="mt-2 text-[14px]">
        {rows.map((r) => (
          <li key={r.key}>
            <Link to={r.to} className="flex items-center justify-between gap-3 border-b border-ink/8 py-2 last:border-0 hover:text-accent">
              <span className="text-ink/55 tnum">{r.when}</span>
              <span className="display text-[17px] tracking-[0.04em]">{r.what}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
