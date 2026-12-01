/*
  The cursor follower (fx('cursor'), mouse and trackpad only): a small dot that trails the
  pointer and opens into a ring-sized disc over anything clickable. It inverts whatever is
  under it, so it shows on paper, ink and photos alike. The real pointer stays visible.
  One passive listener; the frame loop runs only while the dot is still catching up.
*/
import { useEffect, useRef } from 'react';

const CLICKABLE = 'a, button, [role="button"], [role="tab"], [role="radio"], input, select, textarea, label, summary, [data-cursor]';

export default function Cursor() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    let on = false;
    let hover = false;

    const tick = () => {
      raf = 0;
      x += (tx - x) * 0.24;
      y += (ty - y) * 0.24;
      if (Math.abs(tx - x) < 0.15 && Math.abs(ty - y) < 0.15) {
        x = tx;
        y = ty;
      }
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      if (x !== tx || y !== ty) raf = requestAnimationFrame(tick);
    };
    const move = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      tx = e.clientX;
      ty = e.clientY;
      if (!on) {
        on = true;
        x = tx;
        y = ty;
        el.classList.add('is-on');
      }
      const over = e.target instanceof Element && Boolean(e.target.closest(CLICKABLE));
      if (over !== hover) {
        hover = over;
        el.classList.toggle('is-hover', hover);
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const leave = () => {
      on = false;
      el.classList.remove('is-on');
    };
    const down = () => el.classList.add('is-down');
    const up = () => el.classList.remove('is-down');

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down, { passive: true });
    window.addEventListener('pointerup', up, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div ref={ref} className="cursor-dot" aria-hidden="true">
      <i />
    </div>
  );
}
