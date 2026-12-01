/*
  Race for the semis, design B: steep.app's sticky tabs. A tab list on the left and a
  framed panel on the right (Standings · Leaders · Form · Schedule).
  On capable desktops the section pins and the tabs advance as you scroll through it,
  each with a thin ochre progress line; clicking a tab scrolls to it. Phones and lite
  mode get a plain tap-only segmented control, no pinning.
*/
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { Activity, CalendarDays, ChartColumn, ListOrdered } from 'lucide-react';
import { games, playerById, upcoming } from '../../data/league.js';
import { teams, teamById } from '../../data/teams.js';
import { playoffs2026 } from '../../data/events.js';
import { computeStandings, PLAYOFF_SPOTS } from '../../lib/standings.js';
import { aggregatePlayers, leaders } from '../../lib/leaders.js';
import { fmtAvg, fmtDay, fmtTime, fmtWeekday } from '../../lib/format.js';
import { isRich } from '../../lib/device.js';
import { useLenis, scrollToTarget } from '../SmoothScroll.jsx';
import StandingsTable from '../league/StandingsTable.jsx';
import { Crest } from '../league/Matchup.jsx';
import { MoreLink, SampleNote, Tag, cx } from '../ui.jsx';

const table = computeStandings(games, teams);
const stats = aggregatePlayers(games);

const TABS = [
  { id: 'standings', label: 'Standings', note: 'Top four reach the semi-finals', icon: ListOrdered },
  { id: 'leaders', label: 'Leaders', note: 'Points, rebounds and assists per game', icon: ChartColumn },
  { id: 'form', label: 'Form', note: 'Every team’s last five games', icon: Activity },
  { id: 'schedule', label: 'Schedule', note: 'The last round, then the playoffs', icon: CalendarDays },
];

const CATS = [
  { key: 'ppg', label: 'Points', unit: 'PPG' },
  { key: 'rpg', label: 'Rebounds', unit: 'RPG' },
  { key: 'apg', label: 'Assists', unit: 'APG' },
];

function Leaders() {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {CATS.map((c) => {
        const top = leaders(stats, c.key, { n: 3 });
        return (
          <div key={c.key} className="rounded-md bg-mist p-4">
            <p className="eyebrow text-ink/55">{c.label}</p>
            <ol className="mt-3 space-y-3">
              {top.map((s, i) => {
                const p = playerById[s.pid];
                return (
                  <li key={s.pid} className="flex items-end justify-between gap-3">
                    <Link to={`/players/${p.slug}`} className="min-w-0 hover:underline hover:underline-offset-4">
                      <span className="block truncate text-[15px]">
                        {i + 1}. {p.name}
                      </span>
                      <span className="text-[12px] text-ink/50">{teamById[p.team].short}</span>
                    </Link>
                    <span className={cx('display leading-none tnum', i === 0 ? 'text-[38px] text-accent' : 'text-[26px]')}>{fmtAvg(s[c.key])}</span>
                  </li>
                );
              })}
            </ol>
            <p className="mt-3 text-[11px] uppercase tracking-[0.12em] text-ink/45">{c.unit}</p>
          </div>
        );
      })}
    </div>
  );
}

function Form() {
  return (
    <ol className="divide-y divide-ink/8">
      {table.map((r, i) => (
        <li key={r.team.id} className={cx('flex items-center gap-4 py-3', i === PLAYOFF_SPOTS - 1 && 'border-b border-dashed !border-accent')}>
          <span className="w-4 text-ink/45 tnum">{i + 1}</span>
          <Crest team={r.team} size={30} ring={false} className="!bg-mist" />
          <span className="min-w-0 flex-1 truncate text-[15px]">{r.team.name}</span>
          <span className="flex gap-1.5" aria-label={`Last five: ${r.last5.join(' ')}`}>
            {r.last5.map((x, j) => (
              <span key={j} className={cx('grid size-7 place-items-center rounded-full text-[11px]', x === 'W' ? 'bg-accent text-night' : 'border border-ink/20 text-ink/55')}>
                {x}
              </span>
            ))}
          </span>
          <span className="hidden w-10 text-right text-[13px] text-ink/55 sm:block">{r.streak}</span>
        </li>
      ))}
    </ol>
  );
}

