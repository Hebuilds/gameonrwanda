// The header every home section shares (v3): a hairline with the ball mark and a number,
// then a tall Anton title whose last word is drawn as an outline on its own line, with
// the link and any controls beside it.
import { Reveal } from '../motion.jsx';
import { BallMark, MoreLink } from '../ui.jsx';

/** "Race for the semis" → ["Race for the", "semis"]. One word stays whole. */
export function splitTitle(title) {
  const at = title.lastIndexOf(' ');
  return at < 0 ? [title, ''] : [title.slice(0, at), title.slice(at + 1)];
}

export default function RowHead({ index, title, note, link, linkLabel, children }) {
  const [head, tail] = splitTitle(title);
  return (
    <Reveal className="mb-8 md:mb-12">
      <div className="flex items-center justify-between gap-4 border-t border-ink/12 pt-3 text-[12px] font-medium tracking-[0.02em]">
        <span className="flex items-center gap-2.5">
          <BallMark className="size-5" />
          {index && <span className="tnum">{index}</span>}
        </span>
        {note && <span className="text-right text-ink/55">{note}</span>}
      </div>
      <div className="mt-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-5 md:mt-12">
        <h2 className="headline-md">
          {head}
          {tail && <em className="block">{tail}</em>}
        </h2>
        {(link || children) && (
          <div className="flex items-center gap-3 pb-1">
            {link && <MoreLink to={link}>{linkLabel}</MoreLink>}
            {children}
          </div>
        )}
      </div>
    </Reveal>
  );
}
