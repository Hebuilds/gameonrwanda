import { Link } from 'react-router';
import { partners } from '../../data/partners.js';
import { Arrow } from '../ui.jsx';
import { Reveal } from '../motion.jsx';

/** Caldera-style partner strip: names set in type, split by dotted rules. */
export default function Partners() {
  return (
    <section className="wrap pb-[var(--section-gap)]">
      <Reveal className="card-pad rounded-card bg-mist">
        <p className="eyebrow mb-6 text-ink/55">Strategic partners</p>
        <div className="overflow-hidden">
          <ul className="-ml-[1.5px] -mt-[1.5px] grid grid-cols-2 md:grid-cols-4">
            {partners.map((p) => (
              <li key={p.name} className="border-l-[1.5px] border-t border-ink/10">
                <Link to={p.to} className="group block h-full px-5 py-5" title={p.role}>
                  <span className="display block text-[26px] leading-none transition-colors group-hover:text-accent">{p.name}</span>
                  <span className="mt-2 block text-[11px] uppercase tracking-[0.12em] text-ink/45">{p.role}</span>
                </Link>
              </li>
            ))}
            <li className="border-l-[1.5px] border-t border-ink/10">
              <Link to="/partners" className="group flex h-full items-center justify-between gap-3 px-5 py-5 text-[15px]">
                Become a partner
                <span className="grid size-10 place-items-center rounded-pill bg-accent transition-colors group-hover:bg-ink group-hover:text-paper">
                  <Arrow />
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
