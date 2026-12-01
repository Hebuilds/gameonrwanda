import { Link } from 'react-router';
import { teams } from '../../data/teams.js';
import { placeLabel } from '../../data/history.js';
import { Monogram, SectionHead, Tag, Arrow } from '../ui.jsx';
import { Stagger, StaggerItem } from '../motion.jsx';

function Marquee() {
  const row = teams.map((t) => t.name);
  return (
    <div className="marquee overflow-hidden border-y border-ink/10 py-5" aria-hidden="true">
      <div className="marquee-track flex w-max items-center" style={{ '--marquee-speed': '48s' }}>
        {[...row, ...row].map((name, i) => (
          <span key={i} className="display flex items-center whitespace-nowrap text-[clamp(56px,8vw,96px)] leading-none">
            {name}
            <span className="mx-8 inline-block size-4 rounded-full bg-accent md:mx-12 md:size-5" />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Teams() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead eyebrow="The league" title="Six institutions" link="/teams" linkLabel="All teams">
          Strategic partners off the court. Rivals on it.
        </SectionHead>
      </div>
      <Marquee />
      <div className="wrap mt-10">
        <Stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {teams.map((t, i) => (
            <StaggerItem key={t.id}>
              <Link to={`/teams/${t.slug}`} className="lift group card-pad flex h-full flex-col rounded-card bg-mist">
                <div className="flex items-start justify-between gap-4">
                  <Monogram team={t} size="lg" tone={i === 0 ? 'accent' : 'ink'} />
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {t.honours.map((h) => (
                      <Tag key={h.season} tone={h.place === 1 ? 'accent' : 'line'}>
                        {h.season} · {placeLabel(h.place)}
                      </Tag>
                    ))}
                  </div>
                </div>
                <h3 className="display display-md mt-8">{t.name}</h3>
                <p className="mt-1 text-[14px] text-ink/55">
                  {t.teamName} · {t.sector}
                </p>
                <p className="mt-4 flex-1 text-[15.5px] text-ink/70">{t.blurb}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[15px]">
                  Team page <Arrow className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
