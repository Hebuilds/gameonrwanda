// Horizontal rail: the shared section header (RowHead), arrow buttons, optional chips,
// then a sideways scroller that starts on the page margin.
import { useRef } from 'react';
import { Arrow, cx } from './ui.jsx';
import RowHead from './home/RowHead.jsx';

export function Chips({ items, value, onChange, className }) {
  return (
    <div className={cx('flex flex-wrap gap-1.5', className)} role="tablist">
      {items.map((it) => {
        const active = it.value === value;
        return (
          <button
            key={it.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(it.value)}
            className={cx(
              'h-9 rounded-pill border-[1.5px] px-4 text-[14px] transition-colors duration-200',
              active ? 'border-ink bg-ink text-paper' : 'border-ink/20 hover:border-ink/60'
            )}
          >
            {it.label}
          </button>
        );
      })}
    </div>
  );
}

const NUDGE = 'grid size-10 place-items-center border-[1.5px] border-ink/20 transition-colors hover:border-ink hover:bg-ink hover:text-paper';

export default function Rail({ index, title, subtitle, link, linkLabel = 'See all', chips, children, className, id }) {
  const scroller = useRef(null);
  const nudge = (dir) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(300, el.clientWidth * 0.8), behavior: 'smooth' });
  };

  return (
    <section id={id} className={cx('scroll-mt-28 pt-[var(--section-gap)]', className)}>
      <div className="wrap">
        <RowHead index={index} title={title} note={subtitle} link={link} linkLabel={linkLabel}>
          <div className="hidden gap-1.5 md:flex">
            <button onClick={() => nudge(-1)} aria-label={`Scroll ${title} left`} className={NUDGE}>
              <Arrow dir="left" />
            </button>
            <button onClick={() => nudge(1)} aria-label={`Scroll ${title} right`} className={NUDGE}>
              <Arrow />
            </button>
          </div>
        </RowHead>
        {chips && <div className="mb-6">{chips}</div>}
      </div>
      <div ref={scroller} className="no-scrollbar rail-pad flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2">
        {children}
      </div>
    </section>
  );
}
