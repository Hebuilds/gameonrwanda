import { Button } from '../components/ui.jsx';
import { Lines } from '../components/motion.jsx';

/** Stand-in for pages built in later passes, and the 404. */
export default function Placeholder({ title, pass, notFound = false }) {
  return (
    <section className="wrap section min-h-[60vh]">
      <p className="eyebrow mb-6 text-ink/55">{notFound ? '404' : `Coming in pass ${pass}`}</p>
      <Lines as="h1" lines={[title]} className="display display-3xl" />
      <p className="mt-6 max-w-lg text-[17px] text-ink/70">
        {notFound
          ? "This page doesn't exist. The game is still on, though."
          : 'This page is part of the plan and gets built in the next pass. The home page shows where its content comes from.'}
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button to="/" arrow>
          Back to home
        </Button>
        <Button to="/standings" variant="secondary">
          Standings
        </Button>
      </div>
    </section>
  );
}
