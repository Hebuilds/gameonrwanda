/*
  Hero C, "Court" (v3, the default): one photo in a frame that fills the screen, the
  league in three tall lines at the bottom left, and a small plate at the bottom right
  that carries the game only when there is one (lib/spotlight.js).
  - The nav plates float over the top edge of the frame.
  - On the first visit the card opens from the centre as the loader lifts (print.css).
  - The photo sinks slowly as the page scrolls (a CSS scroll timeline, no JavaScript).
*/
import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { useSpotlight } from '../../lib/spotlight.js';
import { site } from '../../data/site.js';
import { teamById } from '../../data/teams.js';
import { fmtDay, fmtTime } from '../../lib/format.js';
import { Button, LiveDot } from '../ui.jsx';

const PLATE = 'group block border border-chalk/15 bg-[rgb(11_10_10/0.66)] p-4 text-chalk transition-colors duration-300 hover:bg-[rgb(11_10_10/0.82)]';
const GO = 'size-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5';

function Side({ name, big, right = false }) {
  return (
    <span className={right ? 'text-right' : undefined}>
      <span className="display block text-[46px] leading-none tnum">{big}</span>
      <span className="mt-1.5 block truncate text-[13px] text-chalk/70">{name}</span>
    </span>
  );
}

/** The game, when there is one; in an off week, the next date. */
function MatchPlate({ spot }) {
  if (spot.kind === 'none') {
    const n = spot.next;
    return (
      <Link to="/rcl?season=2026#games" className={PLATE}>
        <span className="eyebrow flex items-center justify-between gap-3 text-chalk/65">
          <span>Next tip-off</span>
          <span>{n.label}</span>
        </span>
        <span className="display mt-3 block text-[38px] leading-none">{fmtDay(n.date)}</span>
        <span className="mt-3 flex items-center justify-between gap-3 border-t border-chalk/15 pt-3 text-[13px] text-chalk/80">
          <span className="truncate">
            {fmtTime(n.date)} · {n.venue}
          </span>
          <ArrowUpRight className={GO} aria-hidden="true" />
        </span>
      </Link>
    );
  }
  const g = spot.game;
  const live = g.status === 'live';
  const away = teamById[g.away];
  const home = teamById[g.home];
  return (
    <Link to={`/games/${g.id}`} className={PLATE}>
      <span className="eyebrow flex items-center justify-between gap-3 text-chalk/70">
        <span className="inline-flex items-center gap-2">
          {live && <LiveDot />}
          {live ? `Live · ${g.clock}` : `This week · ${fmtDay(g.date)}`}
        </span>
        <span>Round {g.round}</span>
      </span>
      <span className="mt-4 grid grid-cols-[1fr_auto_1fr] items-start gap-3">
        <Side name={away.short} big={live ? g.score.away : away.abbr} />
        <span className="display pt-3 text-[18px] text-chalk/45">{live ? '–' : 'vs'}</span>
        <Side name={home.short} big={live ? g.score.home : home.abbr} right />
      </span>
      <span className="mt-4 flex items-center justify-between gap-3 border-t border-chalk/15 pt-3 text-[13px] text-chalk/80">
        <span className="truncate">{live ? 'Open the Game Centre' : `Tip-off ${fmtTime(g.date)} · ${g.venue}`}</span>
        <ArrowUpRight className={GO} aria-hidden="true" />
      </span>
    </Link>
  );
}

export default function HeroFrame() {
  const spot = useSpotlight();
  return (
    <section className="relative -mt-[var(--nav-space)] h-[100svh] min-h-[620px] p-[var(--edge)]">
      <div data-tone="dark" className="hero-card relative h-full overflow-hidden bg-night text-chalk">
        <div className="hero-media absolute inset-0">
          <picture>
            {/* Phones get the tall photo; wide screens the hoop, mirrored so the ball sits clear of the headline. */}
            <source media="(max-width: 767px)" srcSet="/img/stock/action-dunk-dark-gym-sm.webp 720w, /img/stock/action-dunk-dark-gym.webp 1600w" sizes="100vw" />
            <img
              data-hero
              src="/img/stock/detail-ball-net.webp"
              srcSet="/img/stock/detail-ball-net-sm.webp 720w, /img/stock/detail-ball-net.webp 1600w"
              sizes="100vw"
              alt=""
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-[50%_38%] md:-scale-x-100 md:object-[50%_100%]"
            />
          </picture>
        </div>
        <div className="hero-shade absolute inset-0" aria-hidden="true" />

        {/* A line of small type under the nav, as on a match programme. */}
        <div className="fade-up absolute inset-x-[var(--edge)] top-[calc(var(--nav-space)+14px)] grid grid-cols-2 gap-4 text-[12.5px] font-medium text-chalk/90 md:grid-cols-3">
          <p>
            {site.league} · {site.currentSeason}
          </p>
          <p className="hidden text-center md:block">Kigali, Rwanda</p>
          <p className="text-right">{site.tagline}</p>
        </div>

        <div className="absolute inset-x-[var(--edge)] bottom-[var(--edge)] flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <h1 className="headline-xl -ml-[0.04em]">
            <span className="rise">
              <span style={{ '--i': 0 }}>Corporate</span>
            </span>{' '}
            <span className="rise">
              <span style={{ '--i': 1 }}>basketball,</span>
            </span>{' '}
            <span className="rise">
              <span style={{ '--i': 2 }}>
                played <em>for more</em>
              </span>
            </span>
          </h1>

          <div className="fade-up w-full shrink-0 lg:w-[340px]" style={{ '--i': 3 }}>
            <MatchPlate spot={spot} />
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Button to="/rcl?season=2026" variant="primary" className="px-3">
                Fixtures & results
              </Button>
              <Button to="/about" variant="outline-light" className="px-3">
                Who we are
              </Button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
