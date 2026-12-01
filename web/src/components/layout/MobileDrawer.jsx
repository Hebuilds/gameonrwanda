// The phone and tablet menu: a floating glass sheet with the same groups and icons
// as the desktop pill. The current section's group starts open.
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown, X } from 'lucide-react';
import { mainNav } from '../../data/nav.js';
import { socials, site } from '../../data/site.js';
import { Emblem, Wordmark } from '../brand/Logo.jsx';
import { cx } from '../ui.jsx';
import { useLenis } from '../SmoothScroll.jsx';
import ThemeToggle from './ThemeToggle.jsx';

const EASE = [0.2, 0.7, 0.2, 1];

export default function MobileDrawer({ open, onClose, current }) {
  const [expanded, setExpanded] = useState(null);
  const lenis = useLenis();

  useEffect(() => {
    if (open) setExpanded(current?.menu ? current.label : null);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (open) {
      lenis?.stop();
      document.documentElement.style.overflow = 'hidden';
    } else {
      lenis?.start();
      document.documentElement.style.overflow = '';
    }
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, lenis, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="pointer-events-auto fixed inset-0 z-50 nav:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <motion.button
            aria-label="Close menu"
            tabIndex={-1}
            className="absolute inset-0 bg-night/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="glass glass-strong glass-sheet absolute inset-y-2 right-2 flex w-[calc(100%-16px)] max-w-[420px] flex-col overflow-hidden rounded-card text-ink"
            initial={{ x: '108%' }}
            animate={{ x: 0 }}
            exit={{ x: '108%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            data-lenis-prevent
          >
            <div className="flex items-center justify-between gap-3 px-4 pt-4">
              <Link to="/" aria-label="Game On Rwanda home" className="flex items-center gap-2.5">
                <Emblem className="size-10" />
                <Wordmark title="" className="h-[30px]" />
              </Link>
              <button onClick={onClose} className="grid size-11 place-items-center rounded-pill bg-ink/5 transition-colors hover:bg-ink/10" aria-label="Close menu">
                <X className="size-5" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-2.5 py-4" aria-label="Mobile">
              <ul className="space-y-0.5">
                {mainNav.map((item) => {
                  const Icon = item.icon;
                  const isOpen = expanded === item.label;
                  const isCurrent = current === item;
                  const row = 'flex w-full items-center gap-3 rounded-none px-2.5 py-2 text-left transition-colors duration-200';
                  const tile = (
                    <span className={cx('grid size-10 shrink-0 place-items-center rounded-none', isCurrent ? 'bg-ink text-paper' : 'bg-paper shadow-chip dark:bg-chalk/8')}>
                      <Icon className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                  );
                  return (
                    <li key={item.label}>
                      {item.menu ? (
                        <>
                          <button
                            className={cx(row, isOpen ? 'bg-ink/5' : 'hover:bg-ink/5')}
                            onClick={() => setExpanded(isOpen ? null : item.label)}
                            aria-expanded={isOpen}
                          >
                            {tile}
                            <span className="flex-1 text-[19px]">{item.label}</span>
                            <ChevronDown className={cx('size-4 opacity-55 transition-transform duration-300', isOpen && 'rotate-180')} aria-hidden="true" />
                          </button>
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.ul
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: EASE }}
                                className="overflow-hidden"
                              >
                                {item.menu.map((m) => {
                                  const SubIcon = m.icon;
                                  return (
                                    <li key={m.label}>
                                      <Link to={m.to} className="flex items-center gap-3 rounded-none py-2 pl-[22px] pr-2.5 transition-colors hover:bg-ink/5">
                                        {SubIcon && <SubIcon className="size-4 shrink-0 opacity-60" strokeWidth={1.8} aria-hidden="true" />}
                                        <span className="flex-1 text-[15.5px]">{m.label}</span>
                                        {m.note && <span className="hidden text-[12.5px] text-ink/50 xs:block">{m.note}</span>}
                                      </Link>
                                    </li>
                                  );
                                })}
                                <li className="h-2" />
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </>
                      ) : (
                        <Link to={item.to} aria-current={isCurrent ? 'page' : undefined} className={cx(row, 'hover:bg-ink/5')}>
                          {tile}
                          <span className="flex-1 text-[19px]">{item.label}</span>
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="border-t border-ink/10 px-3 pb-4 pt-3">
              <ThemeToggle glass="bg-ink/5 hover:bg-ink/10 transition-colors" withLabel className="mb-3 w-full justify-start" />
              <Link to="/contact#enter" className="group flex h-14 w-full items-center gap-3 rounded-pill bg-ink pl-1.5 pr-5 text-paper shadow-lift">
                <Emblem tone="accent" className="size-11 transition-transform duration-700 group-hover:rotate-[360deg]" />
                <span className="flex-1 text-[16px]">Enter a team</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-1.5 text-[13px] text-ink/60">
                <span>{site.domain}</span>
                <span className="flex gap-3">
                  {socials.map((s) => (
                    <a key={s.label} href={s.href} className="hover:text-ink">
                      {s.label}
                    </a>
                  ))}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
