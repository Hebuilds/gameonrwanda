// RCL season page, structured like Okapi's Road to BAL event page:
// season switch → banner with result card → sticky section tabs (scroll spy) →
// games by date → standings → road to the final → leaders → teams.
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { games, liveGames, playerById } from '../data/league.js';
import { teams, teamById } from '../data/teams.js';
import { seasons as pastSeasons, placeLabel } from '../data/history.js';
import { SEASONS, seasonMeta, playoffs2026 } from '../data/events.js';
import { site } from '../data/site.js';
import { computeStandings } from '../lib/standings.js';
import { aggregatePlayers, leaders } from '../lib/leaders.js';
import { fmtAvg, fmtWeekday } from '../lib/format.js';
import StandingsTable from '../components/league/StandingsTable.jsx';
import { GameRow } from '../components/league/GameCard.jsx';
import MatchupArt, { Crest } from '../components/league/Matchup.jsx';
import { Arrow, Button, LiveDot, SampleNote, cx } from '../components/ui.jsx';
import { Reveal, Stagger, StaggerItem, Lines } from '../components/motion.jsx';
import { useLenis, scrollToTarget } from '../components/SmoothScroll.jsx';
import { Wordmark } from '../components/brand/Logo.jsx';

const SUB_NAV_OFFSET = -150;

/* ---------- small building blocks ---------- */

function SectionTitle({ eyebrow, title, note }) {
  return (
    <Reveal className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="eyebrow flex items-center gap-2 text-ink/60">
          <span className="size-2 rounded-none bg-accent" /> {eyebrow}
        </p>
        <h2 className="display display-lg mt-3">{title}</h2>
      </div>
      {note && <p className="max-w-sm text-[14px] text-ink/60 md:text-right">{note}</p>}
    </Reveal>
  );
}

function SeasonSwitch({ season, onChange }) {
  return (
    <div className="inline-flex rounded-pill bg-mist p-1.5" role="group" aria-label="Season">
      {SEASONS.map((s) => {
        const active = s === season;
        return (
          <button
            key={s}
            onClick={() => onChange(s)}
            aria-pressed={active}
            className={cx('h-10 rounded-pill px-4 text-[14px] transition-colors duration-200', active ? 'bg-ink text-paper' : 'hover:bg-stone')}
          >
            {s} <span className={active ? 'text-paper/60' : 'text-ink/45'}>· {seasonMeta[s].status}</span>
          </button>
        );
      })}
    </div>
  );
}

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids.join(',')]); // eslint-disable-line react-hooks/exhaustive-deps
  return active;
}

function SubNav({ sections }) {
  const lenis = useLenis();
  const active = useScrollSpy(sections.map((s) => s.id));
  return (
    <nav aria-label="Season sections" className="sticky z-30 mt-12 border-b border-ink/10 bg-paper" style={{ top: 'calc(var(--nav-space) + 8px)' }}>
      <div className="wrap no-scrollbar flex gap-6 overflow-x-auto">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget(lenis, document.getElementById(s.id), { offset: SUB_NAV_OFFSET + 30 });
              window.history.replaceState(null, '', `#${s.id}`);
            }}
            className={cx(
              'relative shrink-0 py-4 text-[15px] transition-colors',
              active === s.id ? 'text-ink' : 'text-ink/50 hover:text-ink'
            )}
          >
            {s.label}
            <span className={cx('absolute inset-x-0 bottom-[-1.5px] h-[3px] rounded-pill bg-accent transition-transform duration-300 origin-left', active === s.id ? 'scale-x-100' : 'scale-x-0')} />
          </a>
        ))}
      </div>
    </nav>
  );
}

/* ---------- banner ---------- */

