'use client';

import { motion } from 'framer-motion';
import { CalendarSend } from '@/components/svg/calendar-send';
import { MaskText } from '@/components/ui/mask-text';
import { Magnetic } from '@/components/ui/magnetic';
import { Tag } from '@/components/ui/tag';
import { UnderlineScribble } from '@/components/ui/annotations';
import { EASE } from '@/lib/motion';
import { WAITLIST_ROUTE } from '@/lib/nav';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-20 sm:pt-44">
      <div className="grid-lines absolute inset-0 -z-10 opacity-70" />
      <div className="absolute right-[-6rem] top-24 -z-10 h-72 w-72 rounded-full bg-[var(--color-electric-blue)]/10 blur-3xl" />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6, ease: EASE }}>
            <Tag>bulk calendar invites · your smtp</Tag>
          </motion.div>

          <div className="mt-6">
            <MaskText
              as="h1"
              lines={['put the date', "on everyone's", 'calendar.']}
              className="font-display text-[clamp(3rem,8vw,6.5rem)]"
              delay={0.45}
            />
          </div>

          <div className="relative mt-3 inline-block">
            <span className="font-hand text-[2rem] text-[var(--color-electric-blue)]">without the spreadsheet.</span>
            <UnderlineScribble className="absolute -bottom-2 left-0 h-3 w-full" />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.7, ease: EASE }}
            className="mt-8 max-w-md text-[16px] leading-relaxed text-[var(--color-ink-black)]"
          >
            One event, hundreds of recipients. Personalized invites sent through your own Gmail SMTP —
            rich templates, per-recipient variables, throttled so nothing gets flagged as spam.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.7, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Magnetic strength={0.4}>
              <Link
                href={WAITLIST_ROUTE}
                className="group inline-flex items-center gap-2 bg-[var(--color-ink-black)] px-6 py-4 text-[14px] lowercase text-[var(--color-paper-white)] transition-colors hover:bg-[var(--color-electric-blue)]"
              >
                join the waitlist
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </Magnetic>
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 border border-[var(--color-ink-black)] px-6 py-4 text-[14px] lowercase transition-colors hover:bg-[var(--color-ink-black)] hover:text-[var(--color-paper-white)]"
            >
              see how it works
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-2 editorial-meta text-[var(--color-gray-600)]"
          >
            <span>◆ no per-email fees</span>
            <span>◆ your sending reputation</span>
            <span>◆ vault-encrypted secrets</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.9, ease: EASE }}
          className="relative"
        >
          <div className="relative border border-[var(--color-ink-black)] bg-[var(--color-pure-white)] p-4 shadow-[8px_8px_0_0_var(--color-ink-black)]">
            <div className="absolute left-4 top-4 editorial-meta text-[var(--color-gray-600)]">live send</div>
            <CalendarSend className="w-full" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
