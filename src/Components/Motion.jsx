import React, { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

const canHover = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* Types each word, pauses, deletes it, then moves to the next one. */
export function Typewriter({ words, typeSpeed = 70, deleteSpeed = 40, pause = 1800, className = '' }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];

    if (reduce) {
      setText(word);
      const t = setTimeout(() => setIndex((i) => i + 1), pause + 1000);
      return () => clearTimeout(t);
    }

    let delay = deleting ? deleteSpeed : typeSpeed;
    if (!deleting && text === word) delay = pause;
    if (deleting && text === '') delay = 300;

    const t = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === '') {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, pause, reduce]);

  return (
    <span className={className} aria-live="polite">
      {text}
      <span className="type-caret" aria-hidden="true">|</span>
    </span>
  );
}

/* Counts from 0 to the number once it scrolls into view. Keeps any suffix like "+". */
export function CountUp({ value, duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();
  const target = parseInt(value, 10) || 0;
  const suffix = String(value).replace(/^\d+/, '');
  const [display, setDisplay] = useState(reduce ? target : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, target, duration]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

/* Subtle 3D tilt that follows the pointer, with a soft light glare. Desktop only. */
export function TiltCard({ children, className = '', max = 6, glare = true, style }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const springCfg = { stiffness: 200, damping: 20, mass: 0.5 };
  const rotateX = useSpring(useTransform(y, [0, 1], [max, -max]), springCfg);
  const rotateY = useSpring(useTransform(x, [0, 1], [-max, max]), springCfg);
  const gx = useTransform(x, (v) => `${v * 100}%`);
  const gy = useTransform(y, (v) => `${v * 100}%`);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.18), transparent 55%)`;
  const [active, setActive] = useState(false);

  if (reduce) {
    return <div className={className} style={style}>{children}</div>;
  }

  const onMove = (e) => {
    if (!canHover()) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width);
    y.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    x.set(0.5);
    y.set(0.5);
    setActive(false);
  };

  return (
    <motion.div
      className={`relative ${className}`}
      style={{ ...style, rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={onMove}
      onPointerEnter={() => canHover() && setActive(true)}
      onPointerLeave={onLeave}
    >
      {children}
      {glare && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{ background: glareBg, opacity: active ? 1 : 0 }}
        />
      )}
    </motion.div>
  );
}

/* Gently pulls its child toward the cursor (a few pixels only). */
export function Magnetic({ children, strength = 0.25, className = '' }) {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 250, damping: 18 });
  const y = useSpring(0, { stiffness: 250, damping: 18 });

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={`inline-block ${className}`}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (!canHover()) return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* Thin progress bar under the header showing how far the page is scrolled. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 right-0 top-16 z-50 h-0.5 origin-left bg-heat dark:bg-pro"
      style={{ scaleX }}
    />
  );
}

/* Soft glow that follows the cursor across the page background. Desktop only. */
export function CursorGlow() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const x = useSpring(-400, { stiffness: 80, damping: 20 });
  const y = useSpring(-400, { stiffness: 80, damping: 20 });

  useEffect(() => {
    if (reduce || !canHover()) return;
    setEnabled(true);
    const onMove = (e) => {
      x.set(e.clientX - 200);
      y.set(e.clientY - 200);
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduce, x, y]);

  if (!enabled) return null;
  return <motion.div aria-hidden="true" className="cursor-glow" style={{ x, y }} />;
}

/* Fade/slide wrapper used for route changes. */
export function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
