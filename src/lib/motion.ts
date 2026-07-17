import type { Variants, Transition } from 'framer-motion';

/** Editorial easing — a confident, slightly overshooting ease used site-wide. */
export const EASE = [0.22, 1, 0.36, 1] as const;
export const EASE_INOUT = [0.76, 0, 0.24, 1] as const;

export const spring: Transition = { type: 'spring', stiffness: 120, damping: 18, mass: 0.9 };

/** Reveal a block from below on scroll-in. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

/** Stagger children of a container as it enters the viewport. */
export const stagger = (gap = 0.09, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

/** Per-word / per-line mask reveal. */
export const lineReveal: Variants = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 0.9, ease: EASE } },
};

export const viewportOnce = { once: true, amount: 0.35 } as const;