function Schedule() {
  const byDay = {};
  for (const g of upcoming) (byDay[g.date.slice(0, 10)] ??= []).push(g);
  return (
    <div className="space-y-5">
      {Object.entries(byDay).map(([day, list]) => (
        <div key={day}>
          <p className="eyebrow mb-2 text-ink/55">{fmtWeekday(day)}</p>
          <ul className="space-y-2">
            {list.map((g) => (
              <li key={g.id}>
                <Link to={`/games/${g.id}`} className="spot flex items-center gap-4 rounded-md bg-mist p-3 transition-colors hover:bg-stone">
                  <span className="w-12 text-[14px] tnum">{fmtTime(g.date)}</span>
                  <span className="flex flex-1 items-center gap-2 text-[15px]">
                    <Crest team={g.away} size={26} ring={false} className="!bg-paper" /> {teamById[g.away].short}
                    <span className="text-ink/40">v</span>
                    {teamById[g.home].short} <Crest team={g.home} size={26} ring={false} className="!bg-paper" />
                  </span>
                  <span className="hidden text-[13px] text-ink/55 sm:block">{g.venue}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {[
        ['Semi-finals', playoffs2026.semis],
        ['Final', playoffs2026.finals],
      ].map(([label, p]) => (
        <div key={label} className="flex items-center justify-between gap-4 rounded-md border border-dashed border-accent/60 p-3">
          <span className="text-[15px]">{label}</span>
          <span className="text-[14px] text-ink/60">
            {fmtDay(`${p.date}T12:00:00+02:00`)} · {p.times.join(' & ')} · {p.venue}
          </span>
        </div>
      ))}
    </div>
  );
}

function Panel({ id }) {
  if (id === 'standings') return <StandingsTable rows={table} />;
  if (id === 'leaders') return <Leaders />;
  if (id === 'form') return <Form />;
  return <Schedule />;
}

function TabProgress({ progress, i }) {
  const scaleX = useTransform(progress, [i / TABS.length, (i + 1) / TABS.length], [0, 1]);
  return <motion.span aria-hidden="true" className="absolute inset-x-3 bottom-1.5 h-[2px] origin-left rounded-pill bg-accent" style={{ scaleX }} />;
}

const STICK_QUERY = '(min-width: 1024px) and (min-height: 720px)';
const canStick = () => isRich() && window.matchMedia(STICK_QUERY).matches;

/**
 * Pinned mode only: follows the scroll through the section and reports the tab under it
 * (React state changes four times, not every frame). A separate component so phones,
 * where nothing pins, have no scroll tracking at all.
 */
function ScrollDriver({ target, onIndex, onProgress }) {
  const { scrollYProgress } = useScroll({ target, offset: ['start start', 'end end'] });
  useEffect(() => onProgress(scrollYProgress), [scrollYProgress, onProgress]);
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    onIndex(Math.min(TABS.length - 1, Math.max(0, Math.floor(v * TABS.length))));
  });
  return null;
}

export default function LeagueHubTabs() {
  const [sticky, setSticky] = useState(canStick);
  const [active, setActive] = useState(0);
  const [scrollYProgress, setProgress] = useState(null);
  const section = useRef(null);
  const lenis = useLenis();

  useEffect(() => {
    const m = window.matchMedia(STICK_QUERY);
    const on = () => setSticky(canStick());
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);

  const follow = useCallback((i) => setActive((a) => (a === i ? a : i)), []);

  const pick = (i) => {
    if (!sticky || !section.current) {
      setActive(i);
      return;
    }
    const el = section.current;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    scrollToTarget(lenis, top + ((i + 0.5) / TABS.length) * span);
  };

  const tab = TABS[active];

  return (
    <section ref={section} className={cx('relative', sticky ? 'h-[300vh]' : 'section')}>
      {sticky && <ScrollDriver target={section} onIndex={follow} onProgress={setProgress} />}
      <div className={cx(sticky && 'sticky top-0 flex h-[100svh] items-center pt-[var(--nav-space)]')}>
        <div className="mx-2 w-full rounded-card bg-fog py-12 md:mx-4 md:py-10">
          <div className="wrap grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-4">
              <p className="eyebrow text-ink/60">RCL 2026 · Regular season</p>
              <h2 className="headline-sm mt-4 text-[clamp(40px,4.4vw,76px)] leading-[0.95]">
                Race for <em>the semis</em>
              </h2>
              <p className="mt-4 max-w-sm text-[16px] text-ink/70">
                Six institutions, ten rounds, four places in the semi-finals. <Tag tone="line" className="ml-1 align-middle">Sample season</Tag>
              </p>
              <div role="tablist" aria-label="Race for the semis" className="no-scrollbar -mx-1 mt-7 flex gap-1.5 overflow-x-auto px-1 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
                {TABS.map((t, i) => {
                  const on = i === active;
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.id}
                      role="tab"
                      id={`hub-tab-${t.id}`}
                      aria-selected={on}
                      aria-controls="hub-panel"
                      onClick={() => pick(i)}
                      className={cx(
                        'relative flex shrink-0 items-center gap-3 rounded-none px-3 py-2.5 text-left transition-colors duration-300',
                        on ? 'bg-paper shadow-chip' : 'text-ink/60 hover:bg-ink/5 hover:text-ink'
                      )}
                    >
                      <Icon className="size-[18px] shrink-0" strokeWidth={1.8} aria-hidden="true" />
                      <span>
                        <span className="block text-[15px] leading-tight">{t.label}</span>
                        <span className={cx('hidden text-[13px] leading-snug lg:block', on ? 'text-ink/60' : 'text-ink/45')}>{t.note}</span>
                      </span>
                      {sticky && on && scrollYProgress && <TabProgress progress={scrollYProgress} i={i} />}
                    </button>
                  );
                })}
              </div>
              <MoreLink to="/rcl?season=2026" className="mt-7 hidden lg:inline-flex">
                Season page
              </MoreLink>
            </div>

            <div className="lg:col-span-8">
              <div className="rounded-card bg-paper p-2 shadow-float">
                <div className="flex items-center gap-3 px-3 pb-2 pt-1.5">
                  <span className="flex gap-1.5" aria-hidden="true">
                    <i className="size-2.5 rounded-full bg-accent" />
                    <i className="size-2.5 rounded-full bg-ink/12" />
                    <i className="size-2.5 rounded-full bg-ink/12" />
                  </span>
                  <p className="text-[13px] text-ink/60">RCL 2026 · {tab.label}</p>
                </div>
                <div id="hub-panel" role="tabpanel" aria-labelledby={`hub-tab-${tab.id}`} className="relative min-h-[400px] overflow-hidden rounded-none bg-paper p-3 md:p-5">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={tab.id}
                      initial={{ opacity: 0, transform: 'translateY(10px)' }}
                      animate={{ opacity: 1, transform: 'translateY(0px)' }}
                      exit={{ opacity: 0, transform: 'translateY(-6px)' }}
                      transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
                    >
                      <Panel id={tab.id} />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
                <MoreLink to="/rcl?season=2026#standings" className="lg:hidden">
                  Season page
                </MoreLink>
                <SampleNote />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
