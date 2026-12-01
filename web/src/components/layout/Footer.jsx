import { Link } from 'react-router';
import { footerNav } from '../../data/nav.js';
import { site, socials } from '../../data/site.js';
import { SampleNote } from '../ui.jsx';
import { Emblem, Wordmark } from '../brand/Logo.jsx';

export default function Footer() {
  return (
    <footer data-tone="dark" className="on-dark mt-[var(--section-gap)] overflow-hidden rounded-t-card bg-ink text-paper">
      <div className="wrap pt-16 md:pt-24">
        <p className="display display-hero text-paper" aria-hidden="true">
          Loyal to <span className="text-accent">the soil</span>
        </p>

        <div className="mt-14 grid gap-12 border-t border-paper/15 pt-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link to="/" aria-label="Game On Rwanda home" className="inline-flex items-center gap-5 text-paper">
              <Emblem withText tone="accent" className="size-24" />
              <Wordmark title="" className="h-16" />
            </Link>
            <p className="mt-6 max-w-sm text-[15px] text-paper/70">
              Game On Rwanda runs the {site.league}, using sport to keep Rwanda's workforce healthy, connected and giving back.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="inline-flex h-9 items-center rounded-pill border border-paper/30 px-4 text-[13px] transition-colors hover:bg-paper hover:text-ink">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {footerNav.map((col, i) => (
            <div key={col.title} className={i === 0 ? 'md:col-span-2 md:col-start-7' : 'md:col-span-2'}>
              <p className="eyebrow mb-4 text-paper/50">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map(([label, to]) => (
                  <li key={label}>
                    <Link to={to} className="text-[15px] text-paper/85 underline-offset-4 hover:text-paper hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-paper/15 py-8 text-[13px] text-paper/55 md:flex-row md:items-center md:justify-between">
          <span>© {site.currentSeason} {site.name} · {site.domain}</span>
          <SampleNote light />
          <span>Photos are stand-ins from Unsplash</span>
        </div>
      </div>
    </footer>
  );
}
