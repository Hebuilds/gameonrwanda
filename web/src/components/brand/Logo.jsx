/*
  Game On Rwanda logo, redrawn as vectors (30 Nov 2026).
  Traced from the logo image embedded in the company profile (page 10). The smudge
  on the G's bottom-left corner was repainted first. This stands in until the client
  sends the original vector file.

  - Wordmark: the full GAME ON / arrow / RWANDA lockup. It fills with currentColor,
    so it is ink on light grounds and white on dark ones. No more black box.
  - Emblem: the power-button O in a circle. The round mark for the nav, the favicon
    and the Enter a team button. From about 96px up it can carry the ring text.
*/
import { useId } from 'react';
import { Link } from 'react-router';
import { cx } from '../ui.jsx';
import { WORDMARK_VIEWBOX, WORDMARK_D, POWER_D, POWER_BOX } from './logoPaths.js';

export function Wordmark({ className, title = 'Game On Rwanda' }) {
  return (
    <svg
      viewBox={WORDMARK_VIEWBOX}
      className={cx('block w-auto', className)}
      role={title ? 'img' : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      fill="currentColor"
    >
      <path fillRule="evenodd" d={WORDMARK_D} />
    </svg>
  );
}

/** The power-button O, centred in a 100 x 100 box at the given height. */
function PowerGlyph({ height, fill }) {
  const k = height / POWER_BOX.h;
  return (
    <g transform={`translate(50 50) scale(${k}) translate(${-POWER_BOX.cx} ${-POWER_BOX.cy})`}>
      <path d={POWER_D} fill={fill} />
    </g>
  );
}

// Ring text, badge style: the name over the top, the tagline under the bottom, both
// reading left to right, with a dot at 9 and 3 o'clock.
const RING_TOP = 'GAME ON · RWANDA';
const RING_BOTTOM = 'LOYAL TO THE SOIL';

const TONES = {
  ink: { disc: 'var(--color-ink)', glyph: 'var(--color-paper)', ring: 'var(--color-accent)' },
  paper: { disc: 'var(--color-paper)', glyph: 'var(--color-ink)', ring: 'var(--color-accent)' },
  // The ochre badge keeps a dark O in both themes.
  accent: { disc: 'var(--color-accent)', glyph: 'var(--color-night)', ring: 'var(--color-night)' },
};

/**
 * Round mark. tone: 'ink' (ink disc, white O, ochre ring), 'paper' (white disc, ink O)
 * or 'accent' (ochre disc, ink O). withText adds the ring text: use it at 96px and up.
 */
export function Emblem({ tone = 'ink', withText = false, className, title }) {
  const id = useId();
  const t = TONES[tone] ?? TONES.ink;
  const r = 38.5;
  return (
    <svg
      viewBox="0 0 100 100"
      className={cx('block shrink-0', className)}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <circle cx="50" cy="50" r="50" fill={t.disc} />
      {withText ? (
        <>
          <defs>
            {/* Over the top, clockwise; under the bottom, counter-clockwise, so both read upright. */}
            <path id={`${id}t`} d={`M${50 - r} 50 A${r} ${r} 0 0 1 ${50 + r} 50`} />
            <path id={`${id}b`} d={`M${50 - r} 50 A${r} ${r} 0 0 0 ${50 + r} 50`} />
          </defs>
          <g fill={t.glyph} fontSize="7.4" fontFamily="var(--font-sans)" fontWeight="600" letterSpacing="1.15">
            <text dominantBaseline="middle" textAnchor="middle">
              <textPath href={`#${id}t`} startOffset="50%">
                {RING_TOP}
              </textPath>
            </text>
            <text dominantBaseline="middle" textAnchor="middle">
              <textPath href={`#${id}b`} startOffset="50%">
                {RING_BOTTOM}
              </textPath>
            </text>
            <circle cx={50 - r} cy="50" r="1.3" />
            <circle cx={50 + r} cy="50" r="1.3" />
          </g>
          <circle cx="50" cy="50" r="30" fill="none" stroke={t.ring} strokeWidth="1.1" />
          <PowerGlyph height={36} fill={t.glyph} />
        </>
      ) : (
        <>
          <circle cx="50" cy="50" r="45.5" fill="none" stroke={t.ring} strokeWidth="2.4" />
          <PowerGlyph height={54} fill={t.glyph} />
        </>
      )}
    </svg>
  );
}

/** Home link: the emblem plus the wordmark. `compact` hides the wordmark (keeps it for screen readers). */
export function BrandLink({ compact = false, className, onDark = false }) {
  return (
    <Link to="/" aria-label="Game On Rwanda home" className={cx('flex shrink-0 items-center gap-2.5', onDark ? 'text-paper' : 'text-ink', className)}>
      <Emblem className="size-10" />
      {!compact && <Wordmark className="h-[34px]" title="" />}
    </Link>
  );
}
