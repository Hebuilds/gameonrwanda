/*
  Hero A, "League Centre" (steep.app's hero):
  - A serif headline on a warm glow, with the League Centre's cards floating around it.
  - As you scroll (mouse and trackpad, capable machines) the headline fades and the cards
    fly into their slots in the "RCL League Centre" window. Scroll-linked Motion values,
    transforms only, and the window is glass without a backdrop blur, so nothing heavy
    redraws while it moves.
  - Phones, lite mode and reduced motion get the window already assembled.
  - The match tile only shows a game when there is one (lib/spotlight.js).
*/
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { CalendarDays, ChartColumn, LayoutGrid, ListOrdered, MousePointer2, Route, Shield, Users } from 'lucide-react';
import { useSpotlight } from '../../lib/spotlight.js';
import { isRich } from '../../lib/device.js';
import { fx } from '../../data/effects.js';
import { site } from '../../data/site.js';
import { teamById } from '../../data/teams.js';
import { BlurReveal, Stagger, StaggerItem } from '../motion.jsx';
import { Button, LiveDot, cx } from '../ui.jsx';
import { SpotlightTile, StandingsTile, ScorerTile, ImpactTile, FixturesTile } from './hero/Tiles.jsx';

const Basketball3D = lazy(() => import('../three/Basketball3D.jsx'));

const HEADLINE = ['Corporate', 'basketball,', { text: 'played', em: true }, { text: 'for more.', em: true }];

function Eyebrow({ spot }) {
  const g = spot.game;
  const text =
    spot.kind === 'live'
      ? `Live now · ${teamById[g.away].abbr} ${g.score.away}–${g.score.home} ${teamById[g.home].abbr}`
      : spot.kind === 'soon'
        ? `${site.leagueShort} ${site.currentSeason} · games this week`
        : `${site.leagueShort} ${site.currentSeason} · ${site.tagline}`;
  const inner = (
    <>
      {spot.kind === 'live' ? <LiveDot /> : <span className="size-1.5 rounded-full bg-accent" />}
      {text}
    </>
  );
  const cls = 'glass-faux inline-flex items-center gap-2 rounded-pill px-3.5 py-1.5 text-[13px] text-ink/80';
  return spot.kind === 'live' ? (
    <Link to={`/games/${g.id}`} className={cx(cls, 'transition-colors hover:text-ink')}>
      {inner}
    </Link>
  ) : (
    <span className={cls}>{inner}</span>
  );
}

function Intro({ spot, blur }) {
  return (
    <div className="mx-auto max-w-[900px] px-2 text-center">
      <Eyebrow spot={spot} />
      <BlurReveal as="h1" words={HEADLINE} enabled={blur} className="headline-xl mt-6" />
      <p className="mx-auto mt-6 max-w-[580px] text-[17px] leading-relaxed text-ink/70 md:text-[19px]">
        Six of Rwanda's leading institutions on court, for the title, for their people's health and for the communities around them.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button to="/rcl?season=2026" variant="ink" arrow>
          Fixtures & results
        </Button>
        <Button to="/contact#enter" variant="secondary">
          Enter a team
        </Button>
      </div>
    </div>
  );
}

const SIDEBAR = [
  { label: 'Overview', to: '/', icon: LayoutGrid, active: true },
  { label: 'Games', to: '/rcl?season=2026#games', icon: CalendarDays },
  { label: 'Standings', to: '/rcl?season=2026#standings', icon: ListOrdered },
  { label: 'Playoffs', to: '/rcl?season=2026#playoffs', icon: Route },
  { label: 'Stats', to: '/stats', icon: ChartColumn },
  { label: 'Teams', to: '/teams', icon: Shield },
  { label: 'Players', to: '/players', icon: Users },
];

function Sidebar() {
  return (
    <nav aria-label="League Centre" className="flex flex-col gap-0.5 p-1.5">
      {SIDEBAR.map(({ label, to, icon: Icon, active }) => (
        <Link
          key={label}
          to={to}
          aria-current={active ? 'page' : undefined}
          className={cx('flex items-center gap-2.5 rounded-none px-2.5 py-2 text-[14px] transition-colors', active ? 'bg-paper shadow-chip' : 'text-ink/65 hover:bg-ink/5 hover:text-ink')}
        >
          <Icon className="size-4" strokeWidth={1.8} aria-hidden="true" />
          {label}
        </Link>
      ))}
    </nav>
  );
}

function ChipsRow() {
  return (
    <nav aria-label="League Centre" className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-2 lg:hidden">
      {SIDEBAR.map(({ label, to, icon: Icon, active }) => (
        <Link key={label} to={to} className={cx('flex shrink-0 items-center gap-2 rounded-pill px-3 py-1.5 text-[13px]', active ? 'bg-paper shadow-chip' : 'bg-ink/5 text-ink/70')}>
          <Icon className="size-3.5" strokeWidth={1.8} aria-hidden="true" />
          {label}
        </Link>
      ))}
    </nav>
  );
}

