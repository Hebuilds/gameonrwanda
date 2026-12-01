/*
  Hero B, "Editorial": a big serif headline beside the halftone poster, with the ring-text
  emblem turning on it, and the league in four numbers underneath.
  A glass "Live" score card sits on the poster only when there is a game (lib/spotlight.js).
*/
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { useSpotlight } from '../../lib/spotlight.js';
import { fx } from '../../data/effects.js';
import { site } from '../../data/site.js';
import { teamById } from '../../data/teams.js';
import { fmtDay, fmtTime } from '../../lib/format.js';
import { Emblem } from '../brand/Logo.jsx';
import { BlurReveal, CountUp, Reveal } from '../motion.jsx';
import { Button, LiveDot, cx } from '../ui.jsx';
import { isLite } from '../../lib/device.js';

const HEADLINE = ['Corporate', 'basketball,', { text: 'played', em: true }, { text: 'for more.', em: true }];

const STATS = [
  { value: 6, suffix: '', label: 'institutions on court' },
  { value: 2, suffix: '', label: 'seasons played' },
  { value: 300, suffix: '+', label: 'kids in our youth programme' },
  { value: 141, suffix: '', label: 'kids back in school' },
];

function MatchCard({ spot }) {
  if (spot.kind === 'none') {
    const n = spot.next;
    return (
      <Link to="/rcl?season=2026" className="glass-dark group absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-none p-4 md:inset-x-5 md:bottom-5">
        <span>
          <span className="eyebrow block text-chalk/60">Off week · next tip-off</span>
          <span className="mt-1 block text-[15px] text-chalk">
            {n.label} · {fmtDay(n.date)} · {fmtTime(n.date)}
          </span>
        </span>
        <ArrowRight className="size-4 shrink-0 text-chalk transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </Link>
    );
  }
  const g = spot.game;
  const live = g.status === 'live';
  const away = teamById[g.away];
  const home = teamById[g.home];
  return (
    <Link to={`/games/${g.id}`} className="glass-dark group absolute inset-x-3 bottom-3 rounded-none p-4 text-chalk md:inset-x-5 md:bottom-5">
      <span className="flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.14em] text-chalk/70">
        <span className="inline-flex items-center gap-2">
          {live && <LiveDot />} {live ? `Live · ${g.clock}` : `This week · ${fmtDay(g.date)} ${fmtTime(g.date)}`}
        </span>
        <span>Round {g.round}</span>
      </span>
      <span className="mt-3 flex items-end justify-between gap-3">
        <span className="display text-[28px] leading-none tnum sm:text-[34px]">
          {away.abbr} {live ? g.score.away : ''}
          <span className="text-chalk/45"> {live ? '–' : 'v'} </span>
          {live ? g.score.home : ''} {home.abbr}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-pill bg-chalk px-3 py-1.5 text-[13px] text-night transition-colors group-hover:bg-accent">
          {live ? 'Game Centre' : 'Preview'} <ArrowRight className="size-3.5" aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}

export default function HeroEditorial() {
  const spot = useSpotlight();
  return (
    <section className="px-2 pt-2 md:px-4 md:pt-4">
      <div className="relative overflow-clip rounded-card bg-fog">
        <div className="relative grid gap-8 px-5 pb-6 pt-10 md:px-10 md:pb-10 md:pt-16 lg:grid-cols-12 lg:gap-10 lg:pt-20">
          <div className="flex flex-col lg:col-span-7">
            <p className="eyebrow flex items-center gap-2 text-ink/60">
              <span className="size-1.5 rounded-full bg-accent" /> {site.league} · {site.tagline}
            </p>
            <BlurReveal as="h1" words={HEADLINE} enabled={fx('blurReveal') && !isLite()} className="headline-xl mt-6 max-w-[11ch] text-[clamp(52px,8.6vw,124px)]" />
            <p className="mt-7 max-w-[520px] text-[17px] leading-relaxed text-ink/70 md:text-[19px]">
              Banks, energy providers, airlines and government agencies, competing on court for the title, for their people's health and for the communities around them.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/rcl?season=2026" variant="ink" arrow>
                Fixtures & results
              </Button>
              <Button to="/about" variant="secondary">
                Who we are
              </Button>
            </div>
          </div>

          <Reveal className="lg:col-span-5" delay={0.15}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-none bg-accent sm:aspect-[16/11] lg:aspect-[4/5]" data-ink>
              <img
                src="/img/halftone/hero-760.webp"
                srcSet="/img/halftone/hero-480.webp 480w, /img/halftone/hero-760.webp 760w, /img/halftone/hero.webp 1000w"
                sizes="(min-width: 1024px) 40vw, 100vw"
                alt=""
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
                style={{ objectPosition: '50% 35%' }}
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,10,10,0.55),transparent_45%)]" />
              <Emblem withText tone="ink" className="spin-slow absolute right-4 top-4 size-[96px] md:size-[118px]" />
              <MatchCard spot={spot} />
            </div>
          </Reveal>
        </div>

        <dl className="relative grid grid-cols-2 border-t border-ink/10 md:grid-cols-4">
          {STATS.map((s, i) => (
            <div key={s.label} className={cx('px-5 py-6 md:px-10 md:py-8', i % 2 === 1 && 'border-l border-ink/10', i >= 2 && 'border-t border-ink/10 md:border-t-0', i === 2 && 'md:border-l')}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <CountUp value={s.value} suffix={s.suffix} className="display block text-[clamp(40px,4.4vw,60px)] leading-none" />
                <span className="mt-2 block text-[14px] text-ink/60">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
