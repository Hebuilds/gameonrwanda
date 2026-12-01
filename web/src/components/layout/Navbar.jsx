/*
  The floating glass nav (poulo.site's pattern):
  - A pill of icon buttons. Hover or keyboard focus opens it up and every label
    slides out; the current section keeps a white pill that slides between items.
  - Items with a menu open a glass panel (MegaMenu.jsx) under the pill.
  - Brand pill on the left, Live and Enter a team on the right.
  - Over sections marked data-tone="dark" every piece switches to dark glass.
  The header sits after the scores strip and sticks 12px from the top once the strip
  has scrolled away. It is pointer-transparent, so only the pills catch clicks.
*/
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { mainNav, liveLink, navItemFor } from '../../data/nav.js';
import { fx } from '../../data/effects.js';
import { useTheme } from '../../lib/theme.js';
import { isTouch, isLite } from '../../lib/device.js';
import { Emblem, Wordmark } from '../brand/Logo.jsx';
import { LiveDot, cx } from '../ui.jsx';
import NavPanel from './MegaMenu.jsx';
import MobileDrawer from './MobileDrawer.jsx';
import ThemeToggle from './ThemeToggle.jsx';

const EASE = [0.2, 0.7, 0.2, 1];

/** True on touch-first screens, where there is no hover to open the labels. */
function useNoHover() {
  const [noHover, setNoHover] = useState(() => typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches);
  useEffect(() => {
    const m = window.matchMedia('(hover: none)');
    const on = () => setNoHover(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return noHover;
}

/**
 * True when the full icon pill fits (the `nav` breakpoint, 74rem). Below that the pill is
 * not rendered at all, so phones don't pay for its animated labels and sliding pill.
 */
const WIDE = '(min-width: 74rem)';
function useWide() {
  const [wide, setWide] = useState(() => typeof window !== 'undefined' && window.matchMedia(WIDE).matches);
  useEffect(() => {
    const m = window.matchMedia(WIDE);
    const on = () => setWide(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return wide;
}

/** True once the page has scrolled at all (shows the top edge blur). */
function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    // A 5px marker at the very top of the page: once it leaves the screen, the page has
    // scrolled. An observer, not a scroll listener, because reading scrollY on every
    // scroll event makes the browser redo layout each time (it showed up on phones).
    const marker = document.createElement('div');
    marker.setAttribute('aria-hidden', 'true');
    marker.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:5px;pointer-events:none;visibility:hidden';
    document.body.prepend(marker);
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting));
    io.observe(marker);
    return () => {
      io.disconnect();
      marker.remove();
    };
  }, []);
  return scrolled;
}

/**
 * Whether a dark band (data-tone="dark") sits under the middle of the nav.
 * One IntersectionObserver whose root is a 2px box at the nav's centre, so nothing runs
 * while scrolling. Off in dark mode, where the whole page is dark anyway.
 */
function useDarkBandUnderNav(enabled) {
  const [dark, setDark] = useState(false);
  const { pathname, search } = useLocation();
  useEffect(() => {
    if (!enabled) {
      setDark(false);
      return undefined;
    }
    let io = null;
    let timer = 0;
    const hits = new Set();
    const build = () => {
      io?.disconnect();
      hits.clear();
      const css = getComputedStyle(document.documentElement);
      const y = Math.round((parseFloat(css.getPropertyValue('--nav-top')) || 12) + (parseFloat(css.getPropertyValue('--nav-h')) || 56) / 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      const side = Math.max(0, Math.floor(w / 2) - 1);
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) (e.isIntersecting ? hits.add(e.target) : hits.delete(e.target));
          setDark(hits.size > 0);
        },
        { rootMargin: `-${y}px -${side}px -${Math.max(0, h - y - 2)}px -${side}px` }
      );
      document.querySelectorAll('main [data-tone="dark"], footer[data-tone="dark"]').forEach((el) => io.observe(el));
      setDark(false);
    };
    const rebuild = () => {
      clearTimeout(timer);
      timer = setTimeout(build, 150);
    };
    build();
    // Sections swap (design options, filters, lazy content): look again, debounced.
    const main = document.getElementById('main');
    const mo = main ? new MutationObserver(rebuild) : null;
    mo?.observe(main, { childList: true, subtree: true });
    window.addEventListener('resize', rebuild);
    return () => {
      clearTimeout(timer);
      io?.disconnect();
      mo?.disconnect();
      window.removeEventListener('resize', rebuild);
    };
  }, [enabled, pathname, search]);
  return dark;
}

