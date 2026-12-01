import { expansion } from '../../data/site.js';
import { MoreLink } from '../ui.jsx';
import { Lines, Stagger, StaggerItem } from '../motion.jsx';

export default function Expansion() {
  return (
    <section id="expansion" className="wrap section">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-5 text-ink/60">Expansion plan</p>
          <Lines lines={['Next stop,', <span key="k" className="text-accent">Kenya.</span>]} className="display display-3xl" />
          <p className="mt-6 max-w-md text-[17px] text-ink/70">
            The Rwanda Corporate League was built to travel. Here is where it goes next.
          </p>
          <MoreLink to="/about#expansion" className="mt-6">
            The full plan
          </MoreLink>
        </div>
        <Stagger className="grid border-t border-ink/10 lg:col-span-7 lg:grid-cols-3 lg:border-t-0">
          {expansion.map((e, i) => (
            <StaggerItem
              key={e.n}
              className={`border-b border-ink/10 py-8 lg:border-b-0 lg:px-6 lg:py-2 ${i ? 'lg:border-l-[1.5px]' : 'lg:pl-0'}`}
            >
              <p className="display text-[72px] leading-none text-accent">{e.n}</p>
              <h3 className="display display-sm mt-6">{e.title}</h3>
              <p className="mt-3 text-[15.5px] text-ink/70">{e.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
