// Okapi-style matchup artwork: two crests facing off across "VS" on a split glow,
// with the court's centre-circle rings behind. Built live from team data (no images),
// in the site palette: the away side glows ink-grey, the home side glows ochre.
// It is always dark art, so it carries data-ink (stays dark in dark mode).
import { motion } from 'motion/react';
import { teamById } from '../../data/teams.js';
import { cx } from '../ui.jsx';

/** Circular crest: our monogram inside a canvas disc (never a real company logo). */
export function Crest({ team, size = 56, className, ring = true }) {
  const t = typeof team === 'string' ? teamById[team] : team;
  return (
    <span
      className={cx('relative inline-grid shrink-0 place-items-center rounded-full bg-paper text-ink', ring && 'ring-[3px] ring-paper/25 ring-offset-0', className)}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <span className="display leading-none tracking-[0.03em]" style={{ fontSize: Math.max(11, size * (t.abbr.length > 3 ? 0.26 : 0.34)) }}>
        {t.abbr}
      </span>
    </span>
  );
}

const RADII = [12, 22, 33, 45, 58, 72];

function Rings() {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <line x1="100" y1="0" x2="100" y2="100" stroke="rgba(247,246,242,0.14)" strokeWidth="0.35" />
      {RADII.map((r) => (
        <circle key={r} cx="100" cy="50" r={r} fill="none" stroke="rgba(247,246,242,0.11)" strokeWidth="0.3" />
      ))}
    </svg>
  );
}

const GLOW =
  'radial-gradient(60% 90% at 22% 50%, rgba(247,246,242,0.16), transparent 70%), radial-gradient(60% 95% at 80% 50%, rgba(183,118,27,0.72), rgba(183,118,27,0.18) 55%, transparent 80%)';
const EASE = [0.2, 0.7, 0.2, 1];

/**
 * size: 'hero' | 'card'
 * animated: live game, a ring ripples out from centre court.
 * motionKey: when it changes, the crests slide in from their sides. Without it the
 * crests are plain elements (rails render a dozen of these, and nothing needs to move).
 */
export default function MatchupArt({ away, home, size = 'card', className, stageClassName, animated = false, motionKey, children }) {
  const hero = size === 'hero';
  const crest = hero ? 'clamp(96px, 13vw, 168px)' : 56;
  const moves = motionKey !== undefined;
  const vs = (
    <span className="display inline-block -skew-x-6 text-paper" style={{ fontSize: hero ? 'clamp(34px, 4.6vw, 64px)' : 26 }}>
      vs
    </span>
  );
  return (
    <div data-ink className={cx('matchup isolate overflow-hidden bg-ink', /\babsolute\b/.test(className ?? '') ? '' : 'relative', className)}>
      <div className="absolute inset-0" style={{ background: GLOW }} />
      <Rings />
      {animated && <span className="matchup-ripple" aria-hidden="true" />}
      <div className={cx('absolute inset-0 flex items-center justify-center', stageClassName)} style={{ gap: hero ? 'clamp(20px, 4vw, 64px)' : 18 }}>
        {moves ? (
          <>
            <motion.div key={`a-${motionKey}`} initial={{ transform: 'translateX(-60px)', opacity: 0 }} animate={{ transform: 'translateX(0px)', opacity: 1 }} transition={{ duration: 0.8, ease: EASE }}>
              <span className="matchup-crest inline-block">
                <CrestSized team={away} size={crest} />
              </span>
            </motion.div>
            <motion.span key={`v-${motionKey}`} initial={{ transform: 'scale(0.6)', opacity: 0 }} animate={{ transform: 'scale(1)', opacity: 1 }} transition={{ duration: 0.6, ease: EASE, delay: 0.15 }} className="inline-block">
              {vs}
            </motion.span>
            <motion.div key={`h-${motionKey}`} initial={{ transform: 'translateX(60px)', opacity: 0 }} animate={{ transform: 'translateX(0px)', opacity: 1 }} transition={{ duration: 0.8, ease: EASE }}>
              <span className="matchup-crest inline-block">
                <CrestSized team={home} size={crest} />
              </span>
            </motion.div>
          </>
        ) : (
          <>
            <span className="matchup-crest inline-block">
              <CrestSized team={away} size={crest} />
            </span>
            {vs}
            <span className="matchup-crest inline-block">
              <CrestSized team={home} size={crest} />
            </span>
          </>
        )}
      </div>
      {children}
    </div>
  );
}

function CrestSized({ team, size }) {
  if (typeof size === 'number') return <Crest team={team} size={size} />;
  // Fluid size for the hero: a CSS clamp on a wrapper, font scales with container.
  const t = typeof team === 'string' ? teamById[team] : team;
  return (
    <span
      className="relative inline-grid place-items-center rounded-full bg-paper text-ink ring-[4px] ring-paper/25"
      style={{ width: size, height: size, containerType: 'inline-size' }}
      aria-hidden="true"
    >
      <span className="display leading-none tracking-[0.03em]" style={{ fontSize: t.abbr.length > 3 ? '26cqw' : '34cqw' }}>
        {t.abbr}
      </span>
    </span>
  );
}
