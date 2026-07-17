'use client';

import { motion } from 'framer-motion';
import { EASE, EASE_INOUT } from '@/lib/motion';

const COLUMNS = 6;

/**
 * App Router remounts this on every navigation, so the entrance plays each time —
 * an awards-style column curtain that retracts upward to reveal the fresh page,
 * with the content easing up just behind it.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-0 z-[95] flex">
        {Array.from({ length: COLUMNS }).map((_, i) => (
          <motion.div
            key={i}
            className="h-full flex-1 origin-top bg-[var(--color-ink-black)]"
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ duration: 0.65, ease: EASE_INOUT, delay: i * 0.055 }}
          />
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.42, ease: EASE }}
      >
        {children}
      </motion.div>
    </>
  );
}
