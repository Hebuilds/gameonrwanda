import EventsGrid from '../components/EventsGrid.jsx';
import { Lines } from '../components/motion.jsx';

export default function Events() {
  return (
    <section className="wrap section">
      <p className="eyebrow mb-5 text-ink/60">Game On Rwanda</p>
      <Lines as="h1" lines={['Events']} className="display display-3xl" immediate />
      <p className="mt-5 max-w-xl text-[17px] text-ink/70">
        Every Rwanda Corporate League season, plus the community days and showcases around them.
      </p>
      <EventsGrid className="mt-12" />
    </section>
  );
}
