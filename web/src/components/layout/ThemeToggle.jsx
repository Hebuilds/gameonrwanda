// Sun / moon glass circle (poulo.site). The new theme grows as a circle from this button.
import { Moon, Sun } from 'lucide-react';
import { setTheme, useTheme } from '../../lib/theme.js';
import { cx } from '../ui.jsx';

export default function ThemeToggle({ className, glass = 'glass', withLabel = false }) {
  const theme = useTheme();
  const next = theme === 'dark' ? 'light' : 'dark';
  const onClick = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTheme(next, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
  };
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className={cx(
        glass,
        'pointer-events-auto relative grid shrink-0 place-items-center overflow-hidden rounded-pill outline-none focus-visible:ring-2 focus-visible:ring-accent',
        withLabel ? 'h-11 grid-flow-col gap-2 px-4' : 'size-11',
        className
      )}
    >
      <span className="relative grid size-[18px] place-items-center" aria-hidden="true">
        <Sun
          className={cx('absolute size-[18px] transition-[transform,opacity] duration-500 ease-out', theme === 'dark' ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-50 opacity-0')}
          strokeWidth={1.8}
        />
        <Moon
          className={cx('absolute size-[18px] transition-[transform,opacity] duration-500 ease-out', theme === 'dark' ? '-rotate-90 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100')}
          strokeWidth={1.8}
        />
      </span>
      {withLabel && <span className="text-[15px]">{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>}
    </button>
  );
}
