import { Fragment } from 'react';
import { Link } from 'react-router';
import { PLAYOFF_SPOTS } from '../../lib/standings.js';
import { Crest } from './Matchup.jsx';
import { cx } from '../ui.jsx';

function Last5({ results }) {
  return (
    <span className="flex gap-1" aria-label={`Last five: ${results.join(' ')}`}>
      {results.map((r, i) => (
        <span key={i} className={cx('size-2.5 rounded-full', r === 'W' ? 'bg-accent' : 'border-[1.5px] border-ink/35')} />
      ))}
    </span>
  );
}

/** FIBA-style table: # Team P W L +/- Pts. Qualifying rows carry an ochre stripe (Okapi style). */
export default function StandingsTable({ rows, showLast5 = true, compact = false }) {
  const diff = (d) => (d > 0 ? `+${d}` : `${d}`);
  return (
    <table className="w-full text-left text-[15px]">
      <thead>
        <tr className="text-[12px] uppercase tracking-[0.1em] text-ink/50">
          <th className="w-9 pb-3 pl-3 font-[500]">#</th>
          <th className="pb-3 font-[500]">Team</th>
          <th className="w-9 pb-3 text-right font-[500]">P</th>
          <th className="w-9 pb-3 text-right font-[500]">W</th>
          <th className="w-9 pb-3 text-right font-[500]">L</th>
          <th className="w-14 pb-3 text-right font-[500]">+/-</th>
          <th className="w-12 pb-3 text-right font-[500]">Pts</th>
          {showLast5 && <th className="hidden pb-3 pl-6 font-[500] md:table-cell">Last 5</th>}
        </tr>
      </thead>
      <tbody className="tnum">
        {rows.map((r) => {
          const q = r.rank <= PLAYOFF_SPOTS;
          return (
            <Fragment key={r.team.id}>
              <tr className="border-t border-ink/10">
                <td className={cx('py-3 pl-3 text-ink/60', q && 'shadow-[inset_3px_0_0_var(--color-accent)]')}>{r.rank}</td>
                <td className={cx(compact ? 'py-2.5' : 'py-3')}>
                  <Link to={`/teams/${r.team.slug}`} className="flex items-center gap-3 hover:underline hover:underline-offset-4">
                    <Crest team={r.team} size={28} ring={false} className="!bg-paper" />
                    <span className="hidden sm:inline">{r.team.name}</span>
                    <span className="sm:hidden">{r.team.abbr}</span>
                  </Link>
                </td>
                <td className="py-3 text-right text-ink/70">{r.gp}</td>
                <td className="py-3 text-right">{r.w}</td>
                <td className="py-3 text-right">{r.l}</td>
                <td className="py-3 text-right text-ink/70">{diff(r.diff)}</td>
                <td className="py-3 text-right">{r.pts}</td>
                {showLast5 && (
                  <td className="hidden py-3 pl-6 md:table-cell">
                    <Last5 results={r.last5} />
                  </td>
                )}
              </tr>
              {r.rank === PLAYOFF_SPOTS && rows.length > PLAYOFF_SPOTS && (
                <tr aria-hidden="true">
                  <td colSpan={showLast5 ? 8 : 7} className="py-1">
                    <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.12em] text-ink/65">
                      <span className="h-0 flex-1 border-t-[1.5px] border-dotted border-accent" />
                      Semi-final line
                      <span className="h-0 flex-1 border-t-[1.5px] border-dotted border-accent" />
                    </div>
                  </td>
                </tr>
              )}
            </Fragment>
          );
        })}
      </tbody>
    </table>
  );
}
