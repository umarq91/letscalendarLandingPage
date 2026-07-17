'use client';

import { motion } from 'framer-motion';
import { MaskText } from '@/components/ui/mask-text';
import { Tag } from '@/components/ui/tag';
import { EASE } from '@/lib/motion';

/** Tall page intro that clears the fixed nav — used by every non-home page. */
export function PageHeader({
  tag,
  lines,
  lead,
}: {
  tag: string;
  lines: string[];
  lead: string;
}) {
  return (
    <header className="relative overflow-hidden pt-40 pb-16 sm:pt-48">
      <div className="grid-lines absolute inset-0 -z-10 opacity-70" />
      <div className="mx-auto max-w-6xl px-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }}>
          <Tag>{tag}</Tag>
        </motion.div>
        <MaskText
          as="h1"
          lines={lines}
          className="mt-6 font-display text-[clamp(3rem,9vw,7rem)]"
          delay={0.45}
        />
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.7, ease: EASE }}
          className="mt-8 max-w-xl text-[16px] leading-relaxed text-[var(--color-gray-600)]"
        >
          {lead}
        </motion.p>
      </div>
    </header>
  );
}