function BrandPill({ dark }) {
  return (
    <Link
      to="/"
      aria-label="Game On Rwanda home"
      className={cx(
        dark ? 'glass-dark' : 'glass',
        'pointer-events-auto flex h-11 shrink-0 items-center gap-2 rounded-pill pl-1.5 pr-3.5',
        dark ? 'text-chalk' : 'text-ink'
      )}
    >
      <Emblem className="size-8" />
      <Wordmark title="" className="h-[26px]" />
    </Link>
  );
}

function NavItem({ item, active, open, expanded, dark, onHover, onFocus }) {
  const Icon = item.icon;
  return (
    <li data-nav-item={item.label} onPointerEnter={onHover}>
      <Link
        to={item.to}
        onFocus={onFocus}
        aria-current={active ? 'page' : undefined}
        aria-haspopup={item.menu ? 'true' : undefined}
        aria-expanded={item.menu ? open : undefined}
        className={cx(
          'relative flex h-9 items-center whitespace-nowrap rounded-pill px-3 text-[14px] outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-accent',
          !active && open && (dark ? 'bg-chalk/10' : 'bg-ink/5'),
          !active && (dark ? 'hover:bg-chalk/10' : 'hover:bg-ink/5')
        )}
      >
        {active && (
          <motion.span
            layoutId="nav-active-pill"
            layoutDependency={item.label}
            className={cx('absolute inset-0 rounded-pill', dark ? 'bg-chalk/16' : 'bg-paper shadow-chip dark:bg-chalk/12')}
            transition={{ type: 'spring', stiffness: 420, damping: 38 }}
          />
        )}
        <Icon className="relative size-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
        <motion.span
          className="relative block overflow-hidden"
          initial={false}
          animate={{ width: expanded ? 'auto' : 0, opacity: expanded ? 1 : 0 }}
          transition={{ duration: 0.38, ease: EASE }}
        >
          <span className="flex items-center gap-1 pl-2">
            {item.label}
            {item.menu && (
              <ChevronDown className={cx('size-3.5 opacity-55 transition-transform duration-300', open && 'rotate-180')} aria-hidden="true" />
            )}
          </span>
        </motion.span>
      </Link>
      <AnimatePresence>{open && item.menu && <NavPanel key={item.label} item={item} dark={dark} />}</AnimatePresence>
    </li>
  );
}

function LivePill({ dark }) {
  return (
    <Link
      to={liveLink}
      className={cx(
        dark ? 'glass-dark' : 'glass',
        'pointer-events-auto inline-flex h-11 items-center gap-2 rounded-pill px-3.5 text-[12.5px] font-medium uppercase tracking-[0.1em]',
        dark ? 'text-chalk' : 'text-ink'
      )}
    >
      <LiveDot /> Live
    </Link>
  );
}

function EnterTeam({ dark, className }) {
  return (
    <Link
      to="/contact#enter"
      className={cx(
        'group pointer-events-auto h-11 items-center gap-2.5 rounded-pill bg-accent px-4 text-[14.5px] font-medium text-night transition-colors duration-300',
        dark ? 'hover:bg-chalk' : 'hover:bg-ink hover:text-paper',
        className
      )}
    >
      Enter a team
      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} aria-hidden="true" />
    </Link>
  );
}

function EdgeBlur({ showTop }) {
  return (
    <>
      <div aria-hidden="true" className={cx('edge-blur edge-blur-top', !showTop && 'is-off')}>
        <i />
        <i />
        <i />
      </div>
      <div aria-hidden="true" className="edge-blur edge-blur-bottom">
        <i />
        <i />
        <i />
      </div>
    </>
  );
}

// The labels take about 0.38s to slide out. Until then the items are still moving under
// a resting pointer, so a hover in that window waits and then opens whatever is under it.
const SETTLE_MS = 400;

