'use client';

import { motion } from 'framer-motion';
import { MaskText } from '@/components/ui/mask-text';
import { Magnetic } from '@/components/ui/magnetic';
import { Starburst } from '@/components/ui/annotations';
import { viewportOnce } from '@/lib/motion';
import { WAITLIST_ROUTE } from '@/lib/nav';
import Link from 'next/link';

export function CTA({
  lines = ['ready to', 'hit send?'],
  sub = "We're not open to the public yet — join the waitlist and you'll be first through the door.",
}: {
  lines?: string[];
  sub?: string;
}) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="relative overflow-hidden border border-[var(--color-ink-black)] bg-[var(--color-paper-white)] px-8 py-20 text-center sm:px-16">
        <div className="grid-lines absolute inset-0 opacity-60" />
        <motion.div
          initial={{ rotate: 0, opacity: 0 }}
          whileInView={{ rotate: 90, opacity: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 1 }}
          className="absolute right-8 top-8"
        >
          <Starburst className="h-12 w-12" />
        </motion.div>

        <div className="relative">
          <MaskText
            as="h2"
            lines={lines}
            className="font-display text-[clamp(2.8rem,8vw,6rem)]"
          />
          <p className="mx-auto mt-6 max-w-lg text-[16px] leading-relaxed text-[var(--color-gray-600)]">
            {sub}
          </p>
          <div className="mt-10 flex justify-center">
            <Magnetic strength={0.45}>
              <Link
                href={WAITLIST_ROUTE}
                className="group inline-flex items-center gap-2 bg-[var(--color-ink-black)] px-8 py-5 text-[15px] lowercase text-[var(--color-paper-white)] transition-colors hover:bg-[var(--color-electric-blue)]"
              >
                join the waitlist
                <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
