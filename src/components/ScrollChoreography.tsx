'use client';

import { useRef, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

export function MotionReveal({
  children,
  className = '',
  delay = 0,
  y = 20,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.52,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SplitLineReveal({
  text,
  as = 'h2',
  className = '',
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReduced = useReducedMotion();
  const lines = text.split('\n');

  const content = lines.map((line, idx) => (
    <span
      key={`${idx}-${line}`}
      className="block overflow-hidden py-[0.18em] -my-[0.18em]"
      style={{ clipPath: 'inset(-0.18em 0px)' }}
    >
      <motion.span
        className="block will-change-transform"
        initial={prefersReduced ? false : { y: '108%', opacity: 0.001 }}
        animate={inView || prefersReduced ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0.001 }}
        transition={{
          duration: 0.66,
          delay: idx * 0.08,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {line}
      </motion.span>
    </span>
  ));

  if (as === 'h1') {
    return (
      <h1 ref={ref} className={className}>
        {content}
      </h1>
    );
  }
  if (as === 'h3') {
    return (
      <h3 ref={ref} className={className}>
        {content}
      </h3>
    );
  }
  return (
    <h2 ref={ref} className={className}>
      {content}
    </h2>
  );
}

export function StaircaseRevealItem({
  children,
  className = '',
  index = 0,
}: {
  children: ReactNode;
  className?: string;
  index?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.li
      initial={prefersReduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.54,
        delay: Math.min((index % 3) * 0.07, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.li>
  );
}

export function ShowcaseMotionCard({
  children,
  index,
}: {
  children: ReactNode;
  index: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.56,
        delay: (index % 2) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