function ResultCard({ season }) {
  if (season === 2026) {
    const g = liveGames[0];
    if (!g) return null;
    return (
      <Link to={`/games/${g.id}`} data-tone="dark" className="group block overflow-hidden rounded-card bg-ink text-paper">
        <MatchupArt away={g.away} home={g.home} animated className="aspect-[16/8]" />
        <div className="p-6">
          <p className="flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-paper/70">
            <LiveDot /> Live · {g.clock} · Round {g.round}
          </p>
          {['away', 'home'].map((s) => (
            <div key={s} className="mt-3 flex items-center justify-between">
              <span className="flex items-center gap-3 text-[17px]">
                <Crest team={g[s]} size={30} ring={false} /> {teamById[g[s]].name}
              </span>
              <span className="display text-[34px] leading-none tnum">{g.score[s]}</span>
            </div>
          ))}
          <p className="mt-5 flex items-center justify-between border-t border-paper/15 pt-4 text-[14px]">
            <span className="text-paper/60">{g.venue}</span>
            <span className="inline-flex items-center gap-1.5">
              Game Centre <Arrow className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </p>
        </div>
      </Link>
    );
  }
  const h = pastSeasons.find((x) => x.season === season);
  return (
    <div data-tone="dark" className="overflow-hidden rounded-card bg-ink text-paper">
      <MatchupArt away={h.final.loser} home={h.final.winner} className="aspect-[16/8]" />
      <div className="p-6">
        <p className="eyebrow text-accent-tint">Champions</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="flex items-center gap-3 text-[19px]">
            <Crest team={h.final.winner} size={34} ring={false} /> {teamById[h.final.winner].name}
          </span>
          <span className="text-[13px] uppercase tracking-[0.1em] text-accent-tint">Won</span>
        </div>
        <div className="mt-2 flex items-center justify-between text-paper/55">
          <span className="flex items-center gap-3 text-[17px]">
            <Crest team={h.final.loser} size={34} ring={false} className="opacity-70" /> {teamById[h.final.loser].name}
          </span>
          <span className="text-[13px] uppercase tracking-[0.1em]">Runner-up</span>
        </div>
        <p className="mt-5 border-t border-paper/15 pt-4 text-[14px] text-paper/60">Final · {season}</p>
      </div>
    </div>
  );
}

