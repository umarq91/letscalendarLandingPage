'use client';

import { CountUp } from '@/components/ui/count-up';
import { motion } from 'framer-motion';
import { fadeUp, stagger, viewportOnce } from '@/lib/motion';

const STATS = [
  { value: 100, suffix: '', label: 'recipients per batch' },
  { value: 5, suffix: '', label: 'reminders per event' },
  { value: 0, prefix: '$', suffix: '', label: 'per-email fees' },
  { value: 3, suffix: 's', label: 'to a queued send' },
];

export function Stats() {
  return (
    <section className="border-y border-[var(--color-ink-black)] bg-[var(--color-electric-blue)] text-[var(--color-pure-white)]">
      <motion.div
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mx-auto grid max-w-6xl grid-cols-2 lg:grid-cols-4"
      >
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            variants={fadeUp}
            className={`px-6 py-12 text-center ${i < STATS.length - 1 ? 'lg:border-r' : ''} ${
              i < 2 ? 'border-b lg:border-b-0' : ''
            } ${i % 2 === 0 ? 'border-r lg:border-r' : ''} border-white/25`}
          >
            <div className="font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-none">
              <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} />
            </div>
            <div className="editorial-meta mt-3 text-white/80">{s.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
