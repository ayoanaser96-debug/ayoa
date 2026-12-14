'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, useInView, animate, useReducedMotion, useMotionValue, useMotionTemplate } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 h-1 origin-left bg-primary z-50" />;
}

export function Glow() {
  const x = useMotionValue(-500), y = useMotionValue(-500);
  const bg = useMotionTemplate`radial-gradient(350px at ${x}px ${y}px, color-mix(in oklab, var(--primary) 9%, transparent), transparent 80%)`;
  useEffect(() => {
    const move = (e) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, [x, y]);
  return <motion.div aria-hidden style={{ background: bg }} className="pointer-events-none fixed inset-0 z-40" />;
}

export function Letters({ text }) {
  return (
    <span aria-label={text}>
      {[...text].map((c, i) => (
        <motion.span aria-hidden key={i} className="inline-block whitespace-pre"
          initial={{ opacity: 0, y: 60, rotateX: -90 }} animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ delay: 0.3 + i * 0.06, type: 'spring', stiffness: 140, damping: 14 }}>
          {c}
        </motion.span>
      ))}
    </span>
  );
}

export function Parallax({ children, className }) {
  const { scrollY } = useScroll();
  const reduce = useReducedMotion();
  const y = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 120]);
  return <motion.div style={{ y }} className={className}>{children}</motion.div>;
}

export function Tilt({ children, className }) {
  const rx = useSpring(0), ry = useSpring(0);
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} style={{ rotateX: rx, rotateY: ry, transformPerspective: 800 }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 14);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14);
      }}
      onPointerLeave={() => { rx.set(0); ry.set(0); }}>
      {children}
    </motion.div>
  );
}

export function CountUp({ to }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const a = animate(0, to, { duration: 2, onUpdate: (v) => setN(Math.round(v)) });
    return () => a.stop();
  }, [seen, to]);
  return <span ref={ref} className="tabular-nums">{n}</span>;
}
