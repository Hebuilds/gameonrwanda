import { about, mission, vision, site } from '../../data/site.js';
import { Photo, MoreLink } from '../ui.jsx';
import { Parallax, Reveal, WordReveal } from '../motion.jsx';

export default function WhoWeAre() {
  return (
    <section id="who-we-are" className="wrap section scroll-mt-24">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-6 text-ink/60">Who we are</p>
          <div className="relative aspect-[4/5] overflow-hidden rounded-card">
            <Parallax className="absolute -inset-y-10 inset-x-0" distance={80}>
              <Photo k="lineup" className="h-full w-full" mono sizes="(min-width: 1024px) 480px, 100vw" />
            </Parallax>
            <div className="dot-screen pointer-events-none absolute inset-0 opacity-35 mix-blend-multiply" style={{ '--dot-size': '8px' }} />
            <p className="absolute bottom-5 left-5 right-5 rounded-sm bg-paper px-4 py-3 text-[14px]">
              Teams from across Rwanda's corporate sector, one league.
            </p>
          </div>
        </div>

        <div className="flex flex-col lg:col-span-7 lg:pt-14">
          <WordReveal text={about.lead} className="text-[28px] leading-[1.25] md:text-[38px] md:leading-[1.18]" />
          <div className="mt-8 grid gap-5 text-[17px] text-ink/70 md:grid-cols-2">
            {about.body.map((p) => (
              <Reveal as="p" key={p.slice(0, 20)}>
                {p}
              </Reveal>
            ))}
          </div>

          <div id="mission" className="mt-12 grid gap-4 md:grid-cols-2">
            {[
              ['01', 'Our mission', mission, 'bg-mist text-ink'],
              ['02', 'Our vision', vision, 'bg-ink text-paper'],
            ].map(([n, title, text, cls], i) => (
              <Reveal key={n} delay={i * 0.1} className={`card-pad flex flex-col rounded-card ${cls}`}>
                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-12 place-items-center rounded-pill bg-accent text-[13px] text-night">{n}</span>
                  <span className="eyebrow opacity-70">{title}</span>
                </div>
                <p className="mt-6 text-[17px] leading-relaxed">{text}</p>
              </Reveal>
            ))}
          </div>
          <MoreLink to="/about" className="mt-8 self-start">
            More about {site.name}
          </MoreLink>
        </div>
      </div>
    </section>
  );
}
