import { useState } from 'react';
import { useNavigate } from 'react-router';
import { site } from '../../data/site.js';
import { Lines, Reveal } from '../motion.jsx';

/** Ochre call-to-action band. Hands the email to the contact page via router state (never the URL). */
export default function EnterTeam() {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    navigate('/contact#enter', { state: { email } });
  };

  return (
    <section className="wrap">
      <div className="card-pad overflow-hidden rounded-card bg-accent md:p-16" data-ink>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-ink/65">Entries for {site.leagueShort} {site.nextSeason}</p>
            <Lines lines={['Field a team', `in RCL ${site.nextSeason}.`]} className="display display-3xl mt-5" />
            <p className="mt-6 max-w-lg text-[17px] text-ink/80">
              Banks, telecoms, energy providers, government agencies: if your institution has players, there's a place for them in the league, and a cause behind every game.
            </p>
          </div>
          <Reveal className="lg:col-span-5">
            <form onSubmit={submit} className="flex flex-col gap-3">
              <label htmlFor="cta-email" className="text-[14px]">
                Work email
              </label>
              <div className="relative">
                <input
                  id="cta-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.rw"
                  className="h-16 w-full rounded-input border-[1.5px] border-ink bg-transparent pl-7 pr-40 text-[16px] placeholder:text-ink/50 focus:outline-none focus-visible:bg-paper/25"
                />
                <button type="submit" className="absolute right-2 top-2 h-12 rounded-pill bg-ink px-6 text-[15px] text-paper transition-colors hover:bg-paper hover:text-ink">
                  Enter a team
                </button>
              </div>
              <p className="text-[13px] text-ink/65">We'll follow up with the entry pack and season dates.</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
