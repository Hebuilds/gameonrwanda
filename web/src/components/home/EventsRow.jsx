// Events, design A: the six photo tiles.
import EventsGrid from '../EventsGrid.jsx';
import RowHead from './RowHead.jsx';

export default function EventsRow() {
  return (
    <section id="events" className="wrap cv-auto scroll-mt-28 pt-[var(--section-gap)]">
      <RowHead index="02" title="Events" note="Seasons, finals and community days" link="/events" linkLabel="All events" />
      <EventsGrid />
    </section>
  );
}
