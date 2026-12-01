// News stories. Stories about 2024/2025 and the programmes use real facts from the profile;
// 2026 match stories describe the illustrative sample season.

export const categories = ['All', 'Matches', 'Community', 'Announcements', 'Stats'];

export const news = [
  {
    slug: 'bk-reg-final-rematch',
    title: 'BK v REG: the 2025 final, replayed with first place on the line',
    category: 'Matches',
    date: '2026-11-27',
    image: 'dunkDark',
    game: 'rcl26-r10-g1',
    featured: true,
    excerpt: 'Unbeaten Bank of Kigali meet REG at BK Arena in Round 10. Last time these two met with this much at stake, BK lifted the trophy.',
    body: [
      'The last regular-season Saturday of RCL 2026 opens with the game everyone circled in September. Bank of Kigali arrive unbeaten; REG have lost once, and only to BK.',
      'The two met in the 2025 final, where BK completed back-to-back titles. REG have been the most consistent side in the league since, and a win today would pull them level at the top going into the semi-finals.',
      'Tip-off is 14:00 at BK Arena. DGIE face Equity at 16:00, and RwandAir play IHS Rwanda at 18:00 to close the round.',
    ],
  },
  {
    slug: 'round-9-recap',
    title: 'Round 9: REG hold off Equity, BK roll on',
    category: 'Matches',
    date: '2026-11-21',
    image: 'drive',
    game: 'rcl26-r09-g1',
    excerpt: 'Gerard Kabera scored 19 as REG beat Equity 69-61. BK won 82-68 at IHS, and DGIE beat RwandAir 80-68.',
    body: [
      'REG kept pace at the top with a 69-61 win over Equity Bank. Gerard Kabera led all scorers with 19 points and was named Player of the Game, and a 21-point fourth quarter closed it out.',
      'Bank of Kigali scored at least 19 in every quarter on the way to an 82-68 win over IHS Rwanda. Emmanuel Nkurunziza had 16 points.',
      'DGIE beat RwandAir 80-68 behind a 24-point second quarter to stay in the playoff race.',
    ],
  },
  {
    slug: 'back-to-school-141',
    title: '#BackToSchool: 141 kids back in the classroom',
    category: 'Community',
    date: '2026-09-12',
    image: 'portraitDuo',
    excerpt: 'Our collaboration with Save the Children Rwanda put 141 children back in school this year.',
    body: [
      'Sport Saves Lives is about more than the league table. This year our #BackToSchool event with Save the Children Rwanda helped 141 children return to the classroom.',
      'Every child left with school supplies and an afternoon on court with RCL players, who stayed on to coach, talk and listen.',
      'It is the kind of day the league exists for: companies, players and communities on the same side.',
    ],
  },
  {
    slug: 'wheelchair-basketball-half-time',
    title: 'Wheelchair basketball takes over half-time',
    category: 'Community',
    date: '2026-10-10',
    image: 'inclusionKids',
    excerpt: 'Wheelchair basketball has become a fixture of RCL game days, and amputee football is next.',
    body: [
      'Inclusivity is one of the three pillars of our impact. At RCL games, the half-time break belongs to wheelchair basketball players, who show the crowd a game that is every bit as fast and physical.',
      'The showcase is the first step in our plan to bring more disciplines for people with disabilities into the Game On family. Amputee football is next on the list.',
    ],
  },
  {
    slug: 'busanza-youth-programme',
    title: 'Busanza youth programme passes 300 kids',
    category: 'Community',
    date: '2026-08-22',
    image: 'communityStreet',
    excerpt: 'More than 300 kids in Busanza, Rwanco village, have learned the game, and how drugs affect mental health.',
    body: [
      'Our youth programme in Busanza, Rwanco village, has now engaged more than 300 kids.',
      'Sessions mix basketball with honest conversations about drugs and their effect on mental health, led by coaches and corporate players who volunteer their time.',
      'We intend to grow the programme by partnering with schools and youth academies across Kigali.',
    ],
  },
  {
    slug: 'bk-back-to-back',
    title: 'Looking back: how BK went back to back',
    category: 'Stats',
    date: '2026-09-19',
    image: 'trophy',
    excerpt: 'Bank of Kigali won the inaugural RCL in 2024 and defended it in 2025. A look at the two finals.',
    body: [
      'Bank of Kigali have won every Rwanda Corporate League so far. In 2024 they beat Equity Bank in the inaugural final; in 2025 they beat REG.',
      'Immigration (DGIE) finished third both years, the most consistent podium record outside BK. Equity, runners-up in 2024, finished fourth in 2025.',
      'Two of the three top scorers of 2025 wore BK colours: Shyaka Olivier with 107 points and Icyishatse Herve with 93.',
    ],
  },
  {
    slug: '2025-in-numbers',
    title: "2025 in numbers: Isezerano's 148 points led the league",
    category: 'Stats',
    date: '2026-09-05',
    image: 'portraitJersey',
    excerpt: "REG's Isezerano Enock topped the 2025 scoring chart. DGIE's Jonathan Inkindi led in assists.",
    body: [
      "REG's Isezerano Enock finished RCL 2025 as the league's top scorer with 148 points, ahead of BK's Shyaka Olivier (107) and Icyishatse Herve (93).",
      "Jonathan Inkindi of DGIE ran the assist chart with 21, followed by IHS Rwanda's Bayisenge Jean de Dieu (16) and Equity's Niyungeko Jean de Dieu (15).",
      'We track individual statistics for every game, so outstanding seasons get the recognition they deserve at our awards ceremony.',
    ],
  },
  {
    slug: 'next-stop-kenya',
    title: 'Next stop, Kenya: the RCL model goes regional',
    category: 'Announcements',
    date: '2026-10-30',
    image: 'arenaNight',
    excerpt: 'Our expansion plan starts with Kenya, then cross-border corporate tournaments across East Africa.',
    body: [
      'The Rwanda Corporate League was built to be copied. Our expansion plan takes the model to other East African countries, beginning with Kenya.',
      'The goal is cross-border corporate tournaments that build regional connections between companies, the same way the RCL has in Kigali.',
      'At home, we will keep adding sports, including wheelchair basketball and amputee football, and keep growing our work with schools and youth academies.',
    ],
  },
];

export const newsBySlug = Object.fromEntries(news.map((n) => [n.slug, n]));
export const sortedNews = [...news].sort((a, b) => b.date.localeCompare(a.date));
