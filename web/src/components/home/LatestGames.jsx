import { useState } from 'react';
import { finals } from '../../data/league.js';
import { teams } from '../../data/teams.js';
import Rail, { Chips } from '../Rail.jsx';
import { MatchupCard } from '../league/GameCard.jsx';

const chipItems = [{ value: 'all', label: 'All teams' }, ...teams.map((t) => ({ value: t.id, label: t.short }))];

export default function LatestGames() {
  const [team, setTeam] = useState('all');
  const list = [...finals]
    .reverse()
    .filter((g) => team === 'all' || g.home === team || g.away === team)
    .slice(0, 12);

  return (
    <Rail
      className="cv-auto"
      index="03"
      title="Latest games"
      subtitle="Results and box scores"
      link="/rcl?season=2026#games"
      linkLabel="All games"
      chips={<Chips items={chipItems} value={team} onChange={setTeam} />}
    >
      {list.map((g) => (
        <MatchupCard key={g.id} game={g} />
      ))}
    </Rail>
  );
}