/**
 * The window: title bar, sidebar, and a bento of tiles. `wrap` places each tile (static or
 * flying); `chrome` is an optional Motion style for the frame itself (it fades in as the
 * tiles land, so the opening view is just the headline and the floating cards).
 */
function LeagueCentre({ spot, wrap, chrome }) {
  const C = chrome ? motion.div : 'div';
  const tiles = [
    { key: 'spot', cls: 'col-span-12 md:col-span-7 md:row-span-2', node: <SpotlightTile spot={spot} className="h-full min-h-[240px] md:min-h-[300px]" /> },
    { key: 'table', cls: 'col-span-12 md:col-span-5 md:row-span-2', node: <StandingsTile className="h-full" /> },
    { key: 'scorer', cls: 'col-span-6 md:col-span-4', node: <ScorerTile className="h-full min-h-[150px]" /> },
    { key: 'impact', cls: 'col-span-6 md:col-span-4', node: <ImpactTile className="h-full min-h-[150px]" /> },
    { key: 'next', cls: 'col-span-12 md:col-span-4', node: <FixturesTile spot={spot} className="h-full" /> },
  ];
  return (
    <div className="relative rounded-none p-2 text-left">
      <C aria-hidden="true" className="glass-faux absolute inset-0 rounded-none" style={chrome} />
      <C className="relative flex items-center gap-3 px-2.5 pb-2.5 pt-1.5" style={chrome}>
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="size-2.5 rounded-full bg-accent" />
          <i className="size-2.5 rounded-full bg-ink/15" />
          <i className="size-2.5 rounded-full bg-ink/15" />
        </span>
        <p className="truncate text-[13px] text-ink/70">
          {site.leagueShort} League Centre <span className="hidden text-ink/40 sm:inline">· Season {site.currentSeason}</span>
        </p>
        {spot.kind === 'live' && (
          <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 text-[12px] uppercase tracking-[0.12em] text-ink/70">
            <LiveDot /> Live
          </span>
        )}
      </C>
      <ChipsRow />
      <div className="relative grid gap-2 lg:grid-cols-[168px_1fr]">
        <C className="hidden lg:block" style={chrome}>
          <Sidebar />
        </C>
        <div className="grid grid-cols-12 gap-2">{tiles.map((t, i) => wrap(t, i))}</div>
      </div>
    </div>
  );
}

/* ---------------- Static: phones, lite mode, reduced motion ---------------- */

