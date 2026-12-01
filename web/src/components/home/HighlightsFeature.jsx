// Highlights, design B: the newest story big, with a serif headline and its summary,
// beside a grid of four. On phones the four become a sideways row under the lead.
import { Link } from 'react-router';
import { sortedNews } from '../../data/news.js';
import { fmtShortDate } from '../../lib/format.js';
import { Photo, Tag } from '../ui.jsx';
import { Reveal, Stagger, StaggerItem } from '../motion.jsx';
import RowHead from './RowHead.jsx';

const LABEL = { Matches: 'Recap', Community: 'Community', Announcements: 'News', Stats: 'Feature' };

export default function HighlightsFeature() {
  const [lead, ...rest] = sortedNews;
  const four = rest.slice(0, 4);
  return (
    <section className="cv-auto pt-[var(--section-gap)]">
      <div className="wrap">
        <RowHead index="05" title="Highlights" note="Recaps, features and stories" link="/news" linkLabel="All stories" />
        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Link to={`/news/${lead.slug}`} className="group block">
              <div className="spot relative aspect-[16/10] overflow-hidden rounded-card">
                <Photo k={lead.image} className="absolute inset-0" imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" sizes="(min-width: 1024px) 720px, 100vw" />
                <Tag tone="ink" className="absolute left-4 top-4 uppercase tracking-[0.08em]">
                  {LABEL[lead.category] ?? lead.category}
                </Tag>
              </div>
              <p className="mt-4 text-[13px] text-ink/55">{fmtShortDate(lead.date)}</p>
              <h3 className="headline-sm mt-2 text-[clamp(28px,3vw,46px)] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{lead.title}</h3>
              {lead.excerpt && <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-ink/65">{lead.excerpt}</p>}
            </Link>
          </Reveal>
          <Stagger className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:col-span-5 lg:content-start">
            {four.map((n) => (
              <StaggerItem key={n.slug} className="w-[240px] shrink-0 snap-start sm:w-auto">
                <Link to={`/news/${n.slug}`} className="group block">
                  <div className="spot relative aspect-[16/10] overflow-hidden rounded-md">
                    <Photo k={n.image} className="absolute inset-0" imgClassName="transition-transform duration-700 group-hover:scale-[1.04]" sizes="(min-width: 1024px) 260px, 240px" />
                  </div>
                  <p className="mt-2.5 text-[15px] leading-snug group-hover:underline group-hover:underline-offset-4">{n.title}</p>
                  <p className="mt-1 text-[12.5px] text-ink/55">
                    {LABEL[n.category] ?? n.category} · {fmtShortDate(n.date)}
                  </p>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