function Banner({ season, onSeason, sections }) {
  const meta = seasonMeta[season];
  const lenis = useLenis();
  const table = season === 2026 ? computeStandings(games, teams) : null;
  const statusLine = season === 2026 ? `${table[0].team.short} lead, ${table[0].w}–${table[0].l}` : meta.summary;
  return (
    <section className="wrap pt-8 md:pt-10">
      <SeasonSwitch season={season} onChange={onSeason} />
      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <Wordmark title="" className="h-14 text-ink md:h-[72px]" />
          <p className="eyebrow mt-6 text-ink/60">
            {site.league} · Season {season} · Kigali
          </p>
          <Lines key={season} as="h1" lines={[meta.title]} className="display display-3xl mt-3 max-w-[14ch]" immediate />
          <p className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-[15px] text-ink/65">
            <span>{meta.dates}</span>
            <span aria-hidden="true">·</span>
            <span>{meta.venue}</span>
            <span aria-hidden="true">·</span>
            <span className="text-ink">{statusLine}</span>
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button onClick={() => scrollToTarget(lenis, document.getElementById(sections[0].id), { offset: SUB_NAV_OFFSET + 30 })} arrow>
              {season === 2026 ? 'Games & results' : 'How it ended'}
            </Button>
            <Button to="/stats" variant="secondary">
              Stats
            </Button>
          </div>
        </div>
        <Reveal className="lg:col-span-5" delay={0.1}>
          <ResultCard season={season} />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 2026: live data sections ---------- */

function GamesSection() {
  const [showAll, setShowAll] = useState(false);
  const lastRound = Math.max(...games.map((g) => g.round));
  const shown = games.filter((g) => showAll || g.round >= lastRound - 2).sort((a, b) => a.date.localeCompare(b.date));
  const byDay = [];
  for (const g of shown) {
    const day = g.date.slice(0, 10);
    const last = byDay[byDay.length - 1];
    if (last && last.day === day) last.games.push(g);
    else byDay.push({ day, round: g.round, games: [g] });
  }
  return (
    <section id="games" className="wrap scroll-mt-40 pt-14">
      <SectionTitle eyebrow="Game Centre" title="Games & results" note="Times in Kigali (CAT, GMT+2). Open any game for the box score." />
      {!showAll && (
        <button onClick={() => setShowAll(true)} className="mb-8 inline-flex h-10 items-center gap-2 rounded-pill border-[1.5px] border-ink/25 bg-paper px-4 text-[14px] hover:border-ink">
          Show rounds 1–{lastRound - 3}
        </button>
      )}
      <div className="grid gap-x-6 gap-y-10 md:grid-cols-2">
        {byDay.map((d) => (
          <Reveal key={d.day}>
            <h3 className="mb-3 flex items-baseline justify-between border-b border-ink/10 pb-2">
              <span className="text-[19px]">{fmtWeekday(d.day)}</span>
              <span className="text-[13px] text-ink/55">Round {d.round}</span>
            </h3>
            <div className="space-y-3">
              {d.games.map((g) => (
                <GameRow key={g.id} game={g} tone={g.status === 'live' ? 'ink' : 'surface'} />
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function StandingsSection() {
  const table = computeStandings(games, teams);
  return (
    <section id="standings" className="wrap scroll-mt-40 pt-[var(--section-gap)]">
      <SectionTitle eyebrow="Regular season · 26 Sep – 28 Nov" title="Standings" note="The top four reach the semi-finals. Ordered by classification points: 2 for a win, 1 for a loss." />
      <Reveal className="card-pad rounded-card bg-mist">
        <StandingsTable rows={table} />
        <p className="mt-6 text-[13px] text-ink/55">Ties are broken by win percentage, then points difference. 2026 season data on this preview is illustrative.</p>
      </Reveal>
    </section>
  );
}

function BracketCard({ label, when, rows, note }) {
  return (
    <StaggerItem className="rounded-md bg-mist p-5">
      <div className="flex items-center justify-between text-[12px] uppercase tracking-[0.12em]">
        <span>{label}</span>
        <span className="text-ink/55 normal-case tracking-normal text-[13px]">{when}</span>
      </div>
      <div className="mt-4 space-y-2.5">
        {rows.map((r, i) => (
          <div key={i} className={cx('flex items-center justify-between gap-3', r.dim && 'text-ink/45')}>
            <span className="flex items-center gap-3 text-[16px]">
              {r.team ? <Crest team={r.team} size={30} ring={false} className="!bg-paper" /> : <span className="grid size-[30px] place-items-center rounded-full border-[1.5px] border-dashed border-ink/25 text-[11px] text-ink/45">?</span>}
              {r.label}
            </span>
            {r.right && <span className="text-[13px] text-ink/55">{r.right}</span>}
          </div>
        ))}
      </div>
      {note && <p className="mt-4 text-[13px] text-ink/55">{note}</p>}
    </StaggerItem>
  );
}

function PlayoffsSection() {
  const t = computeStandings(games, teams);
  const seed = (n) => t[n - 1].team;
  const { semis, finals: fin } = playoffs2026;
  const day = (d) => fmtWeekday(d);
  return (
    <section id="playoffs" className="wrap scroll-mt-40 pt-[var(--section-gap)]">
      <SectionTitle eyebrow={`Playoffs · ${day(semis.date)} & ${day(fin.date)}`} title="The road to the final" note="Projected from today's table. Semi-final winners meet in the final; the losers play for third place." />
      <Stagger className="grid gap-4 md:grid-cols-2">
        <BracketCard label="Semi-final 1" when={`${day(semis.date)} · ${semis.times[0]}`} rows={[{ team: seed(1), label: seed(1).short, right: '1st' }, { team: seed(4), label: seed(4).short, right: '4th' }]} />
        <BracketCard label="Final" when={`${day(fin.date)} · ${fin.times[1]}`} rows={[{ label: 'Winner, semi-final 1', dim: true }, { label: 'Winner, semi-final 2', dim: true }]} note={fin.venue} />
        <BracketCard label="Semi-final 2" when={`${day(semis.date)} · ${semis.times[1]}`} rows={[{ team: seed(2), label: seed(2).short, right: '2nd' }, { team: seed(3), label: seed(3).short, right: '3rd' }]} />
        <BracketCard label="Third place" when={`${day(fin.date)} · ${fin.times[0]}`} rows={[{ label: 'Loser, semi-final 1', dim: true }, { label: 'Loser, semi-final 2', dim: true }]} note={fin.venue} />
      </Stagger>
    </section>
  );
}

function LeadersSection() {
  const stats = useMemo(() => aggregatePlayers(games), []);
  const cats = [
    { key: 'ppg', label: 'Points', unit: 'PPG' },
    { key: 'rpg', label: 'Rebounds', unit: 'RPG' },
    { key: 'apg', label: 'Assists', unit: 'APG' },
  ];
  return (
    <section id="leaders" className="wrap scroll-mt-40 pt-[var(--section-gap)]">
      <SectionTitle eyebrow="Per game · minimum 3 games" title="Leaders" note="Built from every box score of the season." />
      <Stagger className="grid gap-4 md:grid-cols-3">
        {cats.map((c) => {
          const top = leaders(stats, c.key, { n: 5 });
          return (
            <StaggerItem key={c.key} className="rounded-card bg-mist p-6">
              <p className="eyebrow text-ink/55">{c.label}</p>
              <ol className="mt-4">
                {top.map((s, i) => {
                  const p = playerById[s.pid];
                  return (
                    <li key={s.pid} className={cx('flex items-center justify-between gap-3 border-t border-ink/10 py-3', i === 0 && 'border-t-0 pt-0')}>
                      <Link to={`/players/${p.slug}`} className="flex min-w-0 items-center gap-3 hover:underline hover:underline-offset-4">
                        <span className="w-4 text-[13px] text-ink/45 tnum">{i + 1}</span>
                        <Crest team={p.team} size={28} ring={false} className="!bg-paper" />
                        <span className="truncate text-[15px]">{p.name}</span>
                      </Link>
                      <span className={cx('shrink-0 tnum', i === 0 ? 'display text-[32px] leading-none text-accent' : 'text-[15px]')}>{fmtAvg(s[c.key])}</span>
                    </li>
                  );
                })}
              </ol>
              <p className="mt-3 text-[12px] uppercase tracking-[0.1em] text-ink/45">{c.unit}</p>
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
}

function TeamsSection({ ids, records }) {
  return (
    <section id="teams" className="wrap scroll-mt-40 pt-[var(--section-gap)]">
      <SectionTitle eyebrow="The clubs" title="Teams" />
      <Stagger className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {ids.map((id) => {
          const t = teamById[id];
          return (
            <StaggerItem key={id}>
              <Link to={`/teams/${t.slug}`} className="lift group flex h-full flex-col items-center rounded-md bg-mist px-4 py-6 text-center">
                <Crest team={t} size={64} ring={false} className="!bg-paper transition-colors group-hover:!bg-accent group-hover:!text-night" />
                <p className="mt-4 text-[16px] leading-snug">{t.name}</p>
                <p className="mt-1 text-[13px] text-ink/55">{records?.[id] ?? t.sector}</p>
              </Link>
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
}

/* ---------- past seasons (real facts only) ---------- */

function PastGames({ h }) {
  return (
    <section id="games" className="wrap scroll-mt-40 pt-14">
      <SectionTitle eyebrow="Game Centre" title="How it ended" note={`Game-by-game results for ${h.season} aren't on the site yet.`} />
      <Reveal className="grid gap-4 md:grid-cols-2">
        <div className="rounded-md bg-mist p-6">
          <p className="eyebrow text-ink/55">Final · {h.season}</p>
          {[h.final.winner, h.final.loser].map((id, i) => (
            <div key={id} className={cx('mt-3 flex items-center justify-between', i && 'text-ink/50')}>
              <span className="flex items-center gap-3 text-[17px]">
                <Crest team={id} size={32} ring={false} className="!bg-paper" /> {teamById[id].name}
              </span>
              <span className="text-[13px] uppercase tracking-[0.1em]">{i ? 'Runner-up' : 'Champions'}</span>
            </div>
          ))}
        </div>
        {h.note && <div className="rounded-md bg-mist p-6 text-[16px] text-ink/75">{h.note}</div>}
      </Reveal>
    </section>
  );
}

function PastStandings({ h }) {
  return (
    <section id="standings" className="wrap scroll-mt-40 pt-[var(--section-gap)]">
      <SectionTitle eyebrow={`Season ${h.season}`} title="Final placings" note="From the Game On Rwanda company profile." />
      <Stagger className="grid gap-3 md:grid-cols-4">
        {h.podium.map((id, i) => (
          <StaggerItem key={id} className={cx('rounded-md p-5', i === 0 ? 'bg-accent' : 'bg-mist')} data-ink={i === 0 ? '' : undefined}>
            <p className="display text-[48px] leading-none">{i + 1}</p>
            <div className="mt-4 flex items-center gap-3">
              <Crest team={id} size={34} ring={false} className={i === 0 ? '' : '!bg-paper'} />
              <span className="text-[16px]">{teamById[id].name}</span>
            </div>
            <p className={cx('mt-2 text-[13px]', i === 0 ? 'text-ink/70' : 'text-ink/55')}>{placeLabel(i + 1)}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

function PastLeaders({ h }) {
  return (
    <section id="leaders" className="wrap scroll-mt-40 pt-[var(--section-gap)]">
      <SectionTitle eyebrow={`Season ${h.season} · totals`} title="Leaders" />
      <Stagger className="grid gap-4 md:grid-cols-2">
        {[
          ['Points', h.leaders.points, 'PTS'],
          ['Assists', h.leaders.assists, 'AST'],
        ].map(([label, rows, unit]) => (
          <StaggerItem key={label} className="rounded-card bg-mist p-6">
            <p className="eyebrow text-ink/55">{label}</p>
            <ol className="mt-4">
              {rows.map((r, i) => (
                <li key={r.name} className={cx('flex items-center justify-between gap-3 border-t border-ink/10 py-3', i === 0 && 'border-t-0 pt-0')}>
                  <span className="flex items-center gap-3">
                    <Crest team={r.team} size={28} ring={false} className="!bg-paper" />
                    <span className="text-[15px]">{r.name}</span>
                  </span>
                  <span className={cx('tnum', i === 0 ? 'display text-[32px] leading-none text-accent' : 'text-[15px]')}>
                    {r.value} <span className="text-[12px] text-ink/45">{unit}</span>
                  </span>
                </li>
              ))}
            </ol>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

/* ---------- page ---------- */

export default function Season() {
  const [params, setParams] = useSearchParams();
  const lenis = useLenis();
  const requested = Number(params.get('season'));
  const season = SEASONS.includes(requested) ? requested : SEASONS[0];
  const h = pastSeasons.find((x) => x.season === season);

  const onSeason = (s) => {
    setParams({ season: String(s) }, { replace: true });
    scrollToTarget(lenis, 0, { immediate: true });
  };

  const live = season === 2026;
  const sections = live
    ? [
        { id: 'games', label: 'Games' },
        { id: 'standings', label: 'Standings' },
        { id: 'playoffs', label: 'Road to the final' },
        { id: 'leaders', label: 'Leaders' },
        { id: 'teams', label: 'Teams' },
      ]
    : [
        { id: 'games', label: 'Final' },
        { id: 'standings', label: 'Placings' },
        ...(h.leaders ? [{ id: 'leaders', label: 'Leaders' }] : []),
        { id: 'teams', label: 'Teams' },
      ];

  const records = useMemo(() => {
    if (!live) return null;
    return Object.fromEntries(computeStandings(games, teams).map((r) => [r.team.id, `${r.w}–${r.l} · ${r.pts} pts`]));
  }, [live]);

  return (
    <div key={season}>
      <Banner season={season} onSeason={onSeason} sections={sections} />
      <SubNav sections={sections} />
      {live ? (
        <>
          <GamesSection />
          <StandingsSection />
          <PlayoffsSection />
          <LeadersSection />
          <TeamsSection ids={teams.map((t) => t.id)} records={records} />
          <div className="wrap mt-10">
            <SampleNote />
          </div>
        </>
      ) : (
        <>
          <PastGames h={h} />
          <PastStandings h={h} />
          {h.leaders && <PastLeaders h={h} />}
          <TeamsSection ids={h.podium} />
        </>
      )}
    </div>
  );
}

