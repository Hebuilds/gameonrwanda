// Events, design B: the season timeline. A hairline from 2024 to 2027 with a card per
// moment; filled dots for what has happened, an ochre ring for now, open dots for what
// is coming. Native scroll-snap does the moving (no script), with arrows on desktop.
import { Link } from 'react-router';
import { timeline } from '../../data/events.js';
import { finals, liveGames } from '../../data/league.js';
import Rail from '../Rail.jsx';
import { Photo, cx } from '../ui.jsx';

// "Today" for the frozen sample season: the latest game played (see lib/spotlight.js).
const TODAY = (liveGames[0]?.date ?? finals[finals.length - 1]?.date ?? new Date().toISOString()).slice(0, 10);

export default function EventsTimeline() {
  return (
    <Rail id="events" index="02" title="Events" subtitle="From the first season to the next" link="/events" linkLabel="All events" className="cv-auto">
      {timeline.map((e, i) => {
        const past = e.date <= TODAY && !e.now;
        const last = i === timeline.length - 1;
        return (
          <Link key={e.key} to={e.to} className="group relative block w-[260px] shrink-0 snap-start pt-9 md:w-[300px]">
            {/* the line runs on to the next card, across the gap */}
            {!last && <span aria-hidden="true" className={cx('absolute left-3 right-[-16px] top-[13px] h-px', past || e.now ? 'bg-accent' : 'bg-ink/15')} />}
            <span
              aria-hidden="true"
              className={cx(
                'absolute left-0 top-1.5 grid size-[15px] place-items-center rounded-full',
                past && 'bg-accent',
                e.now && 'bg-paper ring-[3px] ring-accent',
                !past && !e.now && 'border-[1.5px] border-ink/30 bg-paper'
              )}
            />
            {e.now && <span className="absolute left-6 top-0 rounded-pill bg-accent px-2 py-0.5 text-[11px] uppercase tracking-[0.1em] text-night">Now</span>}
            <p className="text-[13px] text-ink/55">{e.when}</p>
            <div className="spot relative mt-2 aspect-[16/10] overflow-hidden rounded-md">
              <Photo k={e.image} mono={!e.now} className="absolute inset-0" imgClassName="transition-transform duration-700 group-hover:scale-[1.04]" sizes="300px" />
            </div>
            <p className="headline-sm mt-3 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{e.title}</p>
            <p className="mt-1 text-[14px] leading-snug text-ink/60">{e.line}</p>
          </Link>
        );
      })}
    </Rail>
  );
}