function StaticHero({ spot }) {
  return (
    <section className="px-2 pt-2 md:px-4 md:pt-4">
      <div className="relative overflow-clip rounded-card">
        <div className="hero-glow grain absolute inset-0 isolate" aria-hidden="true" />
        <div className="relative px-3 pb-3 pt-12 md:px-8 md:pb-8 md:pt-20">
          <Intro spot={spot} blur={false} />
          <Stagger className="mx-auto mt-12 max-w-[1120px]" amount={0.05}>
            <StaggerItem>
              <LeagueCentre
                spot={spot}
                wrap={(t) => (
                  <div key={t.key} className={t.cls}>
                    {t.node}
                  </div>
                )}
              />
            </StaggerItem>
          </Stagger>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Assemble: the scroll-linked version ---------------- */

// Where each tile floats before it lands, as fractions of the hero frame (centre x, centre y),
// with a tilt and a scale. Measured against the tile's slot, so any layout works.
const FROM = [
  { x: 0.1, y: 0.34, r: -7, s: 0.56 },
  { x: 0.9, y: 0.3, r: 6, s: 0.62 },
  { x: 0.09, y: 0.78, r: 5, s: 0.82 },
  { x: 0.91, y: 0.74, r: -6, s: 0.84 },
  { x: 0.7, y: 0.93, r: 3, s: 0.8 },
];
const LAND = 0.62; // progress at which every tile has landed
const WINDOW_DROP = 0.6; // how far down (fraction of the frame) the window starts

function FlyTile({ p, from, offset, className, children }) {
  const x = useTransform(p, [0, LAND], [offset.dx, 0]);
  const y = useTransform(p, [0, LAND], [offset.dy, 0]);
  const rotate = useTransform(p, [0, LAND], [from.r, 0]);
  const scale = useTransform(p, [0, LAND], [from.s, 1]);
  return (
    <motion.div data-fly className={cx('relative z-10', className)} style={{ x, y, rotate, scale }}>
      {children}
    </motion.div>
  );
}

function offsetWithin(el, stop) {
  let x = 0;
  let y = 0;
  while (el && el !== stop) {
    x += el.offsetLeft;
    y += el.offsetTop;
    el = el.offsetParent;
  }
  return { x, y };
}

function AssembleHero({ spot }) {
  const stage = useRef(null);
  const frame = useRef(null);
  const win = useRef(null);
  const [geo, setGeo] = useState(null); // { h, offsets[] }
  const { scrollYProgress: p } = useScroll({ target: stage, offset: ['start start', 'end end'] });

  // Measure each tile's slot (layout positions ignore transforms) and the frame size.
  useLayoutEffect(() => {
    const measure = () => {
      const f = frame.current;
      if (!f) return;
      const W = f.clientWidth;
      const H = f.clientHeight;
      const drop = H * WINDOW_DROP;
      const slots = [...f.querySelectorAll('[data-fly]')].map((el) => {
        const o = offsetWithin(el, f);
        return { x: o.x + el.offsetWidth / 2, y: o.y + el.offsetHeight / 2 };
      });
      const offsets = slots.map((s, i) => {
        const want = FROM[i] ?? FROM[FROM.length - 1];
        return { dx: want.x * W - s.x, dy: want.y * H - (s.y + drop) };
      });
      // Where the window settles: centred in the space under the nav.
      const top = win.current?.offsetTop ?? 0;
      const rest = Math.max(0, (H - top - (win.current?.offsetHeight ?? 0)) / 2 - 6);
      setGeo({ w: W, h: H, drop, rest, offsets, target: { x: slots[0].x, y: slots[0].y + rest } });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(frame.current);
    return () => ro.disconnect();
  }, []);

  const drop = geo?.drop ?? 0;
  const rest = geo?.rest ?? 0;
  const winY = useTransform(p, [0, LAND], [drop, rest]);
  const chromeOpacity = useTransform(p, [0.12, LAND], [0, 1]);
  const introOpacity = useTransform(p, [0.04, 0.34], [1, 0]);
  const introY = useTransform(p, [0, 0.4], [0, -90]);
  const introEvents = useTransform(introOpacity, (v) => (v < 0.2 ? 'none' : 'auto'));

  return (
    <section ref={stage} className="relative h-[215vh]">
      <div className="sticky top-0 h-[100svh] px-4 pb-4">
        <div ref={frame} className="relative h-full overflow-clip rounded-card">
          <div className="hero-glow grain absolute inset-0 isolate" aria-hidden="true" />
          {fx('ball3d') && geo && (
            <Suspense fallback={null}>
              <Basketball3D progress={p} frame={geo} to={geo.target} />
            </Suspense>
          )}
          <motion.div className="absolute inset-x-0 top-[calc(var(--nav-space)+7vh)] z-20" style={{ opacity: introOpacity, y: introY, pointerEvents: introEvents }}>
            <Intro spot={spot} blur={fx('blurReveal')} />
            <CursorChips />
          </motion.div>
          <motion.div ref={win} className="absolute inset-x-0 top-[calc(var(--nav-space)+14px)] mx-auto w-[min(1120px,calc(100%-64px))]" style={{ y: winY, visibility: geo ? 'visible' : 'hidden' }}>
            <LeagueCentre
              spot={spot}
              chrome={{ opacity: chromeOpacity }}
              wrap={(t, i) => (
                <FlyTile key={t.key} p={p} from={FROM[i]} offset={geo?.offsets[i] ?? { dx: 0, dy: 0 }} className={t.cls}>
                  {t.node}
                </FlyTile>
              )}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/** Two team "cursors" drifting by the headline, like the collaborators on steep.app. */
function CursorChips() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden xl:block">
      <span className="cursor-drift absolute left-[26%] top-[90%] inline-flex items-start gap-1">
        <MousePointer2 className="size-4 -rotate-12 fill-accent text-accent" />
        <span className="rounded-pill bg-accent px-2 py-0.5 text-[11px] text-night">REG</span>
      </span>
      <span className="cursor-drift cursor-drift-b absolute left-[68%] top-[-3%] inline-flex items-start gap-1">
        <MousePointer2 className="size-4 -rotate-12 fill-ink text-ink" />
        <span className="rounded-pill bg-ink px-2 py-0.5 text-[11px] text-paper">BK</span>
      </span>
    </div>
  );
}

const ASSEMBLE_QUERY = '(min-width: 1024px) and (min-height: 640px)';
const canAssemble = () => isRich() && fx('assemble') && window.matchMedia(ASSEMBLE_QUERY).matches;

export default function HeroCentre() {
  const spot = useSpotlight();
  const reduce = useReducedMotion();
  const [rich, setRich] = useState(canAssemble);
  useEffect(() => {
    const m = window.matchMedia(ASSEMBLE_QUERY);
    const on = () => setRich(canAssemble());
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  if (rich && !reduce) return <AssembleHero spot={spot} />;
  return <StaticHero spot={spot} />;
}
