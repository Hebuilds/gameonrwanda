import { Link } from 'react-router';
import { media } from '../data/media.js';
import { teamById } from '../data/teams.js';

const cx = (...c) => c.filter(Boolean).join(' ');

export function Arrow({ className = 'size-4', dir = 'right' }) {
  const rot = { right: 0, left: 180, up: -90, down: 90, 'up-right': -45 }[dir];
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} style={{ transform: `rotate(${rot}deg)` }} aria-hidden="true">
      <path d="M2.5 8h10M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The section mark: a small line-drawn basketball (the reference uses an asterisk). */
export function BallMark({ className = 'size-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" />
      <path d="M12 1.5v21M1.5 12h21M4.6 4.6c3.8 4.1 3.8 10.7 0 14.8M19.4 4.6c-3.8 4.1-3.8 10.7 0 14.8" />
    </svg>
  );
}

const BTN = {
  primary: 'bg-accent text-night hover:bg-ink hover:text-paper',
  ink: 'bg-ink text-paper shadow-lift hover:bg-accent hover:text-night',
  secondary: 'border-[1.5px] border-ink text-ink hover:bg-ink hover:text-paper',
  ghost: 'text-ink hover:bg-ink/6',
  light: 'bg-paper text-ink hover:bg-accent hover:text-night',
  'outline-light': 'border-[1.5px] border-paper/70 text-paper hover:bg-paper hover:text-ink',
};
const SIZE = { sm: 'h-9 px-4 text-sm', md: 'h-11 px-6 text-[15px]', lg: 'h-14 px-7 text-base' };

/** Pill button. Renders a router Link when `to` is set, an <a> for `href`, else a <button>. */
export function Button({ to, href, variant = 'primary', size = 'md', arrow = false, className, children, ...rest }) {
  const cls = cx(
    'inline-flex items-center justify-center gap-2 rounded-pill whitespace-nowrap transition-colors duration-300 select-none',
    BTN[variant],
    SIZE[size],
    className
  );
  const inner = (
    <>
      {children}
      {arrow && <Arrow className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />}
    </>
  );
  if (to) return <Link to={to} className={cx('group', cls)} {...rest}>{inner}</Link>;
  if (href) return <a href={href} className={cx('group', cls)} {...rest}>{inner}</a>;
  return <button className={cx('group', cls)} {...rest}>{inner}</button>;
}

/** Text link with an arrow, used for "See all" style links. */
export function MoreLink({ to, children, className, light = false }) {
  return (
    <Link
      to={to}
      className={cx(
        'group inline-flex items-center gap-2 text-[15px] underline-offset-4 hover:underline',
        light ? 'text-paper' : 'text-ink',
        className
      )}
    >
      {children}
      <Arrow className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
    </Link>
  );
}

export function Tag({ children, tone = 'tint', className }) {
  const tones = {
    tint: 'bg-accent-tint text-ink',
    ink: 'bg-ink text-paper',
    line: 'border border-ink/25 text-ink',
    'line-light': 'border border-paper/35 text-paper',
    accent: 'bg-accent text-night',
  };
  return (
    <span className={cx('inline-flex items-center gap-1.5 rounded-pill px-2.5 py-[3px] text-[12px] leading-tight', tones[tone], className)}>
      {children}
    </span>
  );
}

/** Team mark: our own monogram badge, never the company's real logo. */
export function Monogram({ team, size = 'md', tone = 'ink', className }) {
  const t = typeof team === 'string' ? teamById[team] : team;
  const sizes = {
    xs: 'size-7 rounded-none text-[11px]',
    sm: 'size-9 rounded-none text-[13px]',
    md: 'size-12 rounded-none text-[17px]',
    lg: 'size-16 rounded-none text-[22px]',
    xl: 'size-24 rounded-none text-[32px]',
  };
  const tones = {
    ink: 'bg-ink text-paper',
    accent: 'bg-accent text-night',
    light: 'bg-paper text-ink',
    line: 'border-[1.5px] border-ink text-ink',
  };
  return (
    <span
      className={cx('display inline-grid shrink-0 place-items-center leading-none tracking-[0.04em]', sizes[size], tones[tone], className)}
      aria-hidden="true"
    >
      {t.abbr}
    </span>
  );
}

/** Responsive photo from media.js. */
export function Photo({ k, className, imgClassName, sizes = '(min-width: 1024px) 50vw, 100vw', eager = false, mono = false, alt }) {
  const m = media[k];
  if (!m) return null;
  return (
    <div className={cx('overflow-hidden bg-mist', className)}>
      <img
        src={m.src}
        srcSet={m.sm ? `${m.sm} 720w, ${m.src} 1600w` : undefined}
        sizes={m.sm ? sizes : undefined}
        alt={alt ?? m.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={cx('h-full w-full object-cover', mono && 'photo-mono', imgClassName)}
        style={{ objectPosition: m.pos }}
      />
    </div>
  );
}

/** Eyebrow + display title + optional right-hand link. */
export function SectionHead({ eyebrow, title, children, link, linkLabel, light = false, className }) {
  return (
    <div className={cx('mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between', className)}>
      <div className="max-w-3xl">
        {eyebrow && <p className={cx('eyebrow mb-4', light ? 'text-paper/70' : 'text-ink/60')}>{eyebrow}</p>}
        {typeof title === 'string' ? <h2 className={cx('headline-lg', light && 'text-paper')}>{title}</h2> : title}
        {children && <div className={cx('mt-5 max-w-xl text-[17px]', light ? 'text-paper/75' : 'text-ink/70')}>{children}</div>}
      </div>
      {link && (
        <MoreLink to={link} light={light} className="shrink-0">
          {linkLabel}
        </MoreLink>
      )}
    </div>
  );
}

export function SampleNote({ className, light = false }) {
  return (
    <p className={cx('text-[12px]', light ? 'text-paper/50' : 'text-ink/50', className)}>
      2026 season data on this preview is illustrative.
    </p>
  );
}

export function LiveDot({ className }) {
  return <span className={cx('live-dot inline-block size-2 rounded-full bg-live', className)} aria-hidden="true" />;
}

export { cx };
