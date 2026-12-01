// "Events" in the Okapi sense: each RCL season is an event page, plus community events.
// Seasons link to /rcl?season=YYYY. Facts for 2024/2025 come from the company profile.

export const SEASONS = [2026, 2025, 2024];

export const seasonMeta = {
  2026: {
    season: 2026,
    status: 'In progress',
    title: 'Six institutions. One title.',
    dates: '26 Sep – 12 Dec 2026',
    venue: 'BK Arena & Kigali courts',
    sample: true,
  },
  2025: {
    season: 2025,
    status: 'Complete',
    title: 'Bank of Kigali, again.',
    dates: '2025 season',
    venue: 'Kigali',
    summary: 'BK beat REG in the final',
  },
  2024: {
    season: 2024,
    status: 'Complete',
    title: 'The first Rwanda Corporate League.',
    dates: 'Inaugural season',
    venue: 'Kigali',
    summary: 'BK beat Equity Bank in the final',
  },
};

// Playoff schedule for the sample 2026 season (top four after the regular season).
export const playoffs2026 = {
  semis: { date: '2026-12-05', venue: 'BK Arena', times: ['14:00', '16:00'] },
  finals: { date: '2026-12-12', venue: 'BK Arena', times: ['14:00', '16:00'] },
};

// The season timeline (home, Events design B), oldest first. `when` is the label on the
// line; `date` decides whether the dot is filled (past or now) or open (still to come).
export const timeline = [
  { key: 'rcl-2024', when: '2024', date: '2024-12-31', title: 'RCL 2024', line: 'The first Rwanda Corporate League. BK beat Equity Bank in the final.', to: '/rcl?season=2024', image: 'arenaNight' },
  { key: 'rcl-2025', when: '2025', date: '2025-12-31', title: 'RCL 2025', line: 'Bank of Kigali, again: BK beat REG in the final.', to: '/rcl?season=2025', image: 'trophy' },
  { key: 'back-to-school', when: '2026', date: '2026-09-01', title: '#BackToSchool', line: '141 kids back in school with Save the Children Rwanda.', to: '/sport-saves-lives#back-to-school', image: 'portraitDuo' },
  { key: 'rcl-2026', when: 'Sep – Dec 2026', date: '2026-09-26', title: 'RCL 2026', line: 'Six institutions, ten rounds. Wheelchair basketball at every half-time.', to: '/rcl?season=2026', image: 'courtWide', now: true },
  { key: 'semis', when: '5 Dec 2026', date: '2026-12-05', title: 'Semi-finals', line: 'The top four at BK Arena, 14:00 and 16:00.', to: '/rcl?season=2026#playoffs', image: 'arenaPacked' },
  { key: 'final', when: '12 Dec 2026', date: '2026-12-12', title: 'The final', line: 'BK Arena. Who lifts the 2026 trophy?', to: '/rcl?season=2026#playoffs', image: 'trophyPlaque' },
  { key: 'rcl-2027', when: '2027', date: '2027-09-01', title: 'RCL 2027', line: 'Entries are open: field a team for next season.', to: '/contact#enter', image: 'huddleHands' },
];

export const events = [
  { key: 'rcl-2026', title: 'RCL 2026', status: 'In progress', place: 'Kigali', line: 'Regular season · Round 10 today', to: '/rcl?season=2026', image: 'courtWide' },
  { key: 'rcl-2025', title: 'RCL 2025', status: 'Complete', place: 'Kigali', line: 'Champions: Bank of Kigali', to: '/rcl?season=2025', image: 'trophy' },
  { key: 'rcl-2024', title: 'RCL 2024', status: 'Complete', place: 'Kigali', line: 'Inaugural season · BK beat Equity', to: '/rcl?season=2024', image: 'arenaNight' },
  { key: 'back-to-school', title: '#BackToSchool', status: 'Community', place: 'Save the Children Rwanda', line: '141 kids back in school', to: '/sport-saves-lives#back-to-school', image: 'portraitDuo' },
  { key: 'wheelchair', title: 'Wheelchair showcase', status: 'Inclusion', place: 'RCL half-time', line: 'On every game day', to: '/sport-saves-lives#inclusion', image: 'inclusionOutdoor' },
  { key: 'busanza', title: 'Busanza youth programme', status: 'Community', place: 'Rwanco village', line: '300+ kids engaged', to: '/sport-saves-lives#busanza', image: 'communityStreet' },
];
