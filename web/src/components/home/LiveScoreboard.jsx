// Live & upcoming, design B: one scoreboard band. The live game (or the next one) is
// enlarged with the score by quarter; the rest of the week runs down the side.
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { useSpotlight } from '../../lib/spotlight.js';
import { fmtDay, fmtTime } from '../../lib/format.js';
import { teamById } from '../../data/teams.js';
import { Crest } from '../league/Matchup.jsx';
import { Reveal } from '../motion.jsx';
import { LiveDot, cx } from '../ui.jsx';
import RowHead from './RowHead.jsx';
import { OffWeek } from './LiveUpcoming.jsx';

function Featured({ g }) {
  const live = g.status === 'live';
  const sides = ['away', 'home'];
  return (
    <Link to={`/games/${g.id}`} className="group block p-6 md:p-8">
      <p className="flex flex-wrap items-center gap-3 text-[12px] uppercase tracking-[0.14em] text-paper/65">
        {live ? (
          <span className="inline-flex items-center gap-2 rounded-pill bg-paper px-2.5 py-1 text-ink">
            <LiveDot /> Live · {g.clock}
          </span>
        ) : (
          <span className="rounded-pill border border-paper/30 px-2.5 py-1">
            {fmtDay(g.date)} · {fmtTime(g.date)}
          </span>
        )}
        <span>Round {g.round} · {g.venue}</span>
      </p>
      <div className="mt-7 space-y-4">
        {sides.map((s) => {
          const t = teamById[g[s]];
          const lead = g.score && g.score[s] >= g.score[s === 'away' ? 'home' : 'away'];
          return (
            <div key={s} className="flex items-center gap-4">
              <Crest team={t} size={52} ring={false} />
              <span className="min-w-0 flex-1 truncate text-[clamp(18px,2vw,24px)]">{t.name}</span>
              <span className={cx('display text-[clamp(48px,6vw,76px)] leading-none tnum', g.score ? (lead ? 'text-paper' : 'text-paper/45') : 'text-paper/25')}>
                {g.score ? g.score[s] : '–'}
              </span>
            </div>
          );
        })}
      </div>
      {g.quarters && (
        <table className="mt-7 w-full max-w-md text-[13px] tnum">
          <thead>
            <tr className="text-paper/50">
              <th className="py-1 text-left font-normal">Team</th>
              {g.quarters.home.map((_, i) => (
                <th key={i} className="py-1 text-right font-normal">
                  Q{i + 1}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sides.map((s) => (
              <tr key={s} className="border-t border-paper/12">
                <td className="py-1.5">{teamById[g[s]].abbr}</td>
                {g.quarters[s].map((v, i) => (
                  <td key={i} className="py-1.5 text-right">
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <span className="mt-7 inline-flex items-center gap-2 rounded-pill bg-paper px-4 py-2 text-[14px] text-ink transition-colors group-hover:bg-accent group-hover:text-night">
        {live ? 'Follow in the Game Centre' : 'Game preview'} <ArrowRight className="size-4" aria-hidden="true" />
      </span>
    </Link>
  );
}

export default function LiveScoreboard() {
  const spot = useSpotlight();
  const [first, ...rest] = [...spot.live, ...spot.soon];
  return (
    <section id="live" className="wrap scroll-mt-28 pt-[var(--section-gap)]">
      <RowHead index="01" title="Live & upcoming" note="Times in Kigali (CAT, GMT+2)" link="/rcl?season=2026#games" linkLabel="Games & results" />
      {first ? (
        <Reveal>
          <div data-tone="dark" className="grid grid-cols-1 overflow-hidden rounded-card bg-ink text-paper lg:grid-cols-[1.35fr_1fr]">
            <Featured g={first} />
            <div className="border-t border-paper/12 p-4 md:p-6 lg:border-l lg:border-t-0">
              <p className="eyebrow px-2 pb-3 pt-2 text-paper/55">{rest.length ? 'Also this week' : 'Next on the calendar'}</p>
              <ul className="no-scrollbar -mx-1 flex snap-x snap-mandatory gap-2 overflow-x-auto px-1 lg:mx-0 lg:block lg:space-y-2 lg:overflow-visible lg:px-0">
                {(rest.length ? rest : []).map((g) => (
                  <li key={g.id} className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-auto">
                    <Link to={`/games/${g.id}`} className="spot flex items-center gap-4 rounded-none bg-paper/6 p-4 transition-colors hover:bg-paper/12">
                      <span className="w-16 shrink-0 text-[13px] leading-tight text-paper/60">
                        {fmtDay(g.date).split(' ')[0]}
                        <br />
                        <span className="text-paper tnum">{fmtTime(g.date)}</span>
                      </span>
                      <span className="flex flex-1 items-center gap-2">
                        <Crest team={g.away} size={30} ring={false} />
                        <span className="display text-[20px]">{teamById[g.away].abbr}</span>
                        <span className="text-paper/40">v</span>
                        <span className="display text-[20px]">{teamById[g.home].abbr}</span>
                        <Crest team={g.home} size={30} ring={false} />
                      </span>
                      <ArrowRight className="size-4 shrink-0 text-paper/50" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
                {!rest.length && (
                  <li>
                    <Link to="/rcl?season=2026#playoffs" className="flex items-center justify-between gap-4 rounded-none bg-paper/6 p-4 hover:bg-paper/12">
                      <span>
                        <span className="block text-[13px] text-paper/60">{spot.next.label}</span>
                        <span className="text-[16px]">
                          {fmtDay(spot.next.date)} · {spot.next.venue}
                        </span>
                      </span>
                      <ArrowRight className="size-4 text-paper/50" aria-hidden="true" />
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </Reveal>
      ) : (
        <OffWeek spot={spot} />
      )}
    </section>
  );
}
