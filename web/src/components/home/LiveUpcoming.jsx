// Live & upcoming, design A: game cards. Shows this week's games (the match rule in
// lib/spotlight.js); in an off week, one card with the next date instead.
import { Link } from 'react-router';
import { CalendarDays } from 'lucide-react';
import { useSpotlight } from '../../lib/spotlight.js';
import { fmtDay, fmtTime } from '../../lib/format.js';
import { teamById } from '../../data/teams.js';
import { GameRow } from '../league/GameCard.jsx';
import { Crest } from '../league/Matchup.jsx';
import { Stagger, StaggerItem } from '../motion.jsx';
import RowHead from './RowHead.jsx';

export function OffWeek({ spot, className = '' }) {
  const n = spot.next;
  const c = spot.champion;
  return (
    <div className={`grid gap-3 md:grid-cols-[1.4fr_1fr] ${className}`}>
      <Link to="/rcl?season=2026#games" className="spot group flex items-center gap-5 rounded-md bg-mist p-5 transition-colors hover:bg-stone">
        <span className="grid size-14 shrink-0 place-items-center rounded-none bg-paper shadow-chip">
          <CalendarDays className="size-6" strokeWidth={1.6} aria-hidden="true" />
        </span>
        <span className="min-w-0">
          <span className="block text-[13px] text-ink/55">No games this week · next tip-off</span>
          <span className="headline-sm mt-1 block">
            {n.label}, {fmtDay(n.date)}
          </span>
          <span className="mt-1 block text-[14px] text-ink/60">
            {fmtTime(n.date)} · {n.venue}
          </span>
        </span>
      </Link>
      <Link to="/rcl?season=2025" className="spot flex items-center gap-4 rounded-md bg-mist p-5 transition-colors hover:bg-stone">
        <Crest team={c.team} size={48} ring={false} className="!bg-paper" />
        <span>
          <span className="block text-[13px] text-ink/55">Reigning champions</span>
          <span className="mt-1 block text-[17px]">
            {teamById[c.team].name} · {c.season}
          </span>
        </span>
      </Link>
    </div>
  );
}

export default function LiveUpcoming() {
  const spot = useSpotlight();
  const games = [...spot.live, ...spot.soon].slice(0, 3);
  return (
    <section id="live" className="wrap scroll-mt-28 pt-[var(--section-gap)]">
      <RowHead index="01" title="Live & upcoming" note="Times in Kigali (CAT, GMT+2)" link="/rcl?season=2026#games" linkLabel="Games & results" />
      {games.length ? (
        <Stagger className="grid gap-3 md:grid-cols-3">
          {games.map((g) => (
            <StaggerItem key={g.id}>
              <GameRow game={g} tone={g.status === 'live' ? 'ink' : 'surface'} className="spot" />
            </StaggerItem>
          ))}
        </Stagger>
      ) : (
        <OffWeek spot={spot} />
      )}
    </section>
  );
}
