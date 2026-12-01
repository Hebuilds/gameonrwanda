/*
  The cloud: photos and the six team plates drifting past the headline at different
  depths while the section stays pinned (the reference's "coach cloud").
  - Real 3D: every card sits at its own distance (--z) inside one perspective, so near
    cards are bigger and pass faster than far ones. The drift itself is a CSS scroll
    timeline (print.css): the browser runs it off the main thread, phones included.
  - With a mouse the whole cloud leans a few degrees toward the pointer.
  - Browsers without scroll timelines get a still collage.
*/
import { useEffect, useRef } from 'react';
import { teamById } from '../../data/teams.js';
import { isRich } from '../../lib/device.js';
import { Button, Photo, cx } from '../ui.jsx';

// x and y are % of the stage, w is vw, z is px toward (+) or away from (−) the viewer.
// `off`: starts outside the stage, so the still fallback leaves it out.
const ITEMS = [
  { photo: 'dunkCrowd', x: 5, y: -34, w: 13, z: 140, ratio: 'aspect-[3/4]', cut: 'cut-a', off: true },
  { team: 'bk', x: 78, y: -26, w: 8, z: -260, tone: 'accent', off: true },
  { photo: 'arenaCourt', x: 69, y: -6, w: 17, z: 60, ratio: 'aspect-[4/3]', cut: 'cut-b' },
  { team: 'reg', x: 17, y: 6, w: 7, z: -520, tone: 'ink' },
  { photo: 'huddleHands', x: 88, y: 2, w: 12, z: -760, ratio: 'aspect-[4/3]', cut: 'cut-c', far: true },
  { photo: 'portraitJersey', x: 78, y: 34, w: 11, z: 220, ratio: 'aspect-[3/4]', cut: 'cut-d' },
  { team: 'dgie', x: 3, y: 44, w: 9, z: 40, tone: 'line' },
  { photo: 'rebound', x: 16, y: 62, w: 14, z: -180, ratio: 'aspect-[3/4]', cut: 'cut-b' },
  { team: 'equity', x: 86, y: 58, w: 7, z: -640, tone: 'ink', far: true },
  { photo: 'inclusionKids', x: 74, y: 82, w: 15, z: 120, ratio: 'aspect-[4/3]', cut: 'cut-a' },
  { photo: 'trophy', x: 4, y: 112, w: 13, z: -420, ratio: 'aspect-[4/3]', cut: 'cut-c', off: true },
  { team: 'ihs', x: 82, y: 104, w: 8, z: 200, tone: 'accent', off: true },
  { photo: 'dribbleNight', x: 72, y: 134, w: 12, z: -80, ratio: 'aspect-[3/4]', cut: 'cut-d', off: true },
  { team: 'rwandair', x: 26, y: 130, w: 8, z: 80, tone: 'ink', off: true },
  { photo: 'communityStreet', x: 2, y: 142, w: 12, z: -560, ratio: 'aspect-[3/4]', cut: 'cut-b', far: true, off: true },
];

const PLATE = {
  ink: 'bg-ink text-paper',
  accent: 'bg-accent text-night',
  line: 'border-[1.5px] border-ink bg-paper text-ink',
};

function Item({ it, i }) {
  const style = { '--x': `${it.x}%`, '--y': `${it.y}%`, '--w': `${it.w}vw`, '--z': `${it.z}px` };
  // Every other card is dropped on phones: fewer layers, and room for the headline.
  const cls = cx('cloud-item', i % 2 === 1 && 'max-md:hidden', it.far && 'opacity-60');
  if (it.team) {
    const t = teamById[it.team];
    return (
      <figure className={cx(cls, '@container')} style={style} data-off={it.off ? '' : undefined}>
        <div className={cx('grid aspect-square place-items-center', PLATE[it.tone])}>
          <span className="display text-[34cqw] leading-none">{t.abbr}</span>
        </div>
        <figcaption className="mt-1.5 truncate text-[11px] font-medium text-ink/60">{t.short}</figcaption>
      </figure>
    );
  }
  return (
    <figure className={cx(cls, it.cut)} style={style} data-off={it.off ? '' : undefined} data-ink>
      <Photo k={it.photo} className={it.ratio} sizes="(min-width: 768px) 18vw, 32vw" mono={Boolean(it.far)} alt="" />
    </figure>
  );
}

export default function TeamCloud() {
  const stage = useRef(null);
  const tilt = useRef(null);

  // Lean toward the pointer: two CSS variables, written at most once a frame.
  useEffect(() => {
    const el = stage.current;
    const target = tilt.current;
    if (!el || !target || !isRich()) return undefined;
    let raf = 0;
    let last = null;
    const onMove = (e) => {
      last = e;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        target.style.setProperty('--tx', ((last.clientX / window.innerWidth) * 2 - 1).toFixed(3));
        target.style.setProperty('--ty', ((last.clientY / window.innerHeight) * 2 - 1).toFixed(3));
      });
    };
    el.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <section id="teams" className="cloud mt-[var(--section-gap)]" aria-labelledby="cloud-title">
      <div ref={stage} className="cloud-stage">
        <div ref={tilt} className="cloud-tilt" aria-hidden="true">
          {ITEMS.map((it, i) => (
            <Item key={i} it={it} i={i} />
          ))}
        </div>
        <div className="cloud-copy pointer-events-none relative z-10 mx-auto flex h-full min-h-[100svh] max-w-[760px] flex-col items-center justify-center px-6 text-center">
          <h2 id="cloud-title" className="headline-lg">
            Six teams
            <em className="block">one trophy</em>
          </h2>
          <p className="mt-5 max-w-[38ch] text-[16px] text-ink/65 md:text-[17px]">
            Banking, energy, aviation, government and telecom infrastructure. Bank of Kigali have won both seasons so far; five rivals want the third.
          </p>
          <Button to="/teams" variant="ink" arrow className="pointer-events-auto mt-7">
            Meet the teams
          </Button>
        </div>
      </div>
    </section>
  );
}
