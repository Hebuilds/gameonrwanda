import { about, pillars } from '../../data/site.js';
import { media } from '../../data/media.js';
import { Button } from '../ui.jsx';
import { Lines, Parallax, Reveal, Stagger, StaggerItem } from '../motion.jsx';

export default function SportSavesLives() {
  return (
    <section className="wrap section">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="eyebrow mb-5 text-ink/60">Our flagship initiative</p>
          <Lines
            lines={['Sport saves', <span key="l" className="text-accent">lives.</span>]}
            className="display text-[clamp(72px,12vw,168px)] leading-[0.92]"
          />
        </div>
        <Reveal className="flex flex-col justify-end lg:col-span-4">
          <p className="text-[18px] leading-relaxed text-ink/75">{about.body[1]}</p>
          <Button to="/sport-saves-lives" variant="secondary" className="mt-6 self-start" arrow>
            Inside the initiative
          </Button>
        </Reveal>
      </div>

      <Stagger className="mt-14 grid gap-4 md:grid-cols-3">
        {pillars.map((p, i) => (
          <StaggerItem key={p.key} className="lift card-pad flex flex-col rounded-card bg-mist">
            <span className="grid h-9 w-14 place-items-center rounded-pill bg-accent text-[14px] text-night">0{i + 1}</span>
            <div className="mt-14">
              <h3 className="display display-sm">{p.title}</h3>
              <p className="mt-3 text-[16px] text-ink/70">{p.text}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal data-tone="dark" className="mt-4 grid overflow-hidden rounded-card bg-ink text-paper md:grid-cols-2">
        <div className="relative min-h-[300px] md:min-h-[420px]">
          <Parallax className="absolute -inset-y-12 inset-x-0" distance={90}>
            <img src={media.inclusionHalftone.src} alt="" aria-hidden="true" loading="lazy" className="h-full w-full object-cover" />
          </Parallax>
        </div>
        <div className="card-pad flex flex-col justify-center md:p-14">
          <p className="eyebrow text-paper/55">Inclusion</p>
          <h3 className="display display-lg mt-4">Wheelchair basketball at half-time</h3>
          <p className="mt-5 max-w-md text-[17px] text-paper/70">
            Every RCL game day hands the floor to wheelchair basketball players at half-time. Next on our list: amputee football, so more people get to be part of the game.
          </p>
          <Button to="/sport-saves-lives#inclusion" variant="outline-light" className="mt-8 self-start" arrow>
            Inclusion programme
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
