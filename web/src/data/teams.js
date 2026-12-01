// The six RCL institutions named in the company profile.
// `strength` only drives the sample 2026 season generator (scripts/generate-season.mjs).

export const teams = [
  {
    id: 'bk',
    slug: 'bank-of-kigali',
    name: 'Bank of Kigali',
    short: 'Bank of Kigali',
    teamName: 'BK BBC',
    abbr: 'BK',
    sector: 'Banking',
    blurb: 'Champions of the Rwanda Corporate League in 2024 and 2025. Beat Equity in the 2024 final and REG in the 2025 final.',
    honours: [
      { season: 2025, place: 1 },
      { season: 2024, place: 1 },
    ],
    strength: 0.9,
  },
  {
    id: 'reg',
    slug: 'reg',
    name: 'Rwanda Energy Group',
    short: 'REG',
    teamName: 'REG BBC',
    abbr: 'REG',
    sector: 'Energy',
    blurb: 'Consistent in every RCL season, and runner-up in 2025.',
    honours: [{ season: 2025, place: 2 }],
    strength: 0.78,
  },
  {
    id: 'dgie',
    slug: 'immigration-dgie',
    name: 'Immigration (DGIE)',
    short: 'Immigration (DGIE)',
    teamName: 'DGIE BBC',
    abbr: 'DGIE',
    sector: 'Government',
    blurb: 'One of the biggest names in the RCL, finishing third in 2024 and again in 2025.',
    honours: [
      { season: 2025, place: 3 },
      { season: 2024, place: 3 },
    ],
    strength: 0.72,
  },
  {
    id: 'equity',
    slug: 'equity-bank',
    name: 'Equity Bank',
    short: 'Equity Bank',
    teamName: 'Equity BBC',
    abbr: 'EQB',
    sector: 'Banking',
    blurb: 'Runner-up in 2024 and a fixture near the top of the table, finishing fourth in 2025.',
    honours: [
      { season: 2025, place: 4 },
      { season: 2024, place: 2 },
    ],
    strength: 0.7,
  },
  {
    id: 'ihs',
    slug: 'ihs-rwanda',
    name: 'IHS Rwanda',
    short: 'IHS Rwanda',
    teamName: 'IHS BBC',
    abbr: 'IHS',
    sector: 'Telecom infrastructure',
    blurb: 'Among the best corporate citizens in the league, giving job opportunities to young athletes.',
    honours: [],
    strength: 0.58,
  },
  {
    id: 'rwandair',
    slug: 'rwandair',
    name: 'RwandAir',
    short: 'RwandAir',
    teamName: 'RwandAir BBC',
    abbr: 'RWA',
    sector: 'Aviation',
    blurb: 'Made its statement at the 2024 RCL inauguration as one of the leading companies in sport.',
    honours: [],
    strength: 0.55,
  },
];

export const teamById = Object.fromEntries(teams.map((t) => [t.id, t]));
export const teamBySlug = Object.fromEntries(teams.map((t) => [t.slug, t]));
