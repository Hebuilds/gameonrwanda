// Every image on the site goes through this file.
// Stand-in Unsplash photos for now (credits: public/img/stock/CREDITS.md).
// To use real RCL photography, change the paths here only.

const stock = (file, alt, pos = 'center') => ({
  src: `/img/stock/${file}.webp`,
  sm: `/img/stock/${file}-sm.webp`,
  alt,
  pos,
});

export const media = {
  heroPhoto: stock('action-dunk-outdoor', 'A player rises for a dunk on an outdoor court', '50% 40%'),
  heroHalftone: { src: '/img/halftone/hero.webp', alt: '' },
  championsHalftone: { src: '/img/halftone/champions.webp', alt: '' },
  inclusionHalftone: { src: '/img/halftone/inclusion.webp', alt: '' },

  dunkDark: stock('action-dunk-dark-gym', 'A player dunks in a dark gym'),
  dunkCrowd: stock('action-dunk-crowd', 'A player dunks in front of a crowd', '50% 30%'),
  dunkGym: stock('action-dunk-gym', 'A dunk seen from under the basket'),
  dunkSpotlight: stock('hero-dunk-spotlight', 'A player hangs on the rim under the lights'),
  rebound: stock('action-rebound', 'Players battle for a rebound under the basket'),
  drive: stock('action-drive', 'A guard drives past a defender'),
  postUp: stock('action-post-up', 'A forward backs down a defender'),
  dribbleNight: stock('action-dribble-night', 'A player dribbles under the lights at night'),
  layupBlur: stock('action-layup-blur', 'A layup in motion'),
  courtWide: stock('action-court-wide', 'A full-court view of a game in progress'),
  monoGym: stock('action-mono-gym', 'A game in a busy gym, in black and white'),

  arenaPacked: stock('arena-packed', 'A packed arena during a game'),
  arenaNight: stock('arena-night', 'An arena at night with the court lit'),
  arenaCourt: stock('arena-court', 'An indoor court before tip-off'),

  huddleHands: stock('team-huddle-hands', 'A team huddles with hands raised'),
  huddleGame: stock('team-huddle-game', 'Players huddle during a game'),
  coachTalk: stock('team-coach-talk', 'A coach talks to his players'),
  timeout: stock('team-timeout', 'A team listens to the coaches in a timeout'),
  lineup: stock('team-lineup', 'A team lines up on court'),
  gathering: stock('team-gathering', 'Players gather at centre court'),

  trophy: stock('trophy-celebration', 'A team celebrates with the championship trophy'),
  trophyPlaque: stock('trophy-plaque', 'Players lift the winners plaque'),

  portraitCourt: stock('portrait-court-outdoor', 'A player holds a ball on an outdoor court', '50% 30%'),
  portraitJersey: stock('portrait-jersey-back', 'A player in a number six jersey', '50% 25%'),
  portraitDuo: stock('portrait-duo', 'Two players hold basketballs', '50% 30%'),
  portraitDribble: stock('portrait-dribble', 'A player dribbles on an outdoor court'),

  communityStreet: stock('community-street', 'Kids play basketball in the street'),
  communityKids: stock('community-kids-gym', 'Children play basketball in a gym'),
  communityOutdoor: stock('community-outdoor-court', 'A pickup game on an outdoor court'),

  inclusionKids: stock('inclusion-wheelchair-kids', 'A young wheelchair basketball player shoots'),
  inclusionOutdoor: stock('inclusion-wheelchair-outdoor', 'Wheelchair basketball players compete outdoors'),
  inclusionPortrait: stock('inclusion-wheelchair-portrait', 'A wheelchair basketball player holds a ball'),

  ballNet: stock('detail-ball-net', 'A ball drops through the net'),
  ballFloor: stock('detail-ball-floor', 'A ball rests on a gym floor'),
  emptyCourt: stock('detail-empty-court', 'An empty indoor court'),
};

// Rotating pools used by generated content (news, game cards, gallery).
export const actionPool = ['dunkCrowd', 'rebound', 'drive', 'postUp', 'dribbleNight', 'courtWide', 'dunkGym', 'layupBlur', 'monoGym', 'dunkDark'];
export const portraitPool = ['portraitCourt', 'portraitJersey', 'portraitDuo', 'portraitDribble'];
