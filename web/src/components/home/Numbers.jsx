import { numbers } from '../../data/site.js';
import { SectionHead, cx } from '../ui.jsx';
import { CountUp, Stagger, StaggerItem } from '../motion.jsx';

// Bento of stat cards: one big ochre card plus four smaller ones in mixed surfaces.
const LAYOUT = [
  { cls: 'md:col-span-2 md:row-span-2 bg-accent text-night', big: true },
  { cls: 'md:col-span-2 bg-ink text-paper' },
  { cls: 'md:col-span-2 bg-mist text-ink' },
  { cls: 'md:col-span-2 bg-accent text-night' },
  { cls: 'md:col-span-2 bg-stone text-ink' },
];

export default function Numbers() {
  return (
    <section className="wrap section">
      <SectionHead eyebrow="Game On Rwanda" title="By the numbers">
        Two seasons of corporate basketball, and the work around it off the court.
      </SectionHead>
      <Stagger className="grid gap-4 md:grid-cols-6 md:grid-rows-2">
        {numbers.map((n, i) => {
          const L = LAYOUT[i];
          const dark = L.cls.includes('bg-ink');
          return (
            <StaggerItem key={n.label} className={cx('card-pad flex min-h-[220px] flex-col justify-between rounded-card', L.cls)}>
              <p className={cx('text-[15px]', dark ? 'text-paper/70' : 'text-ink/70')}>{n.label}</p>
              <div>
                <CountUp
                  value={n.value}
                  suffix={n.suffix}
                  className={cx('display block leading-[0.9]', L.big ? 'text-[clamp(120px,16vw,220px)]' : 'text-[clamp(72px,7vw,96px)]')}
                />
                <p className={cx('mt-3 max-w-[30ch] text-[14px]', dark ? 'text-paper/60' : 'text-ink/60')}>{n.note}</p>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
}
