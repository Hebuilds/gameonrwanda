// Real facts about Game On Rwanda, taken from the company profile (docs/BRIEF.md).
// Wording is lightly edited for the web; numbers are unchanged.

export const site = {
  name: 'Game On Rwanda',
  league: 'Rwanda Corporate League',
  leagueShort: 'RCL',
  tagline: 'Loyal To The Soil',
  initiative: 'Sport Saves Lives',
  domain: 'gameonrwanda.com',
  url: 'https://www.gameonrwanda.com',
  currentSeason: 2026,
  nextSeason: 2027,
};

export const about = {
  lead: 'Game On is a purpose-led sports management organisation transforming corporate culture through structured, high-impact tournaments.',
  body: [
    'We use the power of sport to improve employee wellness, raise mental health awareness and strengthen the networks between companies across Rwanda.',
    'Through our flagship initiative, Sport Saves Lives, we bring leading institutions together, from banks and telecoms to energy providers and government agencies, in a sporting environment that blends competition, wellness advocacy and teamwork.',
  ],
};

export const mission =
  'To use the power of sport to promote employee wellness, support mental health awareness and strengthen collaboration among companies, creating healthier corporate communities and a more productive workforce in Rwanda.';

export const vision =
  "To become Rwanda's leading sports management and corporate wellness platform, using sport as a transformative tool to inspire healthier lifestyles, strengthen workplace culture and drive social impact across Africa.";

export const pillars = [
  {
    key: 'inclusivity',
    title: 'Inclusivity & Empowerment',
    text: 'Equal participation for people with disabilities, so that everyone has a chance to be part of the game.',
  },
  {
    key: 'wellness',
    title: 'Corporate Wellness',
    text: 'A platform that gets employees moving, looks after their physical and mental health and builds healthier habits.',
  },
  {
    key: 'collaboration',
    title: 'Collaboration & Networking',
    text: 'A hub where organisations meet, share experience and build stronger partnerships through teamwork and competition.',
  },
];

// Headline numbers. `value` drives the count-up; `suffix` is appended.
export const numbers = [
  { value: 6, suffix: '', label: 'Institutions on court', note: 'Banks, energy, aviation, government and telecom infrastructure' },
  { value: 2, suffix: '', label: 'Seasons played', note: 'RCL 2024 and RCL 2025' },
  { value: 300, suffix: '+', label: 'Kids in our youth programme', note: 'Busanza, Rwanco village' },
  { value: 141, suffix: '', label: 'Kids back in school', note: '#BackToSchool with Save the Children Rwanda, 2026' },
  { value: 7300, suffix: '', label: 'People reached on social', note: 'Learning about physical and mental wellness through sport' },
];

export const programmes = [
  {
    key: 'back-to-school',
    title: '#BackToSchool',
    partner: 'Save the Children Rwanda',
    figure: '141',
    figureLabel: 'kids back in school in 2026',
    text: 'Our collaboration event with Save the Children Rwanda put 141 children back in the classroom this year, with kits, mentoring and a day on court.',
    image: 'portraitDuo',
  },
  {
    key: 'busanza',
    title: 'Busanza Youth Programme',
    partner: 'Rwanco village, Busanza',
    figure: '300+',
    figureLabel: 'kids engaged',
    text: 'More than 300 kids in Busanza have come through the programme, learning the game and learning how drugs affect mental health.',
    image: 'communityStreet',
  },
  {
    key: 'inclusion',
    title: 'Wheelchair Basketball',
    partner: 'RCL half-time showcase',
    figure: 'Half-time',
    figureLabel: 'showcase at RCL games',
    text: 'Wheelchair basketball takes the floor at RCL half-time, part of our push to open sport to people with disabilities. Amputee football is next.',
    image: 'inclusionKids',
  },
];

export const expansion = [
  {
    n: '01',
    title: 'Regional expansion',
    text: 'Take the Rwanda Corporate League model to other East African countries, starting with Kenya, and set up cross-border corporate tournaments.',
  },
  {
    n: '02',
    title: 'More sports, more people',
    text: 'Add disciplines that include people with disabilities, such as wheelchair basketball and amputee football.',
  },
  {
    n: '03',
    title: 'Community development',
    text: 'Partner with schools and youth academies, and launch CSR programmes that pair corporate players with underprivileged communities through mentorship and sports clinics.',
  },
];

export const recognition = [
  { title: 'Awards ceremony', text: 'We partner with sport pioneers to honour the season at our awards night.' },
  { title: 'The best of the best', text: 'Champions, finalists and standout performers get the recognition they earned.' },
  { title: 'Individual statistics', text: 'Every game is tracked, so outstanding individual seasons are on the record.' },
];

export const ambassador = {
  role: 'Game On Rwanda ambassador',
  // Name is cut off in the company profile image. Confirm before launch.
  name: 'Rwanda National Team captain',
  note: 'Name to confirm with Game On Rwanda.',
};

// Social handles are not in the profile yet; links stay as placeholders.
export const socials = [
  { label: 'Instagram', href: '#' },
  { label: 'X', href: '#' },
  { label: 'YouTube', href: '#' },
  { label: 'LinkedIn', href: '#' },
];