export default function Navbar() {
  const ref = useRef(null);
  const closeTimer = useRef(0);
  const settleTimer = useRef(0);
  const settleUntil = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const { pathname, search, hash } = useLocation();
  const [hovered, setHovered] = useState(false);
  const [open, setOpen] = useState(null); // label of the open dropdown
  const [drawer, setDrawer] = useState(false);
  const noHover = useNoHover();
  const wide = useWide();
  const theme = useTheme();
  const scrolled = useScrolled();
  // Light mode only: over an ink band the pills turn to dark glass. In dark mode the
  // page is dark everywhere, so the pills keep the plain glass (already dark).
  const dark = useDarkBandUnderNav(theme === 'light');
  const current = navItemFor(pathname);
  const expanded = hovered || noHover || open !== null;

  useEffect(() => {
    setOpen(null);
    setHovered(false);
    setDrawer(false);
  }, [pathname, search, hash]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(null);
      setHovered(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const cancelClose = () => clearTimeout(closeTimer.current);
  const scheduleClose = () => {
    cancelClose();
    clearTimeout(settleTimer.current);
    closeTimer.current = setTimeout(() => {
      setOpen(null);
      setHovered(false);
    }, 160);
  };

  const hoverItem = (item) => {
    cancelClose();
    const wait = settleUntil.current - performance.now();
    if (wait <= 0) {
      setOpen(item.menu ? item.label : null);
      return;
    }
    clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => {
      const under = document.elementFromPoint(pointer.current.x, pointer.current.y)?.closest('[data-nav-item]');
      const target = mainNav.find((i) => i.label === under?.dataset.navItem);
      setOpen(target?.menu ? target.label : null);
    }, wait);
  };

  const focusItem = (item) => {
    cancelClose();
    clearTimeout(settleTimer.current);
    setOpen(item.menu ? item.label : null);
  };

  return (
    <header
      ref={ref}
      className="site-header pointer-events-none sticky z-40"
      style={{ top: 'var(--nav-top)', marginTop: 'var(--nav-top)', height: 'var(--nav-h)' }}
    >
      <div className="wrap relative z-10 flex h-full items-center gap-1.5">
        <BrandPill dark={dark} />

        <div className="hidden min-w-0 flex-1 justify-center nav:flex">
          {wide && (
            <nav
              aria-label="Main"
              className={cx('pointer-events-auto relative', dark ? 'text-chalk' : 'text-ink')}
              onPointerEnter={(e) => {
                cancelClose();
                pointer.current = { x: e.clientX, y: e.clientY };
                if (!hovered && !noHover && open === null) settleUntil.current = performance.now() + SETTLE_MS;
                setHovered(true);
              }}
              onPointerMove={(e) => {
                pointer.current = { x: e.clientX, y: e.clientY };
              }}
              onPointerLeave={scheduleClose}
              onFocus={() => {
                cancelClose();
                setHovered(true);
              }}
              onBlur={(e) => {
                if (e.currentTarget.contains(e.relatedTarget)) return;
                setOpen(null);
                setHovered(false);
              }}
            >
              {/* The glass is a sibling layer, not the nav itself, so the dropdown's own glass still blurs the page. */}
              <span aria-hidden="true" className={cx(dark ? 'glass-dark' : 'glass', 'absolute inset-0 rounded-pill')} />
              <ul className="relative flex items-center gap-0.5 p-1">
                {mainNav.map((item) => (
                  <NavItem
                    key={item.label}
                    item={item}
                    active={current === item}
                    open={open === item.label}
                    expanded={expanded}
                    dark={dark}
                    onHover={() => hoverItem(item)}
                    onFocus={() => focusItem(item)}
                  />
                ))}
              </ul>
            </nav>
          )}
        </div>

        <div className="ml-auto flex items-center gap-1.5 nav:ml-0">
          <ThemeToggle glass={dark ? 'glass-dark text-chalk' : 'glass text-ink'} />
          <LivePill dark={dark} />
          <EnterTeam dark={dark} className="hidden sm:inline-flex" />
          <button
            onClick={() => setDrawer(true)}
            className={cx(dark ? 'glass-dark text-chalk' : 'glass text-ink', 'pointer-events-auto grid size-11 place-items-center rounded-pill nav:hidden')}
            aria-label="Open menu"
            aria-expanded={drawer}
          >
            <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
              <path d="M3.5 7h13M3.5 13h13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {fx('edgeBlur') && !isTouch() && !isLite() && <EdgeBlur showTop={scrolled} />}
      <MobileDrawer open={drawer} onClose={() => setDrawer(false)} current={current} />
    </header>
  );
}
