// The glass dropdown under the nav pill: Steep's layout (icon, title and note list,
// a footer link, a feature card on the right) in poulo.site's glass.
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { nextGame } from '../../data/league.js';
import { fmtDay, fmtTime } from '../../lib/format.js';
import { Emblem } from '../brand/Logo.jsx';
import { Monogram, Photo, LiveDot, cx } from '../ui.jsx';

const EASE = [0.2, 0.7, 0.2, 1];

function Feature({ label }) {
  if (label === 'RCL') {
    const g = nextGame();
    if (!g) return null;
    const live = g.status === 'live';
    return (
      <Link to={`/games/${g.id}`} className="group flex h-full flex-col justify-between rounded-none bg-ink p-5 text-paper" data-ink>
        <span className="flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-paper/65">
          {live && <LiveDot />} {live ? `Live · ${g.clock}` : `Next · ${fmtDay(g.date)} · ${fmtTime(g.date)}`}
        </span>
        <span className="mt-5 flex items-center gap-3">
          <Monogram team={g.away} tone="light" size="sm" />
          <span className="display text-[36px] leading-none tnum">{live ? `${g.score.away}–${g.score.home}` : 'v'}</span>
          <Monogram team={g.home} tone="accent" size="sm" />
        </span>
        <span className="mt-5 inline-flex items-center gap-2 text-[14px]">
          Open Game Centre <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </Link>
    );
  }
  if (label === 'Sport Saves Lives') {
    return (
      <Link to="/sport-saves-lives#back-to-school" className="group relative block h-full min-h-[220px] overflow-hidden rounded-none">
        <Photo k="portraitDuo" className="absolute inset-0" mono sizes="260px" />
        <div className="dot-screen absolute inset-0 opacity-60 mix-blend-multiply" style={{ '--dot-size': '7px' }} />
        <div className="absolute inset-x-3 bottom-3 rounded-none bg-paper p-4 text-ink">
          <p className="display text-[32px] leading-none">141</p>
          <p className="mt-1 text-[13px] leading-snug text-ink/70">kids back in school with Save the Children Rwanda</p>
        </div>
      </Link>
    );
  }
  if (label === 'About') {
    return (
      <Link to="/about" className="group flex h-full flex-col items-center justify-center gap-4 rounded-none bg-mist p-5 text-center text-ink">
        <Emblem withText className="size-[112px] transition-transform duration-700 group-hover:rotate-[24deg]" />
        <span className="headline-sm">
          <em>Loyal To The Soil</em>
        </span>
      </Link>
    );
  }
  return null;
}

export default function NavPanel({ item, dark }) {
  return (
    // The wrapper's top padding bridges the gap under the pill so the pointer can cross it.
    <div className="absolute left-1/2 top-full z-10 w-[min(760px,calc(100vw-48px))] -translate-x-1/2 pt-3">
      <motion.div
        className={cx(dark ? 'glass-dark' : 'glass glass-strong', 'grid grid-cols-[1fr_236px] gap-3 rounded-card p-3', dark ? 'text-chalk' : 'text-ink')}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8, transition: { duration: 0.14 } }}
        transition={{ duration: 0.26, ease: EASE }}
      >
        <div className="flex flex-col p-1.5">
          <p className="eyebrow px-2.5 pb-2 pt-1.5 opacity-55">{item.eyebrow}</p>
          <ul className="grid grid-cols-2 gap-0.5">
            {item.menu.map((m) => {
              const Icon = m.icon;
              return (
                <li key={m.label}>
                  <Link
                    to={m.to}
                    className={cx('group flex items-center gap-3 rounded-none px-2.5 py-2 transition-colors duration-200', dark ? 'hover:bg-chalk/10' : 'hover:bg-ink/5')}
                  >
                    <span
                      className={cx(
                        'grid size-9 shrink-0 place-items-center rounded-none transition-colors duration-200',
                        dark ? 'bg-chalk/10' : 'bg-paper shadow-chip group-hover:bg-accent-tint group-hover:text-accent-deep dark:bg-chalk/8'
                      )}
                    >
                      {Icon && <Icon className="size-4" strokeWidth={1.8} aria-hidden="true" />}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[15px] leading-tight">{m.label}</span>
                      {m.note && <span className="block truncate text-[13px] leading-snug opacity-55">{m.note}</span>}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          {item.all && (
            <div className={cx('mt-auto flex items-center justify-between border-t px-2.5 pt-3', dark ? 'border-chalk/10' : 'border-ink/10')}>
              <span className="text-[13px] opacity-55">{item.footnote}</span>
              <Link to={item.all.to} className="group inline-flex items-center gap-1.5 text-[14px] underline-offset-4 hover:underline">
                {item.all.label} <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
        <Feature label={item.label} />
      </motion.div>
    </div>
  );
}
