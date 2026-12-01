// Real RCL results from the company profile. Do not edit numbers without a source.

export const seasons = [
  {
    season: 2025,
    champion: 'bk',
    final: { winner: 'bk', loser: 'reg' },
    podium: ['bk', 'reg', 'dgie', 'equity'],
    leaders: {
      points: [
        { name: 'Isezerano Enock', team: 'reg', value: 148 },
        { name: 'Shyaka Olivier', team: 'bk', value: 107 },
        { name: 'Icyishatse Herve', team: 'bk', value: 93 },
      ],
      assists: [
        { name: 'Jonathan Inkindi', team: 'dgie', value: 21 },
        { name: 'Bayisenge Jean de Dieu', team: 'ihs', value: 16 },
        { name: 'Niyungeko Jean de Dieu', team: 'equity', value: 15 },
      ],
    },
  },
  {
    season: 2024,
    champion: 'bk',
    final: { winner: 'bk', loser: 'equity' },
    podium: ['bk', 'equity', 'dgie'],
    note: 'Inaugural season. RwandAir made its statement at the opening night.',
    leaders: null,
  },
];

export const placeLabel = (n) => ['Champions', 'Runner-up', 'Third', 'Fourth'][n - 1] ?? `${n}th`;
