/*
  The closing band: "GAME ON" as wide as the page, with the 3D basketball rolling along
  the line as you scroll (capable desktops; everyone else gets the type alone), then the
  invitation to enter a team for next season.
*/
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { fx } from '../../data/effects.js';
import { site } from '../../data/site.js';
import { isRich } from '../../lib/device.js';
import { Reveal } from '../motion.jsx';
import { BallMark, Button } from '../ui.jsx';

const BallRoll = lazy(() => import('../three/BallRoll.jsx'));

export default function BallBand() {
  const ref = useRef(null);
  const [ball, setBall] = useState(false);

  // three.js is big: fetch and start it once the page has loaded and the browser is idle,
  // so it never competes with the first screen or lands in the middle of a scroll.
  useEffect(() => {
    if (!isRich() || !fx('ball3d')) return undefined;
    let idle = 0;
    let timer = 0;
    const start = () => {
      if ('requestIdleCallback' in window) idle = window.requestIdleCallback(() => setBall(true), { timeout: 5000 });
      else timer = window.setTimeout(() => setBall(true), 2500);
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => {
      window.removeEventListener('load', start);
      if (idle) window.cancelIdleCallback(idle);
      clearTimeout(timer);
    };
  }, []);
  return (
    <section ref={ref} id="enter" className="cv-auto mt-[var(--section-gap)] overflow-clip">
      <div className="wrap">
        <div className="flex items-center justify-between gap-4 border-t border-ink/12 pt-3 text-[12px] font-medium tracking-[0.02em]">
          <span className="flex items-center gap-2.5">
            <BallMark className="size-5" /> {site.leagueShort} {site.nextSeason}
          </span>
          <span className="text-ink/55">Entries are open</span>
        </div>

        <div className="relative mt-6 md:mt-10">
          <p className="display whitespace-nowrap text-center text-[clamp(84px,24.5vw,470px)] leading-[0.84]" aria-hidden="true">
            Game <em>on</em>
          </p>
          {ball && (
            <Suspense fallback={null}>
              <BallRoll target={ref} />
            </Suspense>
          )}
        </div>

        <Reveal className="mt-10 grid gap-6 border-t border-ink/12 pt-6 md:mt-14 md:grid-cols-12 md:gap-4 md:pt-8">
          <h2 className="headline-sm md:col-span-4">
            Put your institution <em>on the court</em>
          </h2>
          <p className="max-w-[46ch] text-[16px] text-ink/70 md:col-span-5 md:text-[17px]">
            If your company has players, there is a place for them in {site.leagueShort} {site.nextSeason}, and a cause behind every game. We send the entry pack and the season dates.
          </p>
          <div className="flex flex-wrap items-start gap-2 md:col-span-3 md:justify-end">
            <Button to="/contact#enter" variant="primary" arrow>
              Enter a team
            </Button>
            <Button to="/contact" variant="secondary">
              Talk to us
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
