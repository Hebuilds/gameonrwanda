import { Link } from 'react-router';
import { teamById } from '../../data/teams.js';
import { fmtDay, fmtShortDate, fmtTime } from '../../lib/format.js';
import MatchupArt from './Matchup.jsx';
import { Crest } from './Matchup.jsx';
import { LiveDot, cx } from '../ui.jsx';

/** Rail card: matchup art thumbnail with status badge, then title and meta (Okapi "full game" card). */
export function MatchupCard({ game, className }) {
  const away = teamById[game.away];
  const home = teamById[game.home];
  const live = game.status === 'live';
  const final = game.status === 'final';
  return (
    <Link to={`/games/${game.id}`} className={cx('group block w-[280px] shrink-0 snap-start md:w-[320px]', className)}>
      <MatchupArt away={game.away} home={game.home} className="aspect-[16/9] rounded-md">
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-pill bg-ink/85 px-2.5 py-1 text-[11px] uppercase tracking-[0.1em] text-paper">
          {live && <LiveDot />}
          {live ? 'Live' : final ? 'Final' : 'Upcoming'}
        </span>
        {game.score && (
          <span className="absolute bottom-3 right-3 rounded-pill bg-paper px-2.5 py-1 text-[13px] text-ink tnum">
            {game.score.away}–{game.score.home}
          </span>
        )}
      </MatchupArt>
      <p className="mt-3 text-[16px] leading-snug group-hover:underline group-hover:underline-offset-4">
        {away.short} vs {home.short}
      </p>
      <p className="mt-1 text-[13px] text-ink/55">
        RCL {game.season} · Round {game.round} · {final ? fmtShortDate(game.date) : `${fmtDay(game.date)} ${fmtTime(game.date)}`}
      </p>
    </Link>
  );
}

/** Row used on the season page and in Live & upcoming: status column, two team lines, action. */
export function GameRow({ game, tone = 'surface', className }) {
  const live = game.status === 'live';
  const final = game.status === 'final';
  const dark = tone === 'ink';
  const winner = final ? (game.score.home > game.score.away ? 'home' : 'away') : null;
  return (
    <Link
      to={`/games/${game.id}`}
      className={cx(
        'group grid grid-cols-[76px_1fr_auto] items-center gap-4 rounded-md p-4 transition-colors',
        dark ? 'bg-ink text-paper hover:bg-ink/90' : 'bg-mist hover:bg-stone',
        className
      )}
    >
      <div className="text-[13px] leading-tight">
        <p className={cx('flex items-center gap-1.5', live && 'text-current')}>
          {live && <LiveDot />}
          <span>{live ? 'Live' : final ? 'Final' : fmtTime(game.date)}</span>
        </p>
        <p className={cx('mt-1 text-[12px]', dark ? 'text-paper/55' : 'text-ink/50')}>{live ? game.clock.replace(' · ', ' ') : `Round ${game.round}`}</p>
      </div>
      <div className="min-w-0 space-y-2">
        {['away', 'home'].map((s) => {
          const t = teamById[game[s]];
          const dim = final && winner !== s;
          return (
            <div key={s} className={cx('flex items-center justify-between gap-3', dim && (dark ? 'text-paper/50' : 'text-ink/45'))}>
              <span className="flex min-w-0 items-center gap-2.5">
                <Crest team={t} size={26} ring={false} className={dark ? '' : '!bg-paper'} />
                <span className="truncate text-[15px]">{t.short}</span>
              </span>
              <span className="text-[17px] tnum">{game.score?.[s] ?? ''}</span>
            </div>
          );
        })}
      </div>
      <span
        className={cx(
          'rounded-pill border-[1.5px] px-3 py-1.5 text-[13px] transition-colors',
          dark ? 'border-paper/40 group-hover:bg-paper group-hover:text-ink' : 'border-ink/25 group-hover:border-ink'
        )}
      >
        {final ? 'Box score' : live ? 'Follow' : 'Preview'}
      </span>
    </Link>
  );
}
