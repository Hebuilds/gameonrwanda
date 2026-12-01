// "Design options": a small glass pill (bottom left) for comparing the alternative designs
// on the real site. Only shown with ?review=1 (or in dev); visitors never see it.
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Layers, Link2, Sparkles, X } from 'lucide-react';
import { VARIANTS, setVariant, shareLink, useVariant, reviewMode } from '../data/variants.js';
import { FX_OFF } from '../data/effects.js';
import { cx } from './ui.jsx';

function Row({ k }) {
  const v = VARIANTS[k];
  const value = useVariant(k);
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <span className="text-[14px]">{v.label}</span>
      <span className="flex rounded-pill bg-ink/6 p-0.5" role="radiogroup" aria-label={v.label}>
        {v.options.map((o) => {
          const on = o.id === value;
          return (
            <button
              key={o.id}
              role="radio"
              aria-checked={on}
              onClick={() => setVariant(k, o.id)}
              className={cx('rounded-pill px-3 py-1 text-[12.5px] transition-colors', on ? 'bg-ink text-paper' : 'text-ink/65 hover:text-ink')}
            >
              {o.label}
            </button>
          );
        })}
      </span>
    </div>
  );
}

export default function DesignSwitcher() {
  const [show] = useState(reviewMode);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return undefined;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);
  if (!show) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(shareLink());
      setCopied(true);
    } catch {
      window.prompt('Copy this link', shareLink());
    }
  };
  const toggleFx = () => {
    const u = new URL(window.location.href);
    u.searchParams.set('fx', FX_OFF ? 'on' : 'off');
    window.location.href = u.toString();
  };

  return (
    <div className="fixed bottom-4 left-4 z-50 text-ink">
      <AnimatePresence>
        {open && (
          <motion.div
            className="glass glass-strong absolute bottom-14 left-0 w-[min(380px,calc(100vw-32px))] rounded-card p-4"
            initial={{ opacity: 0, transform: 'translateY(8px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
            exit={{ opacity: 0, transform: 'translateY(8px)' }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-label="Design options"
          >
            <div className="mb-1 flex items-center justify-between">
              <p className="eyebrow text-ink/55">Design options</p>
              <button onClick={() => setOpen(false)} className="grid size-8 place-items-center rounded-pill hover:bg-ink/6" aria-label="Close design options">
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
            <div className="divide-y divide-ink/8">
              {Object.keys(VARIANTS).map((k) => (
                <Row key={k} k={k} />
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-2 border-t border-ink/8 pt-3">
              <button onClick={copy} className="inline-flex items-center gap-2 rounded-pill bg-ink px-3.5 py-2 text-[13px] text-paper">
                {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Link2 className="size-3.5" aria-hidden="true" />}
                {copied ? 'Link copied' : 'Copy link to this mix'}
              </button>
              <button onClick={toggleFx} className="inline-flex items-center gap-2 rounded-pill bg-ink/6 px-3.5 py-2 text-[13px] hover:bg-ink/10">
                <Sparkles className="size-3.5" aria-hidden="true" /> Effects {FX_OFF ? 'off' : 'on'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="glass inline-flex h-11 items-center gap-2 rounded-pill px-4 text-[14px]">
        <Layers className="size-4" strokeWidth={1.8} aria-hidden="true" /> Design options
      </button>
    </div>
  );
}
