// The company profile lists the six RCL institutions as "Our Strategic Partners".
// Save the Children Rwanda is the named collaborator for #BackToSchool.
// Names are set in type; we never reproduce partner logos.
import { teams } from './teams.js';

export const partners = [
  ...teams.map((t) => ({ name: t.name, role: 'League institution', abbr: t.abbr, to: `/teams/${t.slug}` })),
  { name: 'Save the Children Rwanda', role: 'Community partner · #BackToSchool', abbr: 'STC', to: '/sport-saves-lives#back-to-school' },
];
