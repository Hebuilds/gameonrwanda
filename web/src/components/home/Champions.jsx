import { seasons, placeLabel } from '../../data/history.js';
import { teamById } from '../../data/teams.js';
import { media } from '../../data/media.js';
import { Monogram, MoreLink, cx } from '../ui.jsx';
import { Lines, Parallax, Reveal } from '../motion.jsx';

function SeasonColumn({ s }) {
  return (
    <Reveal className="border-t border-paper/15 pt-5">
      <p className="display text-[48px] leading-none">{s.season}</p>
      <p className="mt-2 text-[14px] text-paper/65">
        Final: {teamById[s.final.winner].short} beat {teamById[s.final.loser].short}
      </p>
      <ol className="mt-5 space-y-2.5">
        {s.podium.map((id, i) => (
          <li key={id} className="flex items-center gap-3 text-[15px]">
            <Monogram team={id} size="xs" tone={i === 0 ? 'accent' : 'light'} />
            <span className={cx('truncate', i === 0 ? 'text-paper' : 'text-paper/75')}>{teamById[id].short}</span>
            <span className="ml-auto whitespace-nowrap pl-2 text-[11px] uppercase tracking-[0.1em] text-paper/45">{placeLabel(i + 1)}</span>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}

export default function Champions() {
  const s2025 = seasons.find((s) => s.season === 2025);
  return (
    <section className="wrap section">
      <div data-tone="dark" className="on-dark grid overflow-hidden rounded-card bg-ink text-paper lg:grid-cols-12">
        <div className="card-pad lg:col-span-7 lg:p-14">
          <p className="eyebrow text-paper/55">RCL champions</p>
          <Lines lines={['BK.', <span key="b" className="text-accent">Back to back.</span>]} className="display display-3xl mt-5" />
          <p className="mt-6 max-w-lg text-[17px] text-paper/70">
            Bank of Kigali have won every Rwanda Corporate League so far. Immigration (DGIE) have finished third both times.
          </p>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {seasons.map((s) => (
              <SeasonColumn key={s.season} s={s} />
            ))}
          </div>

          <Reveal className="mt-10 grid gap-6 rounded-md bg-paper/[0.06] p-6 md:grid-cols-2">
            {[
              ['2025 points', s2025.leaders.points, 'PTS'],
              ['2025 assists', s2025.leaders.assists, 'AST'],
            ].map(([label, rows, unit]) => (
              <div key={label}>
                <p className="eyebrow text-paper/55">{label}</p>
                <ol className="mt-3 space-y-1.5 text-[14px]">
                  {rows.map((r, i) => (
                    <li key={r.name} className="flex justify-between gap-3 tnum">
                      <span className={i ? 'text-paper/70' : ''}>
                        {r.name} <span className="text-paper/45">· {teamById[r.team].abbr}</span>
                      </span>
                      <span className={i ? 'text-paper/70' : 'text-accent'}>
                        {r.value} {unit}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </Reveal>

          <MoreLink to="/history" light className="mt-8">
            Full history
          </MoreLink>
        </div>

        <div className="relative min-h-[360px] lg:col-span-5">
          <Parallax className="absolute -inset-y-16 inset-x-0" distance={120}>
            <img src={media.championsHalftone.src} alt="" aria-hidden="true" loading="lazy" className="h-full w-full object-cover" />
          </Parallax>
          <div className="absolute bottom-6 left-6 rounded-pill bg-accent px-4 py-2 text-[13px] text-night">2024 · 2025 champions</div>
        </div>
      </div>
    </section>
  );
}
