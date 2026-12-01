import { Link } from 'react-router';
import { events } from '../data/events.js';
import { Photo, cx } from './ui.jsx';
import { Stagger, StaggerItem } from './motion.jsx';

const STATUS_DOT = {
  'In progress': 'bg-live live-dot',
  Complete: 'bg-paper/70',
  Community: 'bg-accent',
  Inclusion: 'bg-accent',
};

/** Okapi-style event tiles: status pill, place, title, line, and a coloured bottom bar. */
export default function EventsGrid({ limit, className }) {
  const list = limit ? events.slice(0, limit) : events;
  return (
    <Stagger className={cx('grid gap-4 sm:grid-cols-2 lg:grid-cols-3', className)}>
      {list.map((e) => (
        <StaggerItem key={e.key}>
          <Link to={e.to} data-ink className="spot group relative block aspect-[16/10] overflow-hidden rounded-md bg-ink text-paper">
            <Photo k={e.image} mono className="absolute inset-0 opacity-55" imgClassName="transition-transform duration-700 group-hover:scale-[1.04]" sizes="(min-width: 1024px) 400px, 100vw" />
            <div className="dot-screen tile-dots absolute inset-0 opacity-25 mix-blend-multiply" style={{ '--dot-size': '7px' }} />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,10,10,0.9)_15%,rgba(11,10,10,0.25)_60%,rgba(11,10,10,0.35))]" />
            <div className="absolute inset-x-5 top-5 flex items-center justify-between text-[11px] uppercase tracking-[0.12em]">
              <span className="inline-flex items-center gap-2 rounded-pill bg-ink/80 px-3 py-1.5">
                <span className={cx('size-1.5 rounded-full', STATUS_DOT[e.status])} />
                {e.status}
              </span>
              <span className="text-paper/70">{e.place}</span>
            </div>
            <div className="absolute inset-x-5 bottom-6">
              <p className="display text-[clamp(30px,3vw,40px)] leading-none">{e.title}</p>
              <p className="mt-2 text-[14px] text-paper/75">{e.line}</p>
            </div>
            <span className={cx('absolute inset-x-0 bottom-0 h-1', e.status === 'In progress' ? 'bg-accent' : e.status === 'Complete' ? 'bg-paper/40' : 'bg-accent-tint')} />
          </Link>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
