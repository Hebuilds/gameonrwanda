// Small motion vocabulary used across the site. Only transform + opacity animate, and
// transform is animated as one string so the browser runs it off the main thread
// (Motion hardware-accelerates opacity, transform, filter and clip-path, not x/y).
import { useEffect, useLayoutEffect, useRef } from 'react';
import { motion, useInView, useScroll, useTransform, animate, useReducedMotion } from 'motion/react';

const EASE = [0.2, 0.7, 0.2, 1];

/** Fade + 16px rise when the element enters the viewport. */
export function Reveal({ as = 'div', delay = 0, y = 16, amount = 0.2, className, children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, transform: `translateY(${y}px)` }}
      whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Parent that staggers its <StaggerItem> children 0.08s apart. */
export function Stagger({ as = 'div', className, children, amount = 0.15, gap = 0.08, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({ as = 'div', className, children, y = 16, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={{
        hidden: { opacity: 0, transform: `translateY(${y}px)` },
        show: { opacity: 1, transform: 'translateY(0px)', transition: { duration: 0.65, ease: EASE } },
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * Headline words that go from blurred to sharp, one after another (poulo.site).
 * `words` is an array of strings or { text, em } (em: the italic serif phrase).
 * Plain text on lite devices, with reduced motion or with the effect switched off.
 */
export function BlurReveal({ words, as = 'h1', className, delay = 0.05, enabled = true }) {
  const Tag = as;
  const reduce = useReducedMotion();
  const list = words.map((w) => (typeof w === 'string' ? { text: w } : w));
  if (!enabled || reduce) {
    return (
      <Tag className={className}>
        {list.map((w, i) => (
          <span key={i}>
            {w.em ? <em>{w.text}</em> : w.text}
            {i < list.length - 1 ? ' ' : ''}
          </span>
        ))}
      </Tag>
    );
  }
  return (
    <Tag className={className}>
      {list.map((w, i) => (
        <span key={i}>
          <motion.span
            className="inline-block"
            initial={{ opacity: 0, filter: 'blur(10px)', transform: 'translateY(8px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)', transform: 'translateY(0px)' }}
            transition={{ duration: 0.8, ease: EASE, delay: delay + i * 0.06 }}
          >
            {w.em ? <em>{w.text}</em> : w.text}
          </motion.span>
          {i < list.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}

/** Display lines that rise from behind a mask, one after another. */
export function Lines({ lines, className, lineClassName = '', delay = 0, as = 'h2', once = true, immediate = false }) {
  const Tag = as;
  const ref = useRef(null);
  const seen = useInView(ref, { once, amount: 0.4 });
  const inView = immediate || seen;
  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.04em]">
          <motion.span
            className={`block ${lineClassName}`}
            initial={{ transform: 'translateY(105%)' }}
            animate={{ transform: inView ? 'translateY(0%)' : 'translateY(105%)' }}
            transition={{ duration: 0.9, ease: EASE, delay: delay + i * 0.09 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Counts up once when visible. */
export function CountUp({ value, suffix = '', className, duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const text = (n) => `${n.toLocaleString('en-GB')}${suffix}`;

  // The number is written straight into the element while it counts: a React re-render
  // on every frame (times four counters) was costing phones dropped frames.
  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduce) return undefined;
    let last = -1;
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        const n = Math.round(v);
        if (n === last) return;
        last = n;
        el.textContent = text(n);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value, duration, reduce, suffix]);

  // Rendered with the final value (for readers without scripts); set to zero before the
  // first paint by the layout effect below when it is going to count.
  useLayoutEffect(() => {
    if (!reduce && ref.current && !inView) ref.current.textContent = text(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <span ref={ref} className={`tnum ${className ?? ''}`} suppressHydrationWarning>
      {text(value)}
    </span>
  );
}

/** Light vertical parallax for a child (photo, display line). */
export function Parallax({ children, className, distance = 60 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-distance / 2, distance / 2]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}

/** Paragraph whose words light up as it scrolls through the viewport. */
export function WordReveal({ text, className }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  );
}

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{children}</motion.span>{' '}
    </>
  );
}
