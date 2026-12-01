import { Link } from 'react-router';
import { sortedNews } from '../../data/news.js';
import { fmtShortDate } from '../../lib/format.js';
import Rail from '../Rail.jsx';
import { Photo, Tag } from '../ui.jsx';

const LABEL = { Matches: 'Recap', Community: 'Community', Announcements: 'News', Stats: 'Feature' };

export default function Highlights() {
  return (
    <Rail index="05" title="Highlights" subtitle="Recaps, features and stories" link="/news" linkLabel="All stories" className="cv-auto">
      {sortedNews.map((n) => (
        <Link key={n.slug} to={`/news/${n.slug}`} className="group block w-[280px] shrink-0 snap-start md:w-[320px]">
          <div className="relative aspect-[16/9] overflow-hidden rounded-md">
            <Photo k={n.image} className="absolute inset-0" imgClassName="transition-transform duration-700 group-hover:scale-[1.04]" sizes="320px" />
            <Tag tone="ink" className="absolute left-3 top-3 uppercase tracking-[0.08em]">
              {LABEL[n.category] ?? n.category}
            </Tag>
          </div>
          <p className="mt-3 text-[16px] leading-snug group-hover:underline group-hover:underline-offset-4">{n.title}</p>
          <p className="mt-1 text-[13px] text-ink/55">{fmtShortDate(n.date)}</p>
        </Link>
      ))}
    </Rail>
  );
}
