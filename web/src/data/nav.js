// Site navigation, grouped the way Okapi Sports Network groups theirs
// (Home · the league with its sections · Events · Live), drawn as poulo.site's
// glass pill of icons. `match` lists the paths that light an item up.
import {
  House,
  Trophy,
  Ticket,
  Newspaper,
  HeartHandshake,
  Info,
  CalendarRange,
  CalendarDays,
  ListOrdered,
  Route,
  Shield,
  Users,
  ChartColumn,
  History,
  Activity,
  Accessibility,
  Sprout,
  Backpack,
  Building2,
  Target,
  Map as MapIcon,
  Handshake,
  Mail,
} from 'lucide-react';
import { liveGames } from './league.js';

export const liveLink = liveGames.length ? `/games/${liveGames[0].id}` : '/rcl?season=2026#games';

export const mainNav = [
  { label: 'Home', to: '/', icon: House, match: ['/'] },
  {
    label: 'RCL',
    to: '/rcl',
    icon: Trophy,
    match: ['/rcl', '/games', '/standings', '/stats', '/teams', '/players', '/history'],
    eyebrow: 'Rwanda Corporate League',
    footnote: 'Season 2026 · Saturdays in Kigali',
    all: { label: 'Open the season page', to: '/rcl?season=2026' },
    menu: [
      { label: 'RCL 2026', to: '/rcl?season=2026', note: 'The season page', icon: CalendarRange },
      { label: 'Games & results', to: '/rcl?season=2026#games', note: 'By date, with box scores', icon: CalendarDays },
      { label: 'Standings', to: '/rcl?season=2026#standings', note: 'FIBA points table', icon: ListOrdered },
      { label: 'Road to the final', to: '/rcl?season=2026#playoffs', note: 'Semi-finals and final', icon: Route },
      { label: 'Teams', to: '/teams', note: 'The six institutions', icon: Shield },
      { label: 'Players', to: '/players', note: 'Every registered player', icon: Users },
      { label: 'Stats', to: '/stats', note: 'Leaders and tables', icon: ChartColumn },
      { label: 'Past seasons', to: '/rcl?season=2025', note: '2025 and 2024', icon: History },
    ],
  },
  { label: 'Events', to: '/events', icon: Ticket, match: ['/events'] },
  { label: 'News', to: '/news', icon: Newspaper, match: ['/news', '/media'] },
  {
    label: 'Sport Saves Lives',
    to: '/sport-saves-lives',
    icon: HeartHandshake,
    match: ['/sport-saves-lives'],
    eyebrow: 'Our cause',
    footnote: 'Sport for wellness, inclusion and youth',
    all: { label: 'Read the cause', to: '/sport-saves-lives' },
    menu: [
      { label: 'The cause', to: '/sport-saves-lives', note: 'Why we play', icon: HeartHandshake },
      { label: 'Corporate wellness', to: '/sport-saves-lives#wellness', note: 'Healthier workplaces', icon: Activity },
      { label: 'Inclusion', to: '/sport-saves-lives#inclusion', note: 'Wheelchair basketball', icon: Accessibility },
      { label: 'Youth programme', to: '/sport-saves-lives#busanza', note: 'Busanza, 300+ kids', icon: Sprout },
      { label: '#BackToSchool', to: '/sport-saves-lives#back-to-school', note: '141 kids back in school', icon: Backpack },
    ],
  },
  {
    label: 'About',
    to: '/about',
    icon: Info,
    match: ['/about', '/partners', '/contact'],
    eyebrow: 'Game On Rwanda',
    footnote: 'Kigali, Rwanda · gameonrwanda.com',
    all: { label: 'About us', to: '/about' },
    menu: [
      { label: 'Who we are', to: '/about', note: 'Game On Rwanda', icon: Building2 },
      { label: 'Mission & vision', to: '/about#mission', note: 'What we stand for', icon: Target },
      { label: 'Expansion plan', to: '/about#expansion', note: 'Kenya first', icon: MapIcon },
      { label: 'Partners', to: '/partners', note: 'Who we work with', icon: Handshake },
      { label: 'Contact', to: '/contact', note: 'Talk to us', icon: Mail },
    ],
  },
];

/** The main-nav item a pathname belongs to. */
export function navItemFor(pathname) {
  if (pathname === '/') return mainNav[0];
  return mainNav.find((item) => item.to !== '/' && item.match.some((m) => m !== '/' && (pathname === m || pathname.startsWith(`${m}/`)))) ?? null;
}

export const footerNav = [
  { title: 'RCL', links: [['RCL 2026', '/rcl?season=2026'], ['Games & results', '/rcl?season=2026#games'], ['Standings', '/rcl?season=2026#standings'], ['Teams', '/teams'], ['Players', '/players'], ['Past seasons', '/rcl?season=2025']] },
  { title: 'Sport Saves Lives', links: [['The cause', '/sport-saves-lives'], ['Inclusion', '/sport-saves-lives#inclusion'], ['Youth programme', '/sport-saves-lives#busanza'], ['#BackToSchool', '/sport-saves-lives#back-to-school']] },
  { title: 'Game On', links: [['Events', '/events'], ['News', '/news'], ['About', '/about'], ['Partners', '/partners'], ['Contact', '/contact'], ['Enter a team', '/contact#enter']] },
];
