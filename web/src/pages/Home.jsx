import { useVariant } from '../data/variants.js';
import HeroFrame from '../components/home/HeroFrame.jsx';
import HeroCentre from '../components/home/HeroCentre.jsx';
import HeroEditorial from '../components/home/HeroEditorial.jsx';
import LiveUpcoming from '../components/home/LiveUpcoming.jsx';
import LiveScoreboard from '../components/home/LiveScoreboard.jsx';
import EventsRow from '../components/home/EventsRow.jsx';
import EventsTimeline from '../components/home/EventsTimeline.jsx';
import LatestGames from '../components/home/LatestGames.jsx';
import LeagueHub from '../components/home/LeagueHub.jsx';
import LeagueHubTabs from '../components/home/LeagueHubTabs.jsx';
import Highlights from '../components/home/Highlights.jsx';
import HighlightsFeature from '../components/home/HighlightsFeature.jsx';
import Manifesto from '../components/home/Manifesto.jsx';
import TeamCloud from '../components/home/TeamCloud.jsx';
import BallBand from '../components/home/BallBand.jsx';

/*
  The index page, top to bottom (v3, 1 Dec 2026):
  hero (the league, and the game when there is one) → who we are → this week's games →
  the team cloud → events → latest results → the race for the semis → highlights →
  "GAME ON" and the invitation to enter → footer.
  Five sections have alternative designs (data/variants.js); "Design options" switches them.
  The company-profile chapters were cut from the home page on 30 Nov 2026 (Yves); their
  components stay in components/home/ for the About and Sport Saves Lives pages.
*/
export default function Home() {
  const hero = useVariant('hero');
  const live = useVariant('live');
  const events = useVariant('events');
  const hub = useVariant('hub');
  const highlights = useVariant('highlights');
  return (
    <>
      {hero === 'editorial' ? <HeroEditorial /> : hero === 'centre' ? <HeroCentre /> : <HeroFrame />}
      <Manifesto />
      {live === 'scoreboard' ? <LiveScoreboard /> : <LiveUpcoming />}
      <TeamCloud />
      {events === 'timeline' ? <EventsTimeline /> : <EventsRow />}
      <LatestGames />
      {hub === 'tabs' ? <LeagueHubTabs /> : <LeagueHub />}
      {highlights === 'feature' ? <HighlightsFeature /> : <Highlights />}
      <BallBand />
    </>
  );
}
