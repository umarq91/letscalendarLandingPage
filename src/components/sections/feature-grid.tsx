'use client';

import { motion } from 'framer-motion';
import { FEATURES } from '@/lib/features';
import { fadeUp, stagger, viewportOnce } from '@/lib/motion';

/** `limit` trims the list; icons stay inside this client module so no component
 *  crosses the server→client boundary. */
export function FeatureGrid({ limit }: { limit?: number }) {
  const features = limit ? FEATURES.slice(0, limit) : FEATURES;
  return (
    <motion.div
      variants={stagger(0.07)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="grid grid-cols-1 border-l border-t border-[var(--color-gray-300)] sm:grid-cols-2 lg:grid-cols-3"
    >
      {features.map((f) => (
        <motion.article
          key={f.title}
          variants={fadeUp}
          className="group relative border-b border-r border-[var(--color-gray-300)] bg-[var(--color-paper-white)] p-8 transition-colors hover:bg-[var(--color-pure-white)]"
        >
          <span className="absolute right-6 top-6 h-2 w-2 rotate-45 bg-[var(--color-electric-blue)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <f.icon
            className="h-7 w-7 text-[var(--color-electric-blue)] transition-transform duration-300 group-hover:-translate-y-1"
            strokeWidth={1.6}
          />
          <h3 className="mt-6 font-display text-[1.6rem] leading-none">{f.title}</h3>
          <p className="mt-3 text-[14px] leading-relaxed text-[var(--color-gray-600)]">{f.body}</p>
        </motion.article>
      ))}
    </motion.div>
  );
}
