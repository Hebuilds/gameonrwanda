/*
  Who we are, in one large paragraph that goes from faint to full as it crosses the screen
  (CSS scroll timelines: see .scrub in print.css), then the league in four numbers on
  hairlines. The facts come from the company profile (data/site.js).
  - Mouse and trackpad: word by word.
  - Phones and tablets: line by line. Every animated piece is its own layer, and forty-five
    word layers measurably cost a slow phone frames; nine or so line layers do not. The
    lines are found once after layout (and again if the width or the font changes), never
    while scrolling.
*/
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { isTouch } from '../../lib/device.js';
import { CountUp, Reveal } from '../motion.jsx';
import { BallMark, cx } from '../ui.jsx';

const TEXT =
  'Game On Rwanda runs the Rwanda Corporate League. Six institutions, from banking and energy to aviation and government, meet on court every week: for the title, for the health of their people, and for the children our Sport Saves Lives work puts back in school.';
const WORDS = TEXT.split(' ');
// The paragraph's font, as document.fonts wants it (weight, size, family).
const FONT = '500 26px "DM Sans Variable"';

const STATS = [
  { value: 6, suffix: '', label: 'institutions on court' },
  { value: 2, suffix: '', label: 'seasons played, 2024 and 2025' },
  { value: 300, suffix: '+', label: 'kids in our youth programme in Busanza' },
  { value: 141, suffix: '', label: 'kids back in school in 2026' },
];

function Paragraph() {
  const ref = useRef(null);
  const byLine = isTouch();
  // null: words are on the page and about to be grouped; an array: the lines, as strings.
  const [lines, setLines] = useState(null);
  // Lines are only worth finding once the real font is in (its words have other widths).
  const [fontIn, setFontIn] = useState(() => typeof document !== 'undefined' && Boolean(document.fonts?.check(FONT)));

  useEffect(() => {
    if (!byLine || fontIn) return undefined;
    let alive = true;
    const done = () => alive && setFontIn(true);
    if (document.fonts?.load) document.fonts.load(FONT).then(done, done);
    else done();
    return () => {
      alive = false;
    };
  }, [byLine, fontIn]);

  // Group the words into the lines the browser made. Runs before paint, so the regrouping
  // is never seen.
  useLayoutEffect(() => {
    if (!byLine || !fontIn || lines || !ref.current) return;
    const out = [];
    let top = null;
    ref.current.querySelectorAll('[data-w]').forEach((w) => {
      if (top === null || Math.abs(w.offsetTop - top) > 4) {
        out.push([]);
        top = w.offsetTop;
      }
      out[out.length - 1].push(w.textContent);
    });
    if (out.length) setLines(out.map((l) => l.join(' ')));
  }, [byLine, fontIn, lines]);

  // Measure again when the column gets a new width.
  useEffect(() => {
    if (!byLine) return undefined;
    let width = window.innerWidth;
    const again = () => setLines(null);
    const onResize = () => {
      if (window.innerWidth === width) return; // a phone's address bar only changes the height
      width = window.innerWidth;
      again();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [byLine]);

  if (byLine && lines) {
    return (
      <p key="lines" ref={ref} className="lede scrub-lines md:col-span-10 xl:col-span-9" style={{ '--n': lines.length }}>
        {lines.map((l, i) => (
          <Fragment key={i}>
            <span style={{ '--i': i }}>{l}</span>{' '}
          </Fragment>
        ))}
      </p>
    );
  }
  return (
    <p key="words" ref={ref} className="lede scrub md:col-span-10 xl:col-span-9" style={{ '--n': WORDS.length }}>
      {WORDS.map((w, i) => (
        <Fragment key={i}>
          <span data-w style={{ '--i': i }}>
            {w}
          </span>{' '}
        </Fragment>
      ))}
    </p>
  );
}

export default function Manifesto() {
  return (
    <section id="about" className="wrap scroll-mt-28 pt-[var(--section-gap)]">
      <div className="grid gap-x-4 gap-y-8 md:grid-cols-12">
        <p className="flex items-center gap-3 self-start text-[12px] font-medium tracking-[0.02em] md:col-span-2 md:pt-3">
          <BallMark className="size-7" /> Who we are
        </p>
        <Paragraph />
      </div>

      <Reveal as="dl" className="mt-[clamp(48px,7vw,112px)] grid grid-cols-2 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className={cx('border-t border-ink/12 pb-8 pt-4 md:pb-14 md:pt-5', i % 2 === 1 && 'border-l pl-4 md:pl-5', i === 2 && 'lg:border-l lg:pl-5')}
          >
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <CountUp value={s.value} suffix={s.suffix} className="display block text-[clamp(60px,8.2vw,144px)] leading-[0.9]" />
              <span className="mt-3 block max-w-[20ch] text-[14px] text-ink/60 md:mt-5 md:text-[15px]">{s.label}</span>
            </dd>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
